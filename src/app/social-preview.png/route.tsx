import { ImageResponse } from 'next/og';

export const dynamic = 'force-static';
const size = { width: 1200, height: 630 };

export function GET() {
    return new ImageResponse(
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '90px', background: '#12150d', color: '#f1f5f3', fontFamily: 'sans-serif', borderBottom: '12px solid #a6b56b' }}>
            <div style={{ fontSize: 24, color: '#a6b56b', marginBottom: 28 }}>PORTFOLIO / AMRUTHAAJ.COM</div>
            <div style={{ fontSize: 80, fontWeight: 700, letterSpacing: '-3px' }}>Amrutha Laxman</div>
            <div style={{ fontSize: 36, marginTop: 22 }}>Systems Analyst & Full-Stack Developer</div>
            <div style={{ fontSize: 24, color: '#b6bba0', marginTop: 38 }}>React · Next.js · TypeScript · PostgreSQL</div>
            <div style={{ fontSize: 22, color: '#b6bba0', marginTop: 18 }}>Moose Jaw, Saskatchewan, Canada</div>
        </div>,
        size,
    );
}
