export function Checkbox({ label, checked, onChange, disabled = false, id }) {
  const checkId = id || `checkbox-${label?.toLowerCase().replace(/\s+/g, '-')}`;
  return (
    <label className={`checkbox${disabled ? ' checkbox--disabled' : ''}`} htmlFor={checkId}>
      <input
        id={checkId}
        type="checkbox"
        className="checkbox__input"
        checked={checked}
        onChange={onChange}
        disabled={disabled}
      />
      <span className="checkbox__box">
        <svg className="checkbox__check" viewBox="0 0 10 10" xmlns="http://www.w3.org/2000/svg">
          <path d="M1 5h2v2H1zm2 2h2v2H3zm2-2h2v2H5zm2-2h2v2H7z" />
        </svg>
      </span>
      {label && <span className="checkbox__label">{label}</span>}
    </label>
  );
}
