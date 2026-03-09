import { useTheme } from '../../theme/useTheme';

export function ProgressBar({ value = 0, label, showValue = false, accent }) {
  const theme = useTheme();
  const clamped = Math.min(100, Math.max(0, value));
  const fillColor = accent || theme.accent;

  return (
    <div className="progress-bar">
      {(label || showValue) && (
        <div className="progress-bar__header">
          {label && <span className="progress-bar__label">{label}</span>}
          {showValue && <span className="progress-bar__value">{clamped}%</span>}
        </div>
      )}
      <div className="progress-bar__track">
        <div
          className="progress-bar__fill"
          style={{ width: `${clamped}%`, background: fillColor }}
        />
      </div>
    </div>
  );
}
