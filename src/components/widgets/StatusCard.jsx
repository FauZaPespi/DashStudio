import { SkeletonBlock } from './SkeletonBlock';

const arrowSvg = (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" style={{ imageRendering: 'pixelated' }}>
    <path d="M6 2h4v2H6zm4 2h2v2h-2zm2 2h2v4h-2zm0 4h-2v2h2zm-2 2H6v2h6v-2H8zm-4 0v-2H4v2h2zM4 8H2V6h2v2z" />
  </svg>
);

export function StatusCard({ title, accent = 'var(--accent)', children }) {
  return (
    <div className="card" style={{ borderTop: `3px solid ${accent}` }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
        <div className="card__title" style={{ marginBottom: 0 }}>{title}</div>
        <span style={{ color: 'var(--text-dim)' }}>{arrowSvg}</span>
      </div>
      {children ?? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <SkeletonBlock width="80%" height={12} />
          <SkeletonBlock width="60%" height={12} />
          <SkeletonBlock width="90%" height={12} />
        </div>
      )}
    </div>
  );
}
