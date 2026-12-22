import { ImageResponse } from 'next/og';

export const alt = 'TapTapCreate — Mobile & Mac AI, Creative & Productivity Apps';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: 64,
          background: 'linear-gradient(135deg, #070a12 0%, #111827 55%, #1e1b4b 100%)',
          color: '#ffffff',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
          <div
            style={{
              width: 60,
              height: 60,
              borderRadius: 16,
              background: 'linear-gradient(135deg, #7c3aed, #4f46e5, #0ea5e9)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 32,
              fontWeight: 800,
            }}
          >
            T
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontSize: 28, fontWeight: 800, letterSpacing: '-0.02em' }}>
              TapTapCreate
            </span>
            <span style={{ fontSize: 16, color: '#94a3b8' }}>
              Independent Software Studio · iOS, Android &amp; macOS
            </span>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', maxWidth: 960 }}>
          <div
            style={{
              fontSize: 60,
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: '-0.03em',
            }}
          >
            Apps built to help you create, think &amp; finish.
          </div>
          <div style={{ fontSize: 24, color: '#cbd5e1', marginTop: 22, lineHeight: 1.4 }}>
            Sketchly · Avenlith · Avenlith for Mac · Todo List · Age Calculator · Money Manager
          </div>
        </div>

        <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
          {['6 Live Apps', '3 Co-Founders', 'Apple App Store', 'Google Play'].map((badge) => (
            <div
              key={badge}
              style={{
                padding: '10px 20px',
                borderRadius: 999,
                background: 'rgba(255,255,255,0.08)',
                border: '1px solid rgba(255,255,255,0.16)',
                fontSize: 18,
                fontWeight: 600,
                color: '#e2e8f0',
              }}
            >
              {badge}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size },
  );
}
