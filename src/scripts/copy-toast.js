// Loaded on the first successful copy, shared by all setup buttons on the page.
import { createElement } from 'react';
import { flushSync } from 'react-dom';
import { createRoot } from 'react-dom/client';
import { HugeiconsIcon } from '@hugeicons/react';
import CircleCheckIcon from '@hugeicons/core-free-icons/CircleCheckIcon';
import { toast, Toaster } from 'sonner';
import '../styles/copy-toast.css';

const container = document.createElement('div');
document.body.append(container);
const root = createRoot(container);

function renderToaster() {
  root.render(createElement(Toaster, {
    className: 'toaster',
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
