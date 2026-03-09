import { useTheme } from '../../theme/useTheme';

export function Toggle({ checked, onChange, label, disabled = false, id }) {
  const theme = useTheme();
  const toggleId = id || `toggle-${label?.toLowerCase().replace(/\s+/g, '-')}`;

  return (
    <label className={`toggle${disabled ? ' toggle--disabled' : ''}`} htmlFor={toggleId}>
      <input
        id={toggleId}
        type="checkbox"
        className="toggle__input"
        checked={checked}
        onChange={onChange}
        disabled={disabled}
      />
      <span className="toggle__track" style={{ '--toggle-on': theme.accent }}>
        <span className="toggle__thumb" />
      </span>
      {label && <span className="toggle__label">{label}</span>}
    </label>
  );
}
