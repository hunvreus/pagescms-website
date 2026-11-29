// Loaded on the first successful copy, shared by all setup buttons on the page.
import { createElement } from 'react';
import { flushSync } from 'react-dom';
import { createRoot } from 'react-dom/client';
import { toast, Toaster } from 'sonner';

const container = document.createElement('div');
document.body.append(container);
const root = createRoot(container);
flushSync(() => root.render(createElement(Toaster, {
  style: {
    '--normal-bg': 'var(--popover)',
    '--normal-text': 'var(--popover-foreground)',
    '--normal-border': 'var(--border)',
    '--border-radius': 'var(--radius-xl)',
  },
})));

export function showCopyToast(message) {
  toast.success(message, { id: 'setup-prompt-copied' });
}
