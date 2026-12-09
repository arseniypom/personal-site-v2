import ResourcesBackLink from '../../components/ResourcesBackLink';
import type { CSSProperties } from 'react';
import type { Metadata, Viewport } from 'next';
import CopyPrompt from '../claude-at-100/CopyPrompt';
import styles from '../claude-at-100/guide.module.css';
import own from './nano.module.css';

const title = 'Nano Banana 3 prompts';
const description = 'Every image from the Nano Banana 3 video and carousel, with a prompt to paste into Gemini.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/nano-banana' },
  openGraph: { type: 'website', locale: 'en_US', title, description, url: '/nano-banana' },
};
export const viewport: Viewport = { themeColor: '#fbf7f1', colorScheme: 'light' };

type Shot = { src: string; alt: string; label?: string };

type Prompt = {
  /** Who wrote it: "Google's prompt", "Google's edit", "My prompt", "My edit". */
  title: string;
  text: string;
  note?: string;
  /** Long prompts start collapsed to this share of the text. */
  preview?: number;
};

type Item = {
  id: string;
  name: string;
  /** One image, a before/after pair, or a poster with its layers. */
  shots: Shot[];
  layout?: 'pair' | 'triple' | 'layers';
  credit: string;
  prompts: Prompt[];
};

type Part = { id: string; name: string; subtitle: string; items: Item[] };

const DM = 'Image: Google DeepMind';
const GC = 'Image: Google Cloud';

