// Generates premium-looking product illustrations as SVGs.
// Run with:  node scripts/gen-product-images.mjs
// Output:    public/images/products/*.svg
import { mkdirSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const outDir = join(root, 'public', 'images', 'products')
mkdirSync(outDir, { recursive: true })

const FONT =
  "-apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif"

const defs = (c) => `
  <defs>
    <radialGradient id="bg" cx="50%" cy="28%" r="78%">
      <stop offset="0" stop-color="${c.bgLight}"/>
      <stop offset="1" stop-color="${c.bgDark}"/>
    </radialGradient>
    <linearGradient id="prod" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="${c.dark}"/>
      <stop offset="0.16" stop-color="${c.base}"/>
      <stop offset="0.5" stop-color="${c.light}"/>
      <stop offset="0.84" stop-color="${c.base}"/>
      <stop offset="1" stop-color="${c.dark}"/>
    </linearGradient>
    <linearGradient id="prodv" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${c.light}"/>
      <stop offset="0.5" stop-color="${c.base}"/>
      <stop offset="1" stop-color="${c.dark}"/>
    </linearGradient>
    <linearGradient id="metal" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#b6bdc2"/>
      <stop offset="0.18" stop-color="#eef1f3"/>
      <stop offset="0.5" stop-color="#f9fbfc"/>
      <stop offset="0.82" stop-color="#e1e6e9"/>
      <stop offset="1" stop-color="#a7aeb3"/>
    </linearGradient>
    <filter id="soft" x="-40%" y="-40%" width="180%" height="180%">
      <feGaussianBlur stdDeviation="11"/>
    </filter>
    <filter id="drop" x="-40%" y="-40%" width="180%" height="180%">
      <feDropShadow dx="0" dy="16" stdDeviation="15" flood-color="#1f3528" flood-opacity="0.20"/>
    </filter>
  </defs>`

const backdrop = (c) => `
  <rect width="400" height="400" fill="url(#bg)"/>
  <circle cx="322" cy="76" r="96" fill="${c.light}" opacity="0.16"/>
  <circle cx="66" cy="336" r="78" fill="${c.light}" opacity="0.13"/>
  <ellipse cx="200" cy="356" rx="116" ry="18" fill="#1f3528" opacity="0.18" filter="url(#soft)"/>`

const paw = (x, y, s, fill) => `
  <g transform="translate(${x} ${y}) scale(${s})" fill="${fill}">
    <ellipse cx="-9" cy="-6" rx="4.2" ry="5.2"/>
    <ellipse cx="0" cy="-9.5" rx="4.2" ry="5.2"/>
    <ellipse cx="9" cy="-6" rx="4.2" ry="5.2"/>
    <ellipse cx="0" cy="6.5" rx="8" ry="6.6"/>
  </g>`

const brandText = (x, y, fill, size = 8.5) =>
  `<text x="${x}" y="${y}" text-anchor="middle" font-family="${FONT}" font-size="${size}" letter-spacing="1.4" fill="${fill}" opacity="0.72">MEADOW &amp; PAW</text>`

// ---------------------------------------------------------------- pouch
function pouch(c, w1, w2) {
  return `${defs(c)}${backdrop(c)}
  <g filter="url(#drop)">
    <rect x="128" y="96" width="144" height="26" rx="5" fill="${c.dark}"/>
    <rect x="128" y="96" width="144" height="8" rx="4" fill="${c.base}" opacity="0.55"/>
    <path d="M133 118 L267 118 L285 334 Q286 350 269 350 L131 350 Q114 350 115 334 Z" fill="url(#prod)"/>
    <path d="M133 118 L162 118 L174 350 L131 350 Q114 350 115 334 Z" fill="#000" opacity="0.07"/>
    <path d="M267 118 L238 118 L226 350 L269 350 Q286 350 285 334 Z" fill="#000" opacity="0.07"/>
    <rect x="149" y="126" width="12" height="212" rx="6" fill="#fff" opacity="0.18"/>
    <line x1="129" y1="133" x2="271" y2="133" stroke="${c.dark}" stroke-width="2" stroke-dasharray="4 3" opacity="0.45"/>
    <rect x="156" y="152" width="88" height="154" rx="13" fill="#ffffff" opacity="0.98"/>
    <rect x="156" y="152" width="88" height="154" rx="13" fill="none" stroke="${c.dark}" stroke-opacity="0.12"/>
    ${paw(200, 186, 1.05, c.accent)}
    ${brandText(200, 214, c.dark)}
    <line x1="174" y1="222" x2="226" y2="222" stroke="${c.accent}" stroke-width="2"/>
    <text x="200" y="246" text-anchor="middle" font-family="${FONT}" font-size="16" font-weight="700" fill="${c.dark}">${w1}</text>
    <text x="200" y="266" text-anchor="middle" font-family="${FONT}" font-size="16" font-weight="700" fill="${c.dark}">${w2}</text>
    <text x="200" y="288" text-anchor="middle" font-family="${FONT}" font-size="7" letter-spacing="1.4" fill="${c.dark}" opacity="0.6">PREMIUM CAT FOOD</text>
  </g>`
}

// ---------------------------------------------------------------- can
function can(c, w1, w2) {
  return `${defs(c)}${backdrop(c)}
  <g filter="url(#drop)">
    <path d="M120 150 L120 316 A80 16 0 0 0 280 316 L280 150 Z" fill="url(#metal)"/>
    <ellipse cx="200" cy="316" rx="80" ry="16" fill="#9aa1a6"/>
    <path d="M120 184 L120 274 A80 16 0 0 0 280 274 L280 184 Z" fill="#ffffff" opacity="0.97"/>
    <rect x="120" y="182" width="160" height="4" fill="${c.dark}"/>
    <rect x="120" y="186" width="160" height="3" fill="${c.accent}" opacity="0.65"/>
    <rect x="138" y="156" width="13" height="150" rx="6" fill="#fff" opacity="0.30"/>
    ${paw(200, 212, 0.72, c.accent)}
    ${brandText(200, 234, c.dark, 8)}
    <text x="200" y="256" text-anchor="middle" font-family="${FONT}" font-size="15" font-weight="700" fill="${c.dark}">${w1}</text>
    <text x="200" y="272" text-anchor="middle" font-family="${FONT}" font-size="10.5" font-weight="600" letter-spacing="0.8" fill="${c.dark}" opacity="0.8">${w2}</text>
    <ellipse cx="200" cy="150" rx="80" ry="17" fill="url(#metal)"/>
    <ellipse cx="200" cy="150" rx="64" ry="12" fill="#cfd5d8"/>
    <ellipse cx="200" cy="150" rx="64" ry="12" fill="none" stroke="#aab1b6"/>
    <ellipse cx="200" cy="149" rx="50" ry="8.5" fill="#c1c7cb"/>
    <ellipse cx="200" cy="147" rx="15" ry="5" fill="#9aa1a6"/>
    <rect x="193" y="146" width="14" height="3.4" rx="1.7" fill="#7f868b"/>
  </g>`
}

// ---------------------------------------------------------------- bottle
function bottle(c, w1, w2) {
  return `${defs(c)}${backdrop(c)}
  <g filter="url(#drop)">
    <rect x="184" y="130" width="32" height="30" fill="${c.base}"/>
    <rect x="176" y="100" width="48" height="32" rx="9" fill="${c.dark}"/>
    <rect x="176" y="100" width="48" height="11" rx="5" fill="${c.base}" opacity="0.5"/>
    <rect x="150" y="154" width="100" height="180" rx="27" fill="url(#prod)"/>
    <rect x="150" y="198" width="100" height="136" rx="26" fill="${c.accent}" opacity="0.30"/>
    <rect x="150" y="198" width="100" height="4" fill="${c.dark}" opacity="0.3"/>
    <rect x="164" y="170" width="12" height="146" rx="6" fill="#fff" opacity="0.28"/>
    <rect x="160" y="194" width="80" height="108" rx="11" fill="#ffffff" opacity="0.97"/>
    ${paw(200, 219, 0.78, c.accent)}
    ${brandText(200, 240, c.dark, 7.5)}
    <line x1="176" y1="247" x2="224" y2="247" stroke="${c.accent}" stroke-width="1.8"/>
    <text x="200" y="267" text-anchor="middle" font-family="${FONT}" font-size="13" font-weight="700" fill="${c.dark}">${w1}</text>
    <text x="200" y="283" text-anchor="middle" font-family="${FONT}" font-size="11" font-weight="600" letter-spacing="0.6" fill="${c.dark}" opacity="0.8">${w2}</text>
    <text x="200" y="296" text-anchor="middle" font-family="${FONT}" font-size="6.4" letter-spacing="1" fill="${c.dark}" opacity="0.55">250ML</text>
  </g>`
}

// ---------------------------------------------------------------- bowl
function bowl(c, w1, w2) {
  const kibble = [
    [176, 205, '#c98a4a'],
    [196, 200, '#a9762f'],
    [216, 205, '#d9a45e'],
    [186, 212, '#b57c34'],
    [206, 213, '#c98a4a'],
    [226, 211, '#a9762f'],
    [166, 212, '#d9a45e'],
    [236, 210, '#b57c34'],
    [196, 214, '#d9a45e'],
    [216, 215, '#b57c34'],
  ]
    .map(
      ([x, y, f]) =>
        `<ellipse cx="${x}" cy="${y}" rx="9.5" ry="6.4" fill="${f}" stroke="#7c5218" stroke-opacity="0.35"/>`,
    )
    .join('')
  return `${defs(c)}${backdrop(c)}
  <g filter="url(#drop)">
    <path d="M110 212 A90 26 0 0 0 290 212 L266 302 Q264 322 244 322 L156 322 Q136 322 134 302 Z" fill="url(#prodv)"/>
    <ellipse cx="200" cy="212" rx="90" ry="26" fill="${c.light}"/>
    <ellipse cx="200" cy="212" rx="90" ry="26" fill="none" stroke="${c.dark}" stroke-opacity="0.25"/>
    <ellipse cx="200" cy="212" rx="79" ry="21" fill="${c.dark}" opacity="0.22"/>
    ${kibble}
    <path d="M110 212 A90 26 0 0 0 290 212 L266 302 Q264 322 244 322 L156 322 Q136 322 134 302 Z" fill="none"/>
    <path d="M134 248 L266 248 L262 300 Q260 318 243 318 L157 318 Q140 318 138 300 Z" fill="#ffffff" opacity="0.95"/>
    ${paw(200, 268, 0.7, c.accent)}
    <text x="200" y="291" text-anchor="middle" font-family="${FONT}" font-size="12.5" font-weight="700" fill="${c.dark}">${w1}</text>
    <text x="200" y="305" text-anchor="middle" font-family="${FONT}" font-size="9" font-weight="600" letter-spacing="0.8" fill="${c.dark}" opacity="0.8">${w2}</text>
  </g>`
}

// ---------------------------------------------------------------- palettes + map
const P = {
  amber: { bgLight: '#fdf4e6', bgDark: '#f2e2c9', base: '#d7a05a', light: '#f0c684', dark: '#a9743a', accent: '#3f6b4e' },
  forest: { bgLight: '#eef5ee', bgDark: '#d8e8da', base: '#5f9b6e', light: '#8fc79b', dark: '#3f6b4e', accent: '#c98a4a' },
  clay: { bgLight: '#fbeee6', bgDark: '#f0dccb', base: '#cf7f57', light: '#eaa886', dark: '#9c5636', accent: '#3f6b4e' },
  ocean: { bgLight: '#e9f3f7', bgDark: '#cfe3eb', base: '#4f97b5', light: '#8ec2d6', dark: '#2f6f8c', accent: '#3f6b4e' },
  sky: { bgLight: '#eaf1fa', bgDark: '#d3e1f2', base: '#5b8fd1', light: '#93b9e6', dark: '#3a68a3', accent: '#e8a87c' },
  rose: { bgLight: '#fdeef2', bgDark: '#f5d5de', base: '#d1789b', light: '#eda9c1', dark: '#a5527a', accent: '#3f6b4e' },
  violet: { bgLight: '#f3eefb', bgDark: '#e2d7f3', base: '#8e7ac9', light: '#b6a6e2', dark: '#6a58a8', accent: '#e8a87c' },
  leaf: { bgLight: '#eef6ea', bgDark: '#d9ebd0', base: '#7fb069', light: '#a9cf95', dark: '#598a47', accent: '#c98a4a' },
  teal: { bgLight: '#e7f4f2', bgDark: '#cce7e3', base: '#4fa79c', light: '#8accc3', dark: '#337d75', accent: '#e8a87c' },
  honey: { bgLight: '#fdf3e2', bgDark: '#f2e0bd', base: '#d9a44f', light: '#efc987', dark: '#ad7c2c', accent: '#3f6b4e' },
}

const FILES = [
  ['dry.svg', pouch, P.amber, ['DAILY', 'NUTRITION']],
  ['dry-2.svg', pouch, P.ocean, ['OCEAN', 'FISH']],
  ['dry-3.svg', pouch, P.forest, ['GRAIN', 'FREE']],
  ['wet.svg', can, P.ocean, ['SALMON', 'PATE IN GRAVY']],
  ['wet-2.svg', can, P.clay, ['CHICKEN', '& DUCK TRIO']],
  ['wet-3.svg', can, P.leaf, ['VEGGIE', 'WHOLESOME STEW']],
  ['treats.svg', pouch, P.honey, ['CHICKEN', 'TREATS']],
  ['treats-2.svg', pouch, P.teal, ['TUNA', 'FLAKES']],
  ['treats-3.svg', pouch, P.violet, ['CATNIP', 'BITES']],
  ['kitten.svg', pouch, P.rose, ['KITTEN', 'GROWTH']],
  ['kitten-2.svg', can, P.rose, ['JUNIOR', 'WET MEAL']],
  ['health.svg', pouch, P.leaf, ['HAIRBALL', 'CONTROL']],
  ['health-2.svg', bottle, P.amber, ['SALMON', 'OIL']],
  ['health-3.svg', bowl, P.sky, ['CALMING', 'BLEND']],
]

for (const [name, render, palette, words] of FILES) {
  const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" role="img" aria-label="Meadow and Paw ${esc(
    words.join(' '),
  )}">${render(palette, esc(words[0]), esc(words[1]))}</svg>`
  writeFileSync(join(outDir, name), svg)
}

console.log(`Generated ${FILES.length} premium product images -> ${outDir}`)
