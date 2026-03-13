import { PixelIcon } from '../../utils/PixelIcon';

const STATUS_CONFIG = {
  waiting: {
    modifier: 'waiting',
    icon: null,
    message: 'Waiting for confirmation...',
  },
  confirmed: {
    modifier: 'confirmed',
    icon: 'check',
    message: 'Confirmed!',
  },
  error: {
    modifier: 'error',
    icon: 'warning',
    message: 'Invalid code',
  },
};

export function ConfirmCode({ code, status = 'waiting' }) {
  const config = STATUS_CONFIG[status] || STATUS_CONFIG.waiting;

  return (
    <div className={`confirm-code confirm-code--${config.modifier}`}>
      <div className="confirm-code__display">{code}</div>
      <div className="confirm-code__status">
        {config.icon && (
          <span className="confirm-code__icon">
            <PixelIcon name={config.icon} size={14} />
          </span>
        )}
        <span className="confirm-code__message">{config.message}</span>
      </div>
    </div>
  );
}
