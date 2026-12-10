import { mkdir, writeFile } from 'node:fs/promises'
import { dirname } from 'node:path'

const WP = 'https://laafffair.com/wp-content/uploads/2025/05'
const OUT = 'public/assets'

const photos = [
  ['laafffair-logo.png', 'logo.png'],
  ['Copy-of-DSC_1260-scaled-1-1536x1022.jpg', 'dining.jpg'],
  ['Copy-of-DSC_1260-scaled-1-860x572.jpg', 'dining-small.jpg'],
  ['Copy-of-DSC_1204-scaled-1-1536x1022.jpg', 'entrance.jpg'],
  ['Copy-of-DSC_1204-scaled-1-860x572.jpg', 'entrance-small.jpg'],
  ['Copy-of-DSC_1204-scaled-1-2048x1362.jpg', 'entrance-full.jpg'],
  ['DSC_7959-scaled-1-860x1293.jpg', 'corridor.jpg'],
  ['DSC_7959-scaled-1-1362x2048.jpg', 'corridor-full.jpg'],
  ['WhatsApp-Image-2024-08-14-at-9.36.00-PM-700x1049.jpg', 'rolls.jpg'],
  ['WhatsApp-Image-2024-08-14-at-9.36.00-PM.jpg', 'rolls-full.jpg'],
  ['WhatsApp-Image-2024-08-14-at-9.35.55-PM-e1724092833240.jpg', 'spread.jpg'],
  ['WhatsApp-Image-2024-08-14-at-9.38.28-PM.jpg', 'bar.jpg'],
]

const jobs = photos.map(([remote, local]) => ({ url: `${WP}/${remote}`, out: `${OUT}/photos/${local}` }))
for (let n = 1; n <= 28; n++) {
  const id = String(n).padStart(4, '0')
  jobs.push({ url: `${WP}/Menu_page-${id}-430x600.jpg`, out: `${OUT}/menu/${id}-thumb.jpg` })
  jobs.push({ url: `${WP}/Menu_page-${id}-1101x1536.jpg`, out: `${OUT}/menu/${id}-full.jpg` })
}

/** A free server-side image proxy, used only when the origin refuses this runner. */
function proxied(url) {
  const bare = url.replace(/^https?:\/\//, '')
  return `https://images.weserv.nl/?url=${encodeURIComponent(bare)}`
}

async function pull(url) {
  const res = await fetch(url, { redirect: 'follow' })
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  const buf = Buffer.from(await res.arrayBuffer())
  if (buf.length < 1024) throw new Error(`suspiciously small (${buf.length} bytes)`)
  return buf
}

const failures = []
const proxiedOk = []
async function grab(job) {
  let firstError = ''
  try {
    const buf = await pull(job.url)
    await mkdir(dirname(job.out), { recursive: true })
    await writeFile(job.out, buf)
    return buf.length
  } catch (err) {
    firstError = err.message
  }
  try {
    const buf = await pull(proxied(job.url))
    await mkdir(dirname(job.out), { recursive: true })
    await writeFile(job.out, buf)
    proxiedOk.push(job.out)
    return buf.length
  } catch (err) {
    failures.push(`${job.url} -> direct: ${firstError}; proxy: ${err.message}`)
    return 0
  }
}

let total = 0
for (let i = 0; i < jobs.length; i += 6) {
  const sizes = await Promise.all(jobs.slice(i, i + 6).map(grab))
  total += sizes.reduce((a, b) => a + b, 0)
}
if (proxiedOk.length) console.warn(`${proxiedOk.length} assets came through the proxy rather than the origin.`)
if (failures.length) {
  // Best effort by design: a missing picture must never block a deploy of the site.
  console.warn(`WARNING: ${failures.length} of ${jobs.length} assets could not be fetched:`)
  for (const f of failures) console.warn('  ' + f)
}
console.log(`Fetched ${jobs.length - failures.length} of ${jobs.length} assets (${(total / 1048576).toFixed(1)} MB)`)