/** Same order as the video. */
const parts: Part[] = [
  {
    id: 'style',
    name: 'Style',
    subtitle: 'Photos that pass for real, and pixel art on a clean grid.',
    items: [
      {
        id: 'selfie',
        name: 'A selfie of someone who doesn’t exist',
        layout: 'pair',
        shots: [
          { src: 'selfie-nb3', alt: 'Selfie of a young woman in a green dress in a bedroom with string lights', label: 'Nano Banana 3' },
          { src: 'selfie-gpt', alt: 'The same prompt in GPT Image 2.6', label: 'GPT Image 2.6' },
        ],
        credit: 'Images: @Bhavani_00007 on X',
        prompts: [
          {
            title: 'Prompt',
            text: 'Close-up phone selfie of a young woman sitting upright in her bedroom at night, 9:16. She looks straight into the camera with a calm, slightly curious face. She wears a fitted emerald-green long-sleeve dress with a high round neckline and a thin gold necklace. Behind her: a bed with pillows and a blanket, a desk with stacked books, warm string lights on the wall. Soft warm light from the front and a little above. Real skin: light redness on the cheeks, a bit of shine on the nose and forehead, baby hairs at the hairline, mascara on the lashes. Shallow depth of field. Looks like an ordinary phone photo.',
          },
        ],
      },
      {
        id: 'ad',
        name: 'A skincare ad',
        layout: 'pair',
        shots: [
          { src: 'ad-nb3', alt: 'Cream ad: a woman applying cream next to a jar of Éclat de Soie', label: 'Nano Banana 3' },
          { src: 'ad-gpt', alt: 'The same ad made in GPT Image 2.6', label: 'GPT Image 2.6' },
        ],
        credit: 'Images: @bidyut_io on X',
        prompts: [
          {
            title: 'Prompt',
            preview: 0.4,
            text: 'Luxury skincare ad, square 1:1. A young woman with natural freckled skin leans on a travertine stone table in soft morning window light, applying a dab of white cream to her cheek and smiling slightly at the camera. In front of her: an open frosted glass jar with a gold lid, labeled "[ÉCLAT DE SOIE] PARIS". A few white petals on the table, sheer linen curtains behind. Top: "[ÉCLAT DE SOIE]" in large gold serif capitals, and "[THE HYDRATING REPAIR CREAM]" under it. Bottom: "[ADVANCED CERAMIDE COMPLEX • 50ml]" in small capitals. Warm, natural skin texture, no retouching look.',
          },
        ],
      },
      {
        id: 'pixel',
        name: 'Pixel art',
        layout: 'pair',
        shots: [
          { src: 'pixel-nb3', alt: 'Pixel-art banana with shading, drawn cell by cell on a grid', label: 'Nano Banana 3' },
          { src: 'pixel-gpt', alt: 'Flat pixel-art banana from GPT Image 2.6', label: 'GPT Image 2.6' },
        ],
        credit: 'Images: @Angaisb_ on X',
        prompts: [
          {
            title: 'Prompt',
            text: '16×16 pixel art of a [banana] on a light graph-paper grid, 1:1. Each pixel fills exactly one grid cell. Black 1-pixel outline, three shades of yellow for light and shadow, a brown stem. No anti-aliasing, no blur, no extra details outside the grid.',
          },
        ],
      },
      {
        id: 'zoom',
        name: 'Zoom in 10x',
        layout: 'triple',
        shots: [
          { src: 'gown-1x', alt: 'Full gown on a mannequin', label: '1x' },
          { src: 'gown-4x', alt: 'The bodice at 4x zoom', label: '4x' },
          { src: 'gown-10x', alt: 'Lace and gold embroidery at 10x zoom', label: '10x' },
        ],
        credit: 'Images: Google AI for Developers',
        prompts: [
          {
            title: 'Prompt',
            note: 'Set the size to 4K or 8K, then zoom in.',
            preview: 0.45,
            text: 'Haute couture gown on a vintage dress form against a black studio background, 3:4. Emerald silk satin bodice with raised gold bullion embroidery in baroque scrolls, ivory hand-made Chantilly lace over the shoulders with tiny seed pearls, and a long pleated ivory chiffon skirt. Museum catalog photo, soft top light. Every thread, bead and lace hole stays sharp up close.',
          },
        ],
      },
    ],
  },
  {
    id: 'layers',
    name: 'Layers',
    subtitle: 'Change one part of an image and keep the rest as it was.',
    items: [
      {
        id: 'kyoto',
        name: 'A poster in 4 layers',
        layout: 'layers',
        shots: [
          { src: 'kyoto-full', alt: 'Vintage Kyoto travel poster with a torii gate and a white cat', label: 'Poster' },
          { src: 'kyoto-l0', alt: 'Background layer: garden, pagoda and stone path', label: 'Background' },
          { src: 'kyoto-l1', alt: 'Layer with only the torii gate and lanterns', label: 'Gate' },
          { src: 'kyoto-l2', alt: 'Layer with only the cat', label: 'Cat' },
          { src: 'kyoto-l3', alt: 'Layer with only the title and border', label: 'Text' },
        ],
        credit: 'Image: Google',
        prompts: [
          {
            title: 'Prompt',
            note: 'Settings: 2:3, 2K, thinking level high.',
            preview: 0.45,
            text: `Generate a vintage Kyoto travel poster as 4 full-canvas pixel-registered PNG layers, keeping every element at its EXACT canvas coordinates and scale (do not re-center, enlarge, or crop any layer): (1) Layer 0: clean cherry-blossom garden, pagoda, and stone path backdrop; (2) Layer 1: ONLY the vermilion torii gate and stone lanterns on transparency; (3) Layer 2: ONLY the sitting white cat and fallen petals on transparency; (4) Layer 3: ONLY the cream poster border and 'KYOTO JAPAN' title on transparency.`,
          },
        ],
      },
      {
        id: 'sweater',
        name: 'Change the sweater',
        layout: 'pair',
        shots: [
          { src: 'sweater-before', alt: 'Man in headphones wearing a beige sweater', label: 'Before' },
          { src: 'sweater-after', alt: 'The same photo with a burgundy sweater', label: 'After' },
        ],
        credit: GC,
        prompts: [{ title: 'Edit', text: 'Change the sweater to burgundy' }],
      },
      {
        id: 'text-layer',
        name: 'Edit the text on a photo',
        layout: 'pair',
        shots: [
          { src: 'text-before', alt: 'Ad with the headline In your own world', label: 'Before' },
          { src: 'text-after', alt: 'The same ad with the headline In your own calm', label: 'After' },
        ],
        credit: GC,
        prompts: [
          {
            title: 'Prompt',
            note: 'Attach your image first. The text becomes a separate layer you can retype.',
            text: 'Using Nano Banana 3, make a layered SVG with editable text.',
          },
          {
            title: 'Edit',
            text: 'Change the headline to "[In your own calm.]" Keep everything else exactly the same.',
          },
        ],
      },
      {
        id: 'frog',
        name: 'Make the frog chrome',
        layout: 'pair',
        shots: [
          { src: 'frog-before', alt: 'Pink ceramic frog with a crown next to a gold mirror', label: 'Before' },
          { src: 'frog-after', alt: 'The same frog in chrome, nothing else changed', label: 'After' },
        ],
        credit: DM,
        prompts: [
          {
            title: 'Prompt',
            preview: 0.4,
            text: 'Studio still life on a flat sky-blue background. A pink orchid-patterned ceramic frog wearing a small gold crown sits in a round hole in the tabletop. Behind it: a gold baroque oval mirror reflecting the frog, a red-and-white toadstool candle holder with a lit white candle on the left, a cobalt-blue vase with pink orchids on the right. Soft daylight, crisp product-photo look, 16:9.',
          },
          {
            title: 'Edit',
            text: 'Make the frog chrome. Keep everything else exactly the same: the mirror, the candle, the flowers, the light.',
          },
        ],
      },
    ],
  },
  {
    id: 'light',
    name: 'Light',
    subtitle: 'Light and shadows behave like in a real photo.',
    items: [
      {
        id: 'pencil',
        name: 'Pencil in a glass of water',
        shots: [{ src: 'pencil', alt: 'Yellow pencil in a glass of water, bent by refraction' }],
        credit: DM,
        prompts: [
          {
            title: 'Prompt',
            preview: 0.18,
            text: `16:9 widescreen crisp 0-degree tabletop-level optical-physics photograph captured on an 85mm medium-format lens in blazing bright sunlit morning kitchen light, turning the simplest high-school Snell's Law refraction demo—a yellow pencil resting in a clear glass of water—into dazzling museum-grade crystal optics. Follow this exact spatial layout: anchored crisply off-center left across x=18-50%, y=10-86% stands a tall cylindrical crystal-clear smooth thin-walled borosilicate drinking glass resting flush on a bright sunlit snow-white woven linen tabletop (y=72-100%) against a luminous airy pale sky-white sunlit plaster backdrop (y=0-74%). Filled cleanly to mid-height at y=46% with crystal-clear water topped by a gleaming silver-bright concave surface meniscus and tiny sparkling micro-bubbles clinging along the inner glass wall, the glass holds one bright classic hexagonal canary-yellow wooden pencil with pink rubber eraser and sharpened graphite tip leaning diagonally from upper-left (x=14%, y=6%) down into lower-right inside the glass (x=44%, y=80%)! Right across the gleaming water boundary at y=46%, authentic Snell's Law optical refraction visibly snaps and shifts the submerged lower half of the yellow pencil starkly sideways and magnifies its width cleanly inside the curved cylindrical water lens! Projected dynamically across the entire bright open right half of the white linen cloth (x=48-100%, y=64-98%), sunlight focused through the cylindrical water glass paints a dazzling crisp bright optical caustic—twin blazing pearlescent-white curving light arcs fringed softly with subtle prismatic cyan and warm amber spectral dispersion edges! Direct blazing morning sunlight from upper-left at 10 o'clock illuminates the crystal glass, bright yellow wood grain, and luminous caustic wings with radiant high-key clarity. Overall contrast is crisp, luminous everyday optical elegance.`,
          },
        ],
      },
      {
        id: 'magnet',
        name: 'Iron filings and a magnet',
        shots: [{ src: 'magnet', alt: 'Iron filings tracing field lines around a red and blue bar magnet' }],
        credit: DM,
        prompts: [
          {
            title: 'Prompt',
            preview: 0.35,
            text: '16:9 widescreen direct 90-degree overhead macro photograph on an 85mm lens in soft even daylight. A classic red-and-blue bar magnet lies horizontally at the exact center (x=32-68%, y=44-56%) on a sheet of textured white watercolor paper. Thousands of fine dark iron filings follow the real magnetic field: dense spiky bristles at both poles, smooth curved field lines looping from the red end to the blue end above and below the magnet, fading into scattered single filings at the edges of the frame. Tiny sharp shadows under each filing. No hands, no text, full-bleed photograph, no borders.',
          },
        ],
      },
      {
        id: 'drop',
        name: 'Dish soap on pepper water',
        shots: [{ src: 'drop', alt: 'A drop of soap pushing ground pepper to the edges of a white dish' }],
        credit: DM,
        prompts: [
          {
            title: 'Prompt',
            preview: 0.2,
            text: `16:9 widescreen direct 90-degree overhead high-speed kitchen-physics macro photograph captured at 1/2000 second on an 85mm macro lens at f/4.5 in bright sunlit morning daylight, capturing the classic Marangoni surface-tension recoil the instant a single drop of golden dish soap touches pepper-dusted water in a white porcelain dish. Follow this exact spatial layout: centered slightly left across x=16-84%, y=4-94% on a sunlit pale blonde butcher-block tabletop sits a wide, shallow, minimalist matte-white ceramic dish filled with crystal-clear water. Right at the center of the water surface (x=48%, y=48%), a sleek clear glass pipette tip just above frame has released one tiny luminous golden-amber drop of liquid surfactant touching the water—creating a tiny concentric ripple ring and an instant radial surface-tension gradient! Swept outward in a dramatic, razor-sharp circular recoil front from x=30-66%, y=22-74% is a completely pristine, crystal-clear circular central zone of pure bare water surrounded by a dense, crisp, radially streaking halo ring of thousands of floating dark finely ground black-and-reddish peppercorn flakes crowded toward the outer porcelain rim! Bright morning sunlight casts tiny sharp shadows of the floating pepper ring directly onto the submerged white porcelain floor a centimeter below. Zero hands, zero text, full-bleed photograph, no borders. Overall contrast is joyful, unmistakable everyday fluid-surface physics.`,
          },
        ],
      },
      {
        id: 'lamp',
        name: 'Move the lamp',
        layout: 'pair',
        shots: [
          { src: 'lamp-before', alt: 'Blue room with an orange floor lamp on the right', label: 'Before' },
          { src: 'lamp-after', alt: 'The lamp moved to the left, the light moved with it', label: 'After' },
        ],
        credit: DM,
        prompts: [
          {
            title: 'Prompt',
            preview: 0.45,
            text: 'Minimal interior photo, 16:9. A deep cobalt-blue room with a narrow window on the left. A blue bouclé armchair and a round blue side table with a book on it. A chrome arc floor lamp with an orange glass shade stands in the right corner and lights the room with a warm glow. Polished concrete floor, soft evening light.',
          },
          {
            title: 'Edit',
            text: 'Move the floor lamp to the left, next to the side table. Keep everything else exactly the same. The light on the walls and the shadows should follow the lamp.',
          },
        ],
      },
    ],
  },
  {
    id: 'text',
    name: 'Text',
    subtitle: 'Words in the image come out spelled right, even on a whole page.',
    items: [
      {
        id: 'poster',
        name: 'A poster',
        shots: [{ src: 'poster', alt: 'Yellow folded poster with a halftone lily and the word FLOR' }],
        credit: DM,
        prompts: [
          {
            title: 'Prompt',
            text: 'Vintage botanical exhibition poster on folded mustard-yellow paper with visible fold creases. A large black halftone engraving of a single lily in the center. The word "FLOR" in huge black bold grotesque letters across the top, and "LA FUERZA DE LO SILVESTRE" in black bold capitals in the bottom left. Flat printed look, 2:3.',
          },
        ],
      },
      {
        id: 'soda',
        name: 'SOAP becomes SODA',
        layout: 'pair',
        shots: [
          { src: 'soda-before', alt: 'Frosty silver can with the word SOAP', label: 'Before' },
          { src: 'soda-after', alt: 'The same can with the word SODA', label: 'After' },
        ],
        credit: DM,
        prompts: [
          {
            title: 'Prompt',
            text: 'A frosty silver aluminum can floating at a slight tilt on a deep blue to white gradient background, covered in water droplets. The word "SOAP" printed vertically along the can in big white bold letters. Studio product shot, 3:4.',
          },
          {
            title: 'Edit',
            text: 'Change the text on the can from "SOAP" to "SODA". Keep the font, the droplets and everything else exactly the same.',
          },
        ],
      },
      {
        id: 'sign',
        name: 'A tiled shop sign',
        shots: [{ src: 'padaria', alt: 'Blue and white tiled sign reading Padaria do Sol, Pão Quente' }],
        credit: DM,
        prompts: [
          {
            title: 'Prompt',
            text: 'Street photo of an old bakery in Lisbon, 16:9. Above the door, a long sign of hand-painted blue and white azulejo tiles with ornate scroll borders reads "[PADARIA DO SOL • PÃO QUENTE]" in bold blue serif letters. Weathered limestone facade, an iron street lamp, warm afternoon sun.',
          },
        ],
      },
      {
        id: 'sardines',
        name: 'Packaging',
        shots: [{ src: 'sardines', alt: 'Colourful vintage sardine tins on a stone table' }],
        credit: DM,
        prompts: [
          {
            title: 'Prompt',
            text: 'Overhead photo of eight vintage Portuguese sardine tins scattered on a beige stone table, 16:9. Each tin has its own retro label in red, mustard, teal and navy, with engraved fish and waves, and the word "[SARDINES]" plus small text like "[IN OLIVE OIL]" and "[NET WT. 125g]". Two tins have the ring pull lifted. Soft daylight.',
          },
        ],
      },
      {
        id: 'typography',
        name: 'Lettering',
        shots: [{ src: 'typography', alt: 'The words Dynamic Typography in bouncy blue letters on red' }],
        credit: DM,
        prompts: [
          {
            title: 'Prompt',
            text: 'The words "[DYNAMIC TYPOGRAPHY]" filling the whole frame in huge hand-cut cobalt-blue letters on a flat tomato-red background, 16:9. Letters of different heights, tilted and bouncing, with small lime-green paper scraps between them. Flat graphic poster, no other elements.',
          },
        ],
      },
      {
        id: 'product-page',
        name: 'A product page from one line',
        shots: [{ src: 'kiln', alt: 'Kiln & Co. product page for a ceramic pour-over coffee dripper' }],
        credit: 'Image: jjcm on Hacker News',
        prompts: [
          {
            title: 'Prompt',
            text: 'A product page for the Kiln & Co. handmade ceramic pour-over coffee dripper.',
          },
        ],
      },
      {
        id: 'headphones',
        name: 'One product, three formats',
        shots: [{ src: 'product-page', alt: 'Headphones shown as a product page, a marketplace listing and a social ad' }],
        credit: GC,
        prompts: [
          {
            title: 'Prompt',
            text: 'A clean e-commerce product page for [premium wireless headphones in cognac leather and brushed aluminum]. Big product photo on a light background, product name, price, color swatches, an "Add to bag" button and a short list of features. Modern sans-serif font, lots of white space, desktop layout.',
          },
          {
            title: 'Edit',
            text: 'Now make a marketplace listing and a vertical social ad for the same product. Keep the photo, colors and fonts.',
          },
        ],
      },
      {
        id: 'brand',
        name: 'Your font, colors and logo',
        layout: 'pair',
        shots: [
          { src: 'brand-before', alt: 'Cream record sleeve with a script font', label: 'Before' },
          { src: 'brand-after', alt: 'The same sleeve in mustard with a bold serif font', label: 'After' },
        ],
        credit: DM,
        prompts: [
          {
            title: 'Edit',
            text: `Change font to Phudu Black
Change colour to #BB800C`,
          },
          {
            title: 'Prompt',
            note: 'Attach your image and your logo:',
            text: 'Put the logo from the second image in the bottom right corner of the first image. Keep its exact shape and colors. Don’t change anything else.',
          },
        ],
      },
    ],
  },
];

