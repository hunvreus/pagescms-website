// Local-only product animation. It never calls the app, GitHub, or a write API.
export function mountAcmeDemo(root: HTMLElement) {
  const item = JSON.parse(root.dataset.content || '{}');
  const canvas = root.querySelector<HTMLElement>('[data-demo-canvas]')!;
  const collection = root.querySelector<HTMLElement>('[data-demo-collection]')!;
  const editor = root.querySelector<HTMLElement>('[data-demo-editor]')!;
  const description = root.querySelector<HTMLInputElement>('[data-demo-description]')!;
  const row = root.querySelector<HTMLElement>('[data-demo-featured="true"]')!;
  const entry = row.querySelector<HTMLElement>('[data-demo-entry]')!;
  const save = root.querySelector<HTMLButtonElement>('[data-demo-save]')!;
  const saving = root.querySelector<HTMLElement>('[data-demo-saving]')!;
  const toast = root.querySelector<HTMLElement>('[data-demo-toast]')!;
  const toaster = root.querySelector<HTMLElement>('[data-demo-toaster]')!;
  const pointer = root.querySelector<HTMLElement>('[data-demo-pointer]')!;
  const back = root.querySelector<HTMLElement>('[data-demo-back]')!;
  let scale = 1, visible = false, elapsed = 0, previous = 0, frame = 0, phase = -1;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  function resize() {
    const width = root.clientWidth;
    // Narrow previews keep the form at its native size and hide secondary columns.
    const compact = width < 640;
    scale = compact ? 1 : width / 1280;
    canvas.style.width = compact ? '100%' : '1280px';
    phase = -1;
    canvas.style.transform = `scale(${scale})`;
    root.style.height = compact ? '380px' : `${760 * scale}px`;
    toaster.style.transform = `scale(${scale})`;
    toaster.style.right = `${24 * scale}px`;
    toaster.style.bottom = `${24 * scale}px`;
  }
  function point(target: HTMLElement) {
    const targetBox = target.getBoundingClientRect(), canvasBox = canvas.getBoundingClientRect();
    const x = (targetBox.left - canvasBox.left + Math.min(targetBox.width * .45, 160 * scale)) / scale;
    pointer.style.left = `${x}px`;
    pointer.style.top = `${(targetBox.top - canvasBox.top + targetBox.height / 2) / scale}px`;
  }
  function text(input: HTMLInputElement, value: string) { if (input.value !== value) input.value = value; }
  function show(element: HTMLElement, visible: boolean) { if (element.hidden === visible) element.hidden = !visible; }
  const letters = typeof Intl.Segmenter === 'function'
    ? Array.from(new Intl.Segmenter(document.documentElement.lang).segment(item.editedDescription), part => part.segment)
    : Array.from<string>(item.editedDescription);
  function render(time: number) {
    const editing = time >= 2800 && time < 13300;
    show(collection, !editing);
    show(editor, editing);
    const newDescription = time < 4300 ? item.description : time < 8000 ? letters.slice(0, Math.floor(letters.length * (time - 4300) / 3700)).join('') : item.editedDescription;
    text(description, newDescription);
    const dirty = time >= 4300 && time < 10800;
    const disabled = !dirty || time >= 9900;
    if (save.disabled !== disabled) save.disabled = disabled;
    show(saving, time >= 9900 && time < 10800);
    const toastState = time >= 10800 && time < 12300 ? 'visible' : 'hidden';
    if (toast.dataset.state !== toastState) toast.dataset.state = toastState;
    row.classList.toggle('bg-accent', time >= 2300 && time < 2800);
    description.classList.toggle('border-ring', time >= 4000 && time < 9000);
    const nextPhase = time < 2800 ? 0 : time < 6500 ? 1 : time < 9000 ? 2 : time < 12300 ? 3 : time < 13300 ? 4 : 5;
    if (nextPhase !== phase) {
      phase = nextPhase;
      point([entry, description, description, save, back, entry][phase]);
    }
  }
  function tick(now: number) {
    if (!visible || reduced.matches) { frame = 0; return; }
    if (previous) elapsed = (elapsed + now - previous) % 16500;
    previous = now;
    render(elapsed);
    frame = requestAnimationFrame(tick);
  }
  function start() { previous = 0; if (visible && !reduced.matches && !frame) frame = requestAnimationFrame(tick); }
  // Updating the observed height inside the callback causes a resize loop in WebKit.
  let lastWidth = root.clientWidth;
  new ResizeObserver(() => {
    if (root.clientWidth === lastWidth) return;
    lastWidth = root.clientWidth;
    requestAnimationFrame(resize);
  }).observe(root);
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; start(); }, {threshold: .1}).observe(root);
  reduced.addEventListener('change', () => { elapsed = 0; phase = -1; render(0); start(); });
  resize(); render(0);
}
