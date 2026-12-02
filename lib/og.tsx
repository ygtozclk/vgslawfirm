import 'server-only'
import { ImageResponse } from 'next/og'
import { readFile } from 'node:fs/promises'
import { join } from 'node:path'

// Shared renderer for the dynamic og:image routes (opengraph-image.tsx files).
// Layout: VGS logo top-left, page title centred, "vgshukuk.com" at the bottom.
// Colours from the site palette (app/globals.css).

export const ogSize = { width: 1200, height: 630 }
export const ogContentType = 'image/png'

const C = {
  night900: '#150E17',
  night700: '#2A1C2E',
  plum: '#582A51',
  paper: '#FFFFFF',
  mist2: '#A2949F',
  gold500: '#C8A24B',
}

let fontsPromise: Promise<{ heading: Buffer; sans: Buffer }> | null = null
function loadFonts() {
  if (!fontsPromise) {
    const dir = join(process.cwd(), 'assets', 'fonts')
    fontsPromise = Promise.all([
      readFile(join(dir, 'CormorantGaramond-SemiBold.ttf')),
      readFile(join(dir, 'Inter-Medium.ttf')),
    ]).then(([heading, sans]) => ({ heading, sans }))
  }
  return fontsPromise
}

function titleSize(title: string): number {
  if (title.length <= 40) return 76
  if (title.length <= 70) return 64
  if (title.length <= 100) return 54
  return 46
}

export async function renderOgImage({ title, eyebrow }: { title: string; eyebrow?: string }) {
  const { heading, sans } = await loadFonts()
  const panel = (letter: string) => (
    <div
      style={{
        width: 46,
        height: 92,
        background: C.plum,
        color: C.paper,
        display: 'flex',
        alignItems: 'flex-end',
        justifyContent: 'center',
        fontFamily: 'Cormorant',
        fontSize: 50,
        lineHeight: 1,
        paddingBottom: 8,
      }}
    >
      {letter}
    </div>
  )

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: C.night900,
          padding: '56px 72px',
          fontFamily: 'Inter',
          borderTop: `8px solid ${C.gold500}`,
        }}
      >
        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div style={{ display: 'flex', gap: 6 }}>
              {panel('V')}
              {panel('G')}
              {panel('S')}
            </div>
            <div style={{ marginTop: 8, fontSize: 13, letterSpacing: 9, color: C.paper, paddingLeft: 9 }}>
              HUKUK
            </div>
          </div>
          <div style={{ fontSize: 22, color: C.mist2, letterSpacing: 1 }}>Hukuk &amp; Danışmanlık</div>
        </div>

        {/* Title */}
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {eyebrow && (
            <div
              style={{
                fontSize: 22,
                color: C.gold500,
                textTransform: 'uppercase',
                letterSpacing: 4,
                marginBottom: 18,
              }}
            >
              {eyebrow}
            </div>
          )}
          <div
            style={{
              fontFamily: 'Cormorant',
              fontSize: titleSize(title),
              lineHeight: 1.12,
              color: C.paper,
              maxWidth: 1050,
            }}
          >
            {title}
          </div>
        </div>

        {/* Footer */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderTop: `1px solid ${C.night700}`,
            paddingTop: 22,
          }}
        >
          <div style={{ fontSize: 26, color: C.gold500, letterSpacing: 1 }}>vgshukuk.com</div>
          <div style={{ fontSize: 20, color: C.mist2 }}>Ankara</div>
        </div>
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: 'Cormorant', data: heading, style: 'normal', weight: 600 },
        { name: 'Inter', data: sans, style: 'normal', weight: 500 },
      ],
    },
  )
}
