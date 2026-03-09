import { PixelIcon } from '../../utils/PixelIcon';

const ICON_MAP = {
  info: 'info',
  warning: 'warning',
  error: 'warning',
  success: 'check',
};

export function Alert({ variant = 'info', title, children, dismissible = false, onDismiss }) {
  const iconName = ICON_MAP[variant] || 'info';

  return (
    <div className={`alert alert--${variant}`} role="alert">
      <span className="alert__icon">
        <PixelIcon name={iconName} size={16} />
      </span>
      <div className="alert__body">
        {title && <div className="alert__title">{title}</div>}
        {children && <div className="alert__message">{children}</div>}
      </div>
      {dismissible && onDismiss && (
        <button className="alert__dismiss" onClick={onDismiss} type="button" aria-label="Dismiss">
          <PixelIcon name="close" size={14} />
        </button>
      )}
    </div>
  );
}
