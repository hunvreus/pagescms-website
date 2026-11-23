import assert from 'node:assert/strict';
import test from 'node:test';
import { hugeicon, hugeiconStyles, hugeiconsPlugin } from '../src/lib/hugeicons.js';

test('RDS raw icon imports resolve to Hugeicons, including dynamically inserted icons', () => {
  const plugin = hugeiconsPlugin();
  for (const name of ['copy', 'check', 'search', 'arrow-left', 'arrow-right', 'panel-left', 'arrow-up-right', 'sun', 'moon', 'chevron-down', 'loader-circle']) {
    const id = plugin.resolveId(`lucide-static/icons/${name}.svg?raw`);
    const svg = JSON.parse(plugin.load(id).replace(/^export default /, '').slice(0, -1));
    assert.ok(svg.includes(`data-icon="hugeicons-${name}"`));
    assert.doesNotMatch(svg, /class="lucide/);
  }
  assert.equal(plugin.resolveId('./unrelated.svg?raw'), undefined);
  assert.throws(() => plugin.resolveId('lucide-static/icons/unmapped.svg?raw'), /Unknown Hugeicons mapping/);
});

test('static and CSS icons preserve SVG attributes, accessibility and theme colors', () => {
  const svg = hugeicon('info', 'size-4');
  assert.match(svg, /aria-hidden="true"/);
  assert.match(svg, /stroke-width="1.5"/);
  assert.doesNotMatch(svg, /strokeWidth|strokeLinecap|key=/);
  const styles = decodeURIComponent(hugeiconStyles());
  assert.match(styles, /hugeicons-chevron-down/);
  assert.match(styles, /hugeicons-check/);
  assert.match(styles, /:root.dark/);
  assert.doesNotMatch(styles, /lucide|currentColor/);
});
