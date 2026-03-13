import { useRef, useState } from 'react';
import { PixelIcon } from '../../utils/PixelIcon';

export function UploadZone({
  onUpload,
  accept,
  multiple = true,
  disabled = false,
  children,
}) {
  const inputRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);

  function handleFiles(fileList) {
    const files = Array.from(fileList);
    if (files.length > 0 && onUpload) {
      onUpload(files);
    }
  }

  function handleClick() {
    if (!disabled) {
      inputRef.current?.click();
    }
  }

  function handleChange(e) {
    handleFiles(e.target.files);
    e.target.value = '';
  }

  function handleDragOver(e) {
    e.preventDefault();
    if (!disabled) {
      setIsDragging(true);
    }
  }

  function handleDragEnter(e) {
    e.preventDefault();
    if (!disabled) {
      setIsDragging(true);
    }
  }

  function handleDragLeave(e) {
    if (!e.currentTarget.contains(e.relatedTarget)) {
      setIsDragging(false);
    }
  }

  function handleDrop(e) {
    e.preventDefault();
    setIsDragging(false);
    if (!disabled) {
      handleFiles(e.dataTransfer.files);
    }
  }

  const zoneClass = [
    'upload-zone',
    isDragging ? 'upload-zone--dragging' : '',
    disabled ? 'upload-zone--disabled' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div
      className={zoneClass}
      onClick={handleClick}
      onDragOver={handleDragOver}
      onDragEnter={handleDragEnter}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      role="button"
      tabIndex={disabled ? -1 : 0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') handleClick();
      }}
      aria-disabled={disabled}
    >
      <input
        ref={inputRef}
        type="file"
        className="upload-zone__input"
        accept={accept}
        multiple={multiple}
        disabled={disabled}
        onChange={handleChange}
        tabIndex={-1}
        aria-hidden="true"
      />
      {children ? (
        children
      ) : (
        <div className="upload-zone__prompt">
          <span className="upload-zone__icon">
            <PixelIcon name="file" size={24} />
          </span>
          <span className="upload-zone__text">
            Drop files here or click to browse
          </span>
          {accept && (
            <span className="upload-zone__hint">{accept}</span>
          )}
        </div>
      )}
    </div>
  );
}
