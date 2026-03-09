import { Label } from './Label';

export function Input({
  label,
  type = 'text',
  value,
  onChange,
  error,
  disabled = false,
  required = false,
  placeholder = '',
  id,
}) {
  const inputId = id || label?.toLowerCase().replace(/\s+/g, '-');
  return (
    <div className="form-field">
      {label && <Label label={label} htmlFor={inputId} required={required} />}
      <input
        id={inputId}
        type={type}
        className={`input${error ? ' input--error' : ''}`}
        value={value}
        onChange={onChange}
        disabled={disabled}
        required={required}
        placeholder={placeholder}
      />
      {error && <span className="input__error-msg">{error}</span>}
    </div>
  );
}
