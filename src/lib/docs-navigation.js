const headSelector = 'meta[name="description"], meta[name="title"], meta[property^="og:"], meta[name^="twitter:"], link[rel="canonical"], link[rel="alternate"][type="text/markdown"], script[type="application/ld+json"]';

export function isDocsLink(link, location) {
  if (link.hasAttribute('download') || (link.target && link.target !== '_self') || link.closest('[hx-boost="false"]')) return false;
  const url = new URL(link.href, location.href);
  if (url.origin !== location.origin || !/^\/docs(?:\/|$)/.test(url.pathname) || /\.[^/]+\/?$/.test(url.pathname)) return false;
  return !(url.hash && url.pathname === location.pathname && url.search === location.search);
}

function saveHead(page) {
  const main = page.querySelector('#content');
  if (!main) return null;
  main.setAttribute('hx-history-elt', '');
  let metadata = main.querySelector('template[data-docs-head]');
  if (!metadata) {
    metadata = page.createElement('template');
    metadata.setAttribute('data-docs-head', '');
    metadata.innerHTML = [...page.head.querySelectorAll(headSelector)].map(node => node.outerHTML).join('');
    main.prepend(metadata);
  }
  return main;
}

export function prepareDocsResponse(html, view) {
  const page = new view.DOMParser().parseFromString(html, 'text/html');
  if (!saveHead(page)) return null;
  return page.documentElement.outerHTML;
}

export function cleanHistoryContent(html, view) {
  const template = view.document.createElement('template');
  template.innerHTML = html;
  // RDS adds copy handlers imperatively. Cached buttons cannot retain listeners.
  template.content.querySelectorAll('.code-block > button[aria-label="Copy code"]').forEach(button => button.remove());
  template.content.querySelectorAll('[data-copy-code-initialized]').forEach(block => block.removeAttribute('data-copy-code-initialized'));
  template.content.querySelectorAll('.code-block[data-code-block-initialized]').forEach(block => {
    block.removeAttribute('data-code-block-initialized');
    if (block.getAttribute('data-basecoat-component') === 'code-block') block.removeAttribute('data-basecoat-component');
  });
  return template.innerHTML;
}

