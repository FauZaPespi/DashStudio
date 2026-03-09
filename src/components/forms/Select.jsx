import { Label } from './Label';

export function Select({
  label,
  options = [],
  value,
  onChange,
  error,
  disabled = false,
  required = false,
  id,
}) {
  const selectId = id || label?.toLowerCase().replace(/\s+/g, '-');
  return (
    <div className="form-field">
      {label && <Label label={label} htmlFor={selectId} required={required} />}
      <div className="select__wrapper">
        <select
          id={selectId}
          className={`select${error ? ' select--error' : ''}`}
          value={value}
          onChange={onChange}
          disabled={disabled}
          required={required}
        >
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        <span className="select__arrow">▾</span>
      </div>
      {error && <span className="input__error-msg">{error}</span>}
    </div>
  );
}
