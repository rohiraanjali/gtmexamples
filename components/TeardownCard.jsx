import { useState } from 'react';

const categoryColors = {
  'Pricing & Monetization': '#f9d5e5',
  Branding: '#d9d6ff',
  Onboarding: '#cdeffd',
  Retention: '#cdf5dd',
  Distribution: '#fde9c9',
  Growth: '#fdf5b8',
};

/**
 * Responsive 4:3 teardown thumbnail.
 * The wrapper uses container query units, so it scales cleanly in any grid.
 */
export default function TeardownCard({
  title = "Chargeflow's Pricing Ladder",
  subtitle = '…how one principle got priced four ways.',
  duration = '4 min',
  category = 'Pricing & Monetization',
  artworkSrc = '/fig/chargeflow-pricing-ladder-thumbnail.png',
  featured = false,
}) {
  const [hovered, setHovered] = useState(false);
  const categoryColor = categoryColors[category] ?? '#f9d5e5';

  return (
    <article
      aria-label={`${title} teardown`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: 'relative',
        aspectRatio: '4 / 3',
        overflow: 'hidden',
        borderRadius: 16,
        background: '#19191B',
        border: hovered ? '1px solid rgba(127,227,174,0.35)' : '1px solid rgba(255,255,255,0.09)',
        boxShadow: hovered
          ? '0 28px 56px rgba(0,0,0,0.6), 0 0 0 1px rgba(127,227,174,0.35)'
          : '0 12px 28px rgba(0,0,0,0.45)',
        transform: hovered ? 'translateY(-12px) scale(1.05)' : 'translateY(0) scale(1)',
        transition: 'transform .35s cubic-bezier(.34,1.56,.64,1), border-color .25s, box-shadow .35s',
        containerType: 'size',
        isolation: 'isolate',
      }}
    >
      <img
        src={artworkSrc}
        alt=""
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: '100% 60%',
          transform: 'scale(1.35)',
          transformOrigin: 'right center',
        }}
      />
      <div style={{ position: 'absolute', inset: 0, background: 'rgba(28,28,32,0.76)' }} />

      <div style={{ position: 'absolute', top: 16, right: 16, left: 16, display: 'flex', flexDirection: 'column', gap: 9 }}>
        <h3 style={{
          display: '-webkit-box',
          WebkitBoxOrient: 'vertical',
          WebkitLineClamp: 2,
          overflow: 'hidden',
          margin: 0,
          color: '#fff',
          fontFamily: 'Manrope, sans-serif',
          fontSize: 'clamp(16px, 9cqmin, 26px)',
          fontWeight: 800,
          lineHeight: 1.14,
          letterSpacing: '-0.025em',
          textShadow: '0 2px 10px rgba(0,0,0,0.7)',
        }}>{title}</h3>
        <p style={{
          overflow: 'hidden',
          margin: 0,
          color: 'rgba(255,255,255,0.72)',
          fontFamily: 'Manrope, sans-serif',
          fontSize: 'clamp(11.5px, 5.8cqmin, 15px)',
          fontWeight: 500,
          lineHeight: 1.25,
          textOverflow: 'ellipsis',
          whiteSpace: 'nowrap',
        }}>{subtitle}</p>
      </div>

      <button
        type="button"
        aria-label={`Play ${title}`}
        style={{
          position: 'absolute',
          left: '50%',
          top: '56%',
          display: 'grid',
          width: 'clamp(34px, 17cqmin, 46px)',
          height: 'clamp(34px, 17cqmin, 46px)',
          placeItems: 'center',
          padding: 0,
          border: '1.5px solid rgba(255,255,255,0.6)',
          borderRadius: '50%',
          background: 'rgba(255,255,255,0.16)',
          boxShadow: '0 8px 24px rgba(0,0,0,0.5)',
          color: '#fff',
          cursor: 'pointer',
          transform: 'translate(-50%, -50%)',
        }}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: '42%', height: '42%', marginLeft: '8%' }}>
          <path d="M7 4.7v14.6L18.5 12 7 4.7Z" fill="currentColor" />
        </svg>
      </button>

      <div style={{
        position: 'absolute', left: 12, bottom: 12, display: 'inline-flex', alignItems: 'center', gap: 5,
        padding: '5px 10px', borderRadius: 999, background: 'rgba(120,120,128,0.55)', backdropFilter: 'blur(4px)',
        color: '#fff', fontFamily: 'Manrope, sans-serif', fontSize: 11, fontWeight: 600, lineHeight: 1,
      }}>
        <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ width: 16, height: 16 }}>
          <path d="M9 18h6M10 22h4M8.8 14.4A6 6 0 1 1 15.2 14.4c-.8.6-1.2 1.3-1.2 2.1h-4c0-.8-.4-1.5-1.2-2.1Z" />
        </svg>
        {duration}
      </div>

      <div title={category} style={{
        position: 'absolute', right: 12, bottom: 12, maxWidth: 'calc(100% - 92px)', overflow: 'hidden',
        padding: '5px 12px', borderRadius: 999, background: categoryColor, color: '#1a1a1a',
        fontFamily: 'Manrope, sans-serif', fontSize: 10, fontWeight: 600, lineHeight: 1,
        textOverflow: 'ellipsis', whiteSpace: 'nowrap',
      }}>{category}</div>

      {featured && (
        <div style={{
          position: 'absolute', zIndex: 3, top: -14, right: -14, display: 'grid', width: 84, height: 28,
          placeItems: 'center', borderRadius: 999, background: 'rgba(243,223,110,0.95)', color: '#2a2410',
          boxShadow: '0 4px 8px rgba(0,0,0,0.45)', fontFamily: 'Manrope, sans-serif', fontSize: 9,
          fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', transform: 'rotate(4deg)',
        }}>★ Featured</div>
      )}
    </article>
  );
}
