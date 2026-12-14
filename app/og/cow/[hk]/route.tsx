import { ImageResponse } from 'next/og'
import { getCow, isValidHk } from '../../../../api-lib/cows'
import { errorJson, withErrors } from '../../../../api-lib/http'

const cowsay = require('cowsay-browser')

// GET /og/cow/:hk: a 1200x630 picture of a shared cow, for link previews
// (Messenger, iMessage, Slack...). Lives outside /api/ because robots.txt
// blocks /api/ and some preview crawlers honor it.
export const dynamic = 'force-dynamic'

const WIDTH = 1200
const HEIGHT = 630
const MAX_TEXT = 200
// A day in browsers, a week at the CDN; previews rarely need refreshing
const IMAGE_CACHE = 'public, max-age=86400, s-maxage=604800'

// The site's own monospace font, fetched once per server instance.
// If it can't load, the per-character grid below still keeps the art aligned.
let fontPromise: Promise<ArrayBuffer | null> | undefined
function loadMonoFont() {
  fontPromise ??= (async () => {
    try {
      const css = await (
        await fetch('https://fonts.googleapis.com/css2?family=Share+Tech+Mono')
      ).text()
      const url = css.match(/src: url\((.+?)\) format\('(opentype|truetype)'\)/)?.[1]
      if (!url) return null
      const res = await fetch(url)
      return res.ok ? await res.arrayBuffer() : null
    } catch (err) {
      console.error('og font load failed', err)
      return null
    }
  })()
  return fontPromise
}

function renderCowText(optionsJson: string): string {
  let options: any = {}
  try {
    options = JSON.parse(optionsJson) || {}
  } catch {}
  let text = typeof options.text === 'string' && options.text ? options.text : 'Moo'
  if (text.length > MAX_TEXT) {
    text = text.substring(0, MAX_TEXT - 3).trim() + '...'
  }
  const opts = { ...options, text }
  return options.action === 'think' ? cowsay.think(opts) : cowsay.say(opts)
}

// One fixed-width cell per character, runs of spaces as one spacer
function Line(props: { line: string; cell: number; height: number; size: number }) {
  const { line, cell, height, size } = props
  const parts: { text: string; space: boolean }[] = []
  for (const ch of line) {
    const space = ch === ' '
    const last = parts[parts.length - 1]
    if (space && last?.space) last.text += ch
    else parts.push({ text: ch, space })
  }
  return (
    <div style={{ display: 'flex', height }}>
      {parts.map((p, i) =>
        p.space ? (
          <div key={i} style={{ width: cell * p.text.length }} />
        ) : (
          <div
            key={i}
            style={{
              display: 'flex',
              justifyContent: 'center',
              width: cell,
              fontSize: size,
              lineHeight: `${height}px`,
            }}
          >
            {p.text}
          </div>
        ),
      )}
    </div>
  )
}

export const GET = withErrors(
  'og.cow',
  async (_request: Request, ctx: { params: Promise<{ hk: string }> }) => {
    const { hk } = await ctx.params
    if (!isValidHk(hk)) {
      return errorJson('not-found', 404)
    }
    const item = await getCow(hk)
    if (!item) {
      return errorJson('not-found', 404)
    }

    const lines = renderCowText(item.options).replace(/\s+$/, '').split('\n')
    const cols = Math.max(...lines.map((l) => l.length), 1)

    // Fit the art into the card, capped so tiny cows don't get huge
    const size = Math.min(
      (WIDTH - 140) / (cols * 0.6),
      (HEIGHT - 150) / (lines.length * 1.2),
      40,
    )
    const cell = size * 0.6
    const lineHeight = size * 1.2

    const font = await loadMonoFont()

    return new ImageResponse(
      (
        <div
          style={{
            width: '100%',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            background: '#0f172a',
            color: '#ffffff',
            fontFamily: font ? 'Mono' : undefined,
          }}
        >
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              padding: '24px 32px',
              background: '#000000',
              borderRadius: 24,
            }}
          >
            {lines.map((line, i) => (
              <Line key={i} line={line} cell={cell} height={lineHeight} size={size} />
            ))}
          </div>
          <div
            style={{
              position: 'absolute',
              bottom: 22,
              right: 36,
              fontSize: 26,
              color: '#a5b4fc',
            }}
          >
            cowsayify.com
          </div>
        </div>
      ),
      {
        width: WIDTH,
        height: HEIGHT,
        fonts: font ? [{ name: 'Mono', data: font, weight: 400, style: 'normal' }] : [],
        headers: { 'Cache-Control': IMAGE_CACHE },
      },
    )
  },
)
