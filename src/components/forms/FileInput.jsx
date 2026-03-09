import { useRef, useState } from 'react';
import { Label } from './Label';
import { PixelIcon } from '../../utils/PixelIcon';

export function FileInput({
  label,
  accept,
  multiple = false,
  onChange,
  disabled = false,
  error,
  id,
}) {
  const inputId = id || `file-${label?.toLowerCase().replace(/\s+/g, '-')}`;
  const inputRef = useRef(null);
  const [fileNames, setFileNames] = useState([]);

  function handleChange(e) {
    const files = Array.from(e.target.files);
    setFileNames(files.map((f) => f.name));
    if (onChange) onChange(e);
  }

  return (
    <div className="form-field file-input">
      {label && <Label label={label} htmlFor={inputId} />}
      <input
        ref={inputRef}
        id={inputId}
        type="file"
        className="file-input__native"
        accept={accept}
        multiple={multiple}
        disabled={disabled}
        onChange={handleChange}
      />
      <button
        type="button"
        className={`file-input__trigger${error ? ' file-input__trigger--error' : ''}${disabled ? ' file-input__trigger--disabled' : ''}`}
        onClick={() => !disabled && inputRef.current?.click()}
        disabled={disabled}
      >
        <PixelIcon name="file" size={14} />
        {fileNames.length > 0 ? fileNames.join(', ') : 'Choose file…'}
      </button>
      {error && <span className="input__error-msg">{error}</span>}
      {fileNames.length > 0 && (
        <span className="file-input__names">{fileNames.length} file(s) selected</span>
      )}
    </div>
  );
}
