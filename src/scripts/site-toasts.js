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

let closeButtonAriaLabel;

function renderToaster() {
  root.render(createElement(Toaster, {
    className: 'site-toaster',
    position: 'bottom-right',
    toastOptions: { closeButtonAriaLabel },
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
  closeButtonAriaLabel = suggestion.close;
  renderToaster();
  toast(createElement('span', { lang: code }, suggestion.message), {
    id: languageToastId,
    duration: Infinity,
    closeButton: true,
    action: {
      label: createElement('span', { lang: code }, suggestion.link),
      onClick: onAccept,
    },
    onDismiss,
  });
}
