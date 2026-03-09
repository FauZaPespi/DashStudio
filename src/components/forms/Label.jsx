export function Label({ label, htmlFor, required }) {
  return (
    <label className="label" htmlFor={htmlFor}>
      {label}
      {required && <span className="label__required">*</span>}
    </label>
  );
}
