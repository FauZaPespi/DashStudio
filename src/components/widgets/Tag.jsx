export function Tag({ label, color, onRemove, className = '' }) {
  return (
    <span className={`tag tag--${color} ${className}`}>
      {label}
      <button className="tag__close" onClick={onRemove}>x</button>
    </span>
  );
}
