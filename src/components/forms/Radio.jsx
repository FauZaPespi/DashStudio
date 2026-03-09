export function Radio({ label, name, value, checked, onChange, disabled = false, id }) {
  const radioId = id || `radio-${name}-${value}`;
  return (
    <label className={`radio${disabled ? ' radio--disabled' : ''}`} htmlFor={radioId}>
      <input
        id={radioId}
        type="radio"
        className="radio__input"
        name={name}
        value={value}
        checked={checked}
        onChange={onChange}
        disabled={disabled}
      />
      <span className="radio__dot">
        <span className="radio__inner" />
      </span>
      {label && <span className="radio__label">{label}</span>}
    </label>
  );
}
