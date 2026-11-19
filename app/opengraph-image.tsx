import { ImageResponse } from 'next/og'

export const alt = 'AgentNativeAuth.com — AI agent identity and authentication domain'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '64px 72px',
        color: '#f4f5ff',
        backgroundColor: '#080c19',
        backgroundImage: 'radial-gradient(ellipse at 78% 52%, rgba(92, 83, 209, 0.28), transparent 48%)',
        fontFamily: 'Arial, sans-serif',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 14, color: '#b7c0db', fontSize: 22, letterSpacing: 4 }}>
        <div style={{ width: 38, height: 38, border: '1px solid rgba(169, 160, 255, 0.55)', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#b6adff', fontSize: 22 }}>A</div>
        AGENTNATIVEAUTH.COM
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
        <div style={{ color: '#a9a0ff', fontSize: 17, letterSpacing: 5 }}>AI AGENT IDENTITY · AUTHENTICATION</div>
        <div style={{ display: 'flex', flexDirection: 'column', fontSize: 64, lineHeight: 1.05, fontWeight: 700, letterSpacing: -3 }}>
          <div style={{ display: 'flex' }}>A domain for the</div>
          <div style={{ display: 'flex' }}>agentic era.</div>
        </div>
        <div style={{ color: '#aab4c9', fontSize: 25 }}>Identity, authentication, and trust for autonomous agents.</div>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: '1px solid rgba(166, 181, 227, 0.2)', paddingTop: 22, color: '#aab4c9', fontSize: 18 }}>
        <span>AVAILABLE FOR ACQUISITION</span>
        <span style={{ color: '#c1bbff' }}>AgentNativeAuth.com</span>
      </div>
    </div>,
    { ...size },
  )
}
