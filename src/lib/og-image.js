// Docs social cards, rendered at build time (satori → SVG → resvg → PNG).
// Marketing pages use the static brand card, public/assets/social-card.png.
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';

const require = createRequire(import.meta.url);
const font = (weight) => readFile(require.resolve(`@fontsource/inter/files/inter-latin-${weight}-normal.woff`));

// Colors from the brand card; resvg supports neither oklch nor CSS variables.
const green = '#16b980';
const ink = '#012b22';
const mark = `data:image/svg+xml;base64,${Buffer.from(`<svg width="360" height="360" viewBox="60 60 360 360" xmlns="http://www.w3.org/2000/svg"><path d="M60 132C60 92.2355 92.2355 60 132 60H240.177C259.272 60 277.586 67.5857 291.088 81.0883L398.912 188.912C412.414 202.414 420 220.728 420 239.823V348C420 387.764 387.764 420 348 420H132C92.2355 420 60 387.764 60 348V132Z" fill="${ink}"/></svg>`).toString('base64')}`;

const h = (type, style, children) => ({ type, props: { style, children } });
const chevronSrc = `data:image/svg+xml;base64,${Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="${ink}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>`).toString('base64')}`;
const chevron = () => ({ type: 'img', props: { src: chevronSrc, width: 26, height: 26 } });

let fonts;
export async function renderDocsCard({ title, description, trail = [] }) {
  fonts ??= Promise.all([400, 600].map(async weight => ({ name: 'Inter', data: await font(weight), weight, style: 'normal' })));
  // Satori does not use border-box sizing: inset with margins inside a flex parent, not padding.
  const card = h('div', { width: '100%', height: '100%', display: 'flex', background: green, color: ink, fontFamily: 'Inter' }, [
    h('div', { display: 'flex', flexDirection: 'column', justifyContent: 'space-between', flexGrow: 1, margin: '80px 88px' }, [
      { type: 'img', props: { src: mark, width: 72, height: 72 } },
      h('div', { display: 'flex', flexDirection: 'column', gap: '24px' }, [
        h('div', { display: 'flex', alignItems: 'center', gap: '14px', fontSize: 30, fontWeight: 400, marginBottom: '4px', opacity: 0.7 },
          ['Docs', ...trail].flatMap((label, index) => index ? [chevron(), label] : [label])),
        h('div', { display: 'flex', fontSize: 80, fontWeight: 600, lineHeight: 1.05, letterSpacing: '-0.03em' }, title),
        description && h('div', { display: 'flex', fontSize: 32, lineHeight: 1.4, maxWidth: '940px' }, description),
      ].filter(Boolean)),
    ]),
  ]);
  const svg = await satori(card, { width: 1200, height: 630, fonts: await fonts });
  return new Resvg(svg, { fitTo: { mode: 'width', value: 1200 } }).render().asPng();
}
