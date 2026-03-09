export function Badge({ label, variant = 'neutral', dot = false }) {
  return (
    <span className={`badge badge--${variant}`}>
      {dot && <span className="badge__dot" />}
      {label}
    </span>
  );
}
