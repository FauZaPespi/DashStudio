import { PixelIcon } from '../../utils/PixelIcon';

export function SearchBox({ value, onChange, onClear, placeholder = 'Search…' }) {
  return (
    <div className="search-box">
      <span className="search-box__icon">
        <PixelIcon name="search" size={14} />
      </span>
      <input
        type="text"
        className="search-box__input"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
      />
      {value && onClear && (
        <button className="search-box__clear" onClick={onClear} type="button" aria-label="Clear search">
          <PixelIcon name="close" size={14} />
        </button>
      )}
    </div>
  );
}