/** Same tones as the other guides, deepened for the light background. */
const tones = ['#db2777', '#e0a100', '#7c4dff', '#ea6a0a'];

function Shots({ item }: { item: Item }) {
  const cls = item.layout === 'pair' ? own.pair : item.layout === 'triple' ? own.triple : item.layout === 'layers' ? own.layers : own.single;
  return (
    <figure className={own.figure}>
      <div className={cls}>
        {item.shots.map((s) => (
          <div key={s.src} className={own.shot}>
            <img src={`/nano-banana/${s.src}.jpg`} alt={s.alt} loading="lazy" decoding="async" />
            {s.label && <span className={own.label}>{s.label}</span>}
          </div>
        ))}
      </div>
      <figcaption className={own.credit}>{item.credit}</figcaption>
    </figure>
  );
}

function PartBlock({ part, index }: { part: Part; index: number }) {
  return (
    <section id={part.id} className={styles.feature} style={{ '--tone': tones[index] } as CSSProperties}>
      <header className={styles.featureHead}>
        <h2>
          <span className={styles.number}>{index + 1}.</span> {part.name}
        </h2>
        <p className={styles.subtitle}>{part.subtitle}</p>
      </header>

      <div className={`${styles.featureBody} ${own.items}`}>
        {part.items.map((item) => (
          <article key={item.id} id={item.id} className={own.item}>
            <h3 className={own.itemName}>{item.name}</h3>
            <Shots item={item} />
            <div className={styles.actions}>
              {item.prompts.map((p, i) => (
                <CopyPrompt
                  key={i}
                  trackAs={`${item.name}: ${p.title} ${i + 1}`}
                  title={p.title}
                  note={p.note}
                  text={p.text}
                  previewParagraphs={p.preview}
                />
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default function NanoBananaPage() {
  return (
    <div className={`${styles.page} ${styles.light}`}>
      <header className={styles.header}>
        <ResourcesBackLink />
      </header>

      <main>
        <h1 className={`${styles.title} ${own.title}`}>
          <span>Nano Banana 3</span> prompts
        </h1>
        <p className={styles.lead}>
          Every image from my Nano Banana 3 video and carousel, with a prompt to paste into Gemini.
        </p>

        <nav className={`${styles.toc} ${own.toc}`} aria-label="Contents">
          {parts.map((p, i) => (
            <a key={p.id} href={`#${p.id}`} style={{ '--tone': tones[i] } as CSSProperties}>
              <span>{i + 1}</span> {p.name}
            </a>
          ))}
        </nav>

        <div className={styles.features}>
          {parts.map((p, i) => <PartBlock key={p.id} part={p} index={i} />)}
        </div>
      </main>

      <footer className={styles.footer}>
        <div>Made by me &copy;2026</div>
        <a href="/">pomazkov.com</a>
      </footer>
    </div>
  );
}
