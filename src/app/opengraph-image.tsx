import { ImageResponse } from 'next/og';

export const runtime = 'edge';

export const alt = 'Ernesisera · Websites & Web Apps by Ernesis Digital Tech';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default async function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background:
            'linear-gradient(135deg, #090d16 0%, #111827 55%, #1e1b4b 100%)',
          padding: '56px 64px',
          color: '#ffffff',
          fontFamily: 'system-ui, -apple-system, sans-serif',
        }}
      >
        {/* Top Row: Brand & CAC Badge */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div
              style={{
                width: '54px',
                height: '54px',
                borderRadius: '14px',
                background:
                  'linear-gradient(135deg, #4f46e5 0%, #7c3aed 55%, #10b981 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '24px',
                fontWeight: 800,
              }}
            >
              {'</>'}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span style={{ fontSize: '30px', fontWeight: 900 }}>
                Ernesisera
              </span>
              <span style={{ fontSize: '15px', color: '#a5b4fc' }}>
                Solo Developer Studio · All Industries
              </span>
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              backgroundColor: 'rgba(16, 185, 129, 0.16)',
              border: '1px solid rgba(52, 211, 153, 0.45)',
              color: '#6ee7b7',
              padding: '10px 20px',
              borderRadius: '999px',
              fontSize: '16px',
              fontWeight: 700,
            }}
          >
            Ernesis Digital Tech · CAC Registered
          </div>
        </div>

        {/* Center Headline */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div
            style={{
              fontSize: '58px',
              fontWeight: 900,
              lineHeight: 1.1,
              letterSpacing: '-0.03em',
              maxWidth: '980px',
            }}
          >
            Conversational, Motion-Rich Websites Built For Every Industry.
          </div>
          <div
            style={{
              fontSize: '24px',
              color: '#cbd5e1',
              maxWidth: '880px',
            }}
          >
            Responsive UI · Admin Control · Blog & Support · NGN & USD Pricing
          </div>
        </div>

        {/* Bottom Strip */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderTop: '1px solid rgba(148, 163, 184, 0.2)',
            paddingTop: '24px',
            fontSize: '18px',
            color: '#94a3b8',
          }}
        >
          <span>WhatsApp: +234 816 948 6462</span>
          <span style={{ color: '#34d399', fontWeight: 700 }}>
            Rate: ₦1,500 = $1 USD
          </span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}