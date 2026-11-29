// Mounted on demand and shared by marketing pages.
import { createElement } from 'react';
import { flushSync } from 'react-dom';
import { createRoot } from 'react-dom/client';
import { HugeiconsIcon } from '@hugeicons/react';
import CircleCheckIcon from '@hugeicons/core-free-icons/CircleCheckIcon';
import { toast, Toaster } from 'sonner';
import '../styles/site-toasts.css';

const container = document.createElement('div');
document.body.append(container);
const root = createRoot(container);

function renderToaster() {
  root.render(createElement(Toaster, {
    className: 'site-toaster',
    position: 'bottom-right',
    theme: document.documentElement.classList.contains('dark') ? 'dark' : 'light',
    icons: {
      success: createElement(HugeiconsIcon, { icon: CircleCheckIcon, className: 'size-4', 'aria-hidden': true }),
    },
    style: {
      '--normal-bg': 'var(--popover)',
      '--normal-text': 'var(--popover-foreground)',
      '--normal-border': 'var(--border)',
      '--border-radius': 'calc(var(--radius) * 1.4)',
      '--width': '24rem',
    },
  }));
}

flushSync(renderToaster);
new MutationObserver(renderToaster).observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });

export function showCopyToast(message) {
  toast.success(message, { id: 'setup-prompt-copied' });
}

const languageToastId = 'site-language-suggestion';

export function dismissLanguageToast() {
  toast.dismiss(languageToastId);
}

export function showLanguageToast(code, suggestion, onAccept, onDismiss) {
  const buttons = createElement('div', { lang: code, className: 'mt-2 flex flex-wrap gap-2' },
    createElement('a', {
      className: 'btn', 'data-size': 'sm', href: suggestion.href + location.search + location.hash,
      onClick: onAccept,
    }, suggestion.link),
    createElement('button', {
      type: 'button', className: 'btn', 'data-size': 'sm', 'data-variant': 'ghost',
      onClick: () => {
        onDismiss();
        dismissLanguageToast();
      },
    }, suggestion.dismiss),
  );
  toast(createElement('span', { lang: code }, suggestion.message), {
    id: languageToastId,
    description: buttons,
    duration: Infinity,
    dismissible: false,
  });
}
