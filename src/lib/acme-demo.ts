// Local-only product animation. It never calls the app, GitHub, or a write API.
export function mountAcmeDemo(root: HTMLElement) {
  const item = JSON.parse(root.dataset.content || '{}');
  const canvas = root.querySelector<HTMLElement>('[data-demo-canvas]')!;
  const collection = root.querySelector<HTMLElement>('[data-demo-collection]')!;
  const editor = root.querySelector<HTMLElement>('[data-demo-editor]')!;
  const title = root.querySelector<HTMLInputElement>('[data-demo-title]')!;
  const description = root.querySelector<HTMLInputElement>('[data-demo-description]')!;
  const row = root.querySelector<HTMLElement>('[data-demo-row="0"]')!;
  const entry = root.querySelector<HTMLElement>('[data-demo-entry="0"]')!;
  const crumb = root.querySelector<HTMLElement>('[data-demo-crumb]')!;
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
    scale = width / 1280;
    canvas.style.transform = `scale(${scale})`;
    root.style.height = `${760 * scale}px`;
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
  function label(element: HTMLElement, value: string) { if (element.textContent !== value) element.textContent = value; }
  function render(time: number) {
    const editing = time >= 2800 && time < 13300;
    show(collection, !editing);
    show(editor, editing);
    const newDescription = time < 4300 ? item.description : time < 8000 ? item.editedDescription.slice(0, Math.floor((time - 4300) / 45)) : item.editedDescription;
    text(title, item.title); text(description, newDescription);
    label(crumb, item.title);
    label(entry, item.title);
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
  new ResizeObserver(resize).observe(root);
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; start(); }, {threshold: .1}).observe(root);
  reduced.addEventListener('change', () => { elapsed = 0; phase = -1; render(0); pointer.hidden = reduced.matches; start(); });
  resize(); render(0); pointer.hidden = reduced.matches;
}
