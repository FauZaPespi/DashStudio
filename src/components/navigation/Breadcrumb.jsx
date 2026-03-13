export function Breadcrumb({ items = [] }) {
  return (
    <nav className="breadcrumb" aria-label="Breadcrumb">
      <ol className="breadcrumb__list">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={index} className="breadcrumb__item">
              {!isLast && item.onClick ? (
                <button
                  type="button"
                  className="breadcrumb__link"
                  onClick={item.onClick}
                >
                  {item.label}
                </button>
              ) : (
                <span className={isLast ? 'breadcrumb__current' : 'breadcrumb__link breadcrumb__link--no-action'}>
                  {item.label}
                </span>
              )}
              {!isLast && (
                <span className="breadcrumb__separator" aria-hidden="true">›</span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