export function installDocsNavigation(htmx, view) {
  const { document } = view;
  if (!document.querySelector('#content')) return;
  const body = document.body;
  body.setAttribute('hx-target', '#content');
  body.setAttribute('hx-select', '#content');
  body.setAttribute('hx-swap', 'outerHTML show:none');
  body.setAttribute('hx-sync', 'body:replace');
  saveHead(document);

  const enhance = root => {
    if (!root.querySelectorAll) return;
    const links = [...root.querySelectorAll('a[href]')];
    if (root.matches?.('a[href]')) links.unshift(root);
    for (const link of links) {
      if (!link.hasAttribute('hx-boost') && isDocsLink(link, view.location)) {
        link.setAttribute('hx-boost', 'true');
        htmx.process(link);
      }
    }
  };
  enhance(document);
  document.addEventListener('click', event => {
    if (!(event.ctrlKey || event.metaKey || event.shiftKey || event.altKey)) return;
    if (event.target.closest?.('a[hx-boost="true"]')) event.stopPropagation();
  }, true);
  // Search results are created after the initial page load.
  const observer = new view.MutationObserver(records => {
    for (const record of records) for (const node of record.addedNodes) enhance(node);
  });
  observer.observe(body, { childList: true, subtree: true });

  let headings = [];
  const updateToc = () => {
    const marker = Math.min(view.innerHeight * 0.35, 220);
    let active = headings[0];
    for (const entry of headings) {
      if (entry.heading.getBoundingClientRect().top <= marker) active = entry;
      else break;
    }
    for (const entry of headings) {
      entry.link.toggleAttribute('data-active', entry === active);
      if (entry === active) entry.link.setAttribute('aria-current', 'location');
      else entry.link.removeAttribute('aria-current');
    }
  };
  let frame;
  const queueToc = () => {
    if (frame) return;
    frame = view.requestAnimationFrame(() => { frame = undefined; updateToc(); });
  };
  for (const name of ['scroll', 'resize', 'hashchange']) view.addEventListener(name, queueToc, { passive: true });

  const sync = (focus = false) => {
    const main = document.querySelector('#content');
    const metadata = main?.querySelector('template[data-docs-head]');
    if (metadata) {
      document.head.querySelectorAll(headSelector).forEach(node => node.remove());
      document.head.append(metadata.content.cloneNode(true));
    }
    document.querySelectorAll('#sidebar a[href]').forEach(link => {
      const url = new URL(link.href);
      const current = url.origin === view.location.origin && url.pathname === view.location.pathname;
      if (current) {
        link.setAttribute('aria-current', 'page');
        for (let parent = link.parentElement; parent; parent = parent.parentElement) {
          if (parent.tagName === 'DETAILS') parent.open = true;
        }
      } else link.removeAttribute('aria-current');
    });
    headings = [...document.querySelectorAll('[data-toc-link]')].map(link => {
      let id;
      try { id = decodeURIComponent(link.hash.slice(1)); } catch { return null; }
      const heading = document.getElementById(id);
      return heading ? { link, heading } : null;
    }).filter(Boolean);
    enhance(main || document);
    view.basecoat?.initAll?.();
    if (focus) {
      document.getElementById('command-search')?.close();
      if (view.matchMedia('(max-width: 767px)').matches) document.getElementById('sidebar')?.close?.();
      let target;
      try { target = document.getElementById(decodeURIComponent(view.location.hash.slice(1))); } catch { /* Invalid fragments leave the heading focused. */ }
      if (target) target.scrollIntoView();
      else view.scrollTo(0, 0);
      const heading = target || main?.querySelector('h1');
      heading?.setAttribute('tabindex', '-1');
      heading?.focus({ preventScroll: true });
    }
    status.textContent = document.title;
    queueToc();
  };
  const status = document.createElement('div');
  status.className = 'sr-only';
  status.setAttribute('role', 'status');
  status.setAttribute('aria-live', 'polite');
  body.append(status);

  let activeRequest;
  view.addEventListener('popstate', () => {
    const pending = activeRequest;
    activeRequest = undefined;
    pending?.abort();
    document.querySelector('#content')?.removeAttribute('aria-busy');
  });
  document.addEventListener('htmx:beforeRequest', event => {
    if (!event.detail.boosted) return;
    activeRequest = event.detail.xhr;
    document.querySelector('[data-docs-navigation-error]')?.remove();
    document.querySelector('#content')?.setAttribute('aria-busy', 'true');
  });
  document.addEventListener('htmx:beforeSwap', event => {
    if (!event.detail.boosted || !event.detail.shouldSwap) return;
    const response = prepareDocsResponse(event.detail.serverResponse, view);
    if (response) event.detail.serverResponse = response;
    else {
      // Static redirects and non-document responses need normal browser handling.
      event.preventDefault();
      view.location.assign(event.detail.xhr.responseURL);
    }
  });
  document.addEventListener('htmx:afterSettle', event => {
    if (event.detail.elt?.id === 'content' && event.detail.xhr) sync(true);
  });
  document.addEventListener('htmx:historyCacheHit', event => {
    event.detail.item.content = cleanHistoryContent(event.detail.item.content, view);
  });
  document.addEventListener('htmx:historyCacheMissLoad', event => {
    const response = prepareDocsResponse(event.detail.response, view);
    if (response) event.detail.response = response;
  });
  document.addEventListener('htmx:historyRestore', () => sync());
  document.addEventListener('htmx:afterRequest', event => {
    if (event.detail.xhr !== activeRequest) return;
    activeRequest = undefined;
    document.querySelector('#content')?.removeAttribute('aria-busy');
    if (!event.detail.failed) return;
    const error = document.createElement('div');
    error.className = 'alert not-typeset';
    error.dataset.docsNavigationError = '';
    error.setAttribute('role', 'alert');
    error.append('This page could not be loaded. ');
    const link = document.createElement('a');
    link.href = event.detail.requestConfig.path;
    link.textContent = 'Open it directly';
    link.setAttribute('hx-boost', 'false');
    error.append(link);
    document.querySelector('#content article')?.prepend(error);
  });
}
