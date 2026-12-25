// Converts the original images in source-assets/images (kept untouched) into
// optimised WebP files in public/images, plus the Open Graph image and favicons.
// Run: npm run images
import { readdir, mkdir, stat } from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const SRC = 'source-assets/images'
const OUT = 'public/images'
const MAX_WIDTH = 2000
// WordPress resized copies (photo-1024x683.webp) duplicate an original.
const WP_SIZE_VARIANT = /-\d+x\d+(?=\.\w+$)/

await mkdir(OUT, { recursive: true })

const files = (await readdir(SRC)).filter(
  (f) => /\.(jpe?g|png|webp)$/i.test(f) && !WP_SIZE_VARIANT.test(f),
)

let done = 0
const bases = new Set(files.filter((f) => /\.webp$/i.test(f)).map((f) => f.replace(/\.\w+$/, '')))
for (const file of files) {
  const src = path.join(SRC, file)
  const [, base, ext] = file.match(/^(.*)\.(\w+)$/)
  // image.png and image.webp can both exist upstream: keep them apart.
  const name = ext.toLowerCase() !== 'webp' && bases.has(base) ? `${base}-${ext.toLowerCase()}` : base
  const out = path.join(OUT, `${name}.webp`)
  try {
    const [s, o] = await Promise.all([stat(src), stat(out).catch(() => null)])
    if (o && o.mtimeMs > s.mtimeMs) continue
    await sharp(src)
      .rotate()
      .resize({ width: MAX_WIDTH, withoutEnlargement: true })
      .webp({ quality: 78, effort: 5 })
      .toFile(out)
    done++
  } catch (err) {
    console.warn(`skip ${file}: ${err.message}`)
  }
}

// Some photos (team portraits) only exist as a WordPress size variant: use the largest one.
const all = await readdir(SRC)
const originals = new Set(files.map((f) => f.replace(/\.\w+$/, '')))
const variants = new Map()
for (const f of all.filter((f) => WP_SIZE_VARIANT.test(f))) {
  const base = f.replace(WP_SIZE_VARIANT, '').replace(/\.\w+$/, '')
  if (originals.has(base)) continue
  const [w] = f.match(WP_SIZE_VARIANT)[0].slice(1).split('x').map(Number)
  if (!variants.has(base) || variants.get(base).w < w) variants.set(base, { f, w })
}
for (const [base, { f }] of variants) {
  await sharp(path.join(SRC, f)).webp({ quality: 80 }).toFile(path.join(OUT, `${base}.webp`))
}

// The one large about photo only exists as a WordPress size variant.
await sharp(path.join(SRC, 'groupe-de-personnes-preparant-un-plan-d-affaires-dans-un-bureau-1-2048x1365.webp'))
  .resize({ width: 1600 })
  .webp({ quality: 78 })
  .toFile(path.join(OUT, 'groupe-de-personnes-bureau.webp'))

// Open Graph image (1200x630): the white logo on the site's black.
const LOGO = path.join(SRC, 'ChatGPT_Image_May_26__2025__11_15_05_PM-removebg-preview.png')
const logo = await sharp(LOGO).resize({ width: 760 }).toBuffer()
await sharp({ create: { width: 1200, height: 630, channels: 3, background: '#0b0b0c' } })
  .composite([{ input: logo, gravity: 'center' }])
  .jpeg({ quality: 88 })
  .toFile('public/og-image.jpg')

// Favicons: the chart-and-cursor mark (left part of the logo) on black.
const meta = await sharp(LOGO).metadata()
const mark = await sharp(LOGO)
  .extract({ left: 0, top: 0, width: Math.round(meta.width * 0.37), height: Math.round(meta.height * 0.66) })
  .trim()
  .toBuffer()
for (const size of [32, 180, 512]) {
  const inner = await sharp(mark).resize({ width: Math.round(size * 0.72), height: Math.round(size * 0.72), fit: 'inside' }).toBuffer()
  await sharp({ create: { width: size, height: size, channels: 4, background: '#0b0b0c' } })
    .composite([{ input: inner, gravity: 'center' }])
    .png()
    .toFile(`public/favicon-${size}.png`)
}

console.log(`images: ${done} converted, ${files.length} originals checked`)

// "image-202x300.webp" (Erica Montarini Caspani) shares its base name with an unrelated "image.jpg".
await sharp(path.join(SRC, 'image-202x300.webp')).webp({ quality: 82 }).toFile(path.join(OUT, 'Erica-Montarini-Caspani.webp'))
