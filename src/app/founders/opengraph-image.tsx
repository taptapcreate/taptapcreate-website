import { ImageResponse } from 'next/og';

export const alt = 'TapTapCreate Founders — Pursharth Zutshi, Mahika Panesar & Paras Bagri';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

const CARDS = [
  {
    initials: 'PZ',
    name: 'Pursharth Zutshi',
    role: 'Full-Stack AI Engineer',
    meta: 'React · Next.js · RAG',
    gradient: 'linear-gradient(135deg, #7c3aed, #0ea5e9)',
  },
  {
    initials: 'MP',
    name: 'Mahika Panesar',
    role: 'Frontend Engineer',
    meta: 'B.Tech GNDU · UI/UX',
    gradient: 'linear-gradient(135deg, #ec4899, #8b5cf6)',
  },
  {
    initials: 'PB',
    name: 'Paras Bagri',
    role: 'Full-Stack Engineer',
    meta: 'React · RN · Go',
    gradient: 'linear-gradient(135deg, #059669, #0ea5e9)',
  },
];

export default function FoundersOpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: 60,
          background: 'linear-gradient(135deg, #070a12 0%, #0f172a 60%, #1e1b4b 100%)',
          color: '#ffffff',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontSize: 22, fontWeight: 700, color: '#a78bfa' }}>
            TAPTAPCREATE · CO-FOUNDERS &amp; ENGINEERS
          </div>
          <div
            style={{
              padding: '8px 18px',
              borderRadius: 999,
              background: 'rgba(16,185,129,0.18)',
              border: '1px solid rgba(16,185,129,0.4)',
              fontSize: 16,
              fontWeight: 700,
              color: '#6ee7b7',
            }}
          >
            6 Shipped Apps · iOS · Android · Mac
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 52, fontWeight: 800, letterSpacing: '-0.03em' }}>
            Three engineers. Six shipped apps.
          </div>
          <div style={{ fontSize: 22, color: '#94a3b8', marginTop: 10 }}>
            Live on Apple App Store, Google Play &amp; macOS — built end-to-end.
          </div>
        </div>

        <div style={{ display: 'flex', gap: 24 }}>
          {CARDS.map((c) => (
            <div
              key={c.initials}
              style={{
                flex: 1,
                display: 'flex',
                flexDirection: 'column',
                padding: 26,
                borderRadius: 24,
                background: 'rgba(255,255,255,0.06)',
                border: '1px solid rgba(255,255,255,0.14)',
              }}
            >
              <div
                style={{
                  width: 68,
                  height: 68,
                  borderRadius: 18,
                  background: c.gradient,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 26,
                  fontWeight: 800,
                }}
              >
                {c.initials}
              </div>
              <div style={{ fontSize: 24, fontWeight: 800, marginTop: 18 }}>{c.name}</div>
              <div style={{ fontSize: 16, color: '#cbd5e1', marginTop: 4 }}>{c.role}</div>
              <div style={{ fontSize: 14, color: '#94a3b8', marginTop: 10 }}>{c.meta}</div>
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size },
  );
}
