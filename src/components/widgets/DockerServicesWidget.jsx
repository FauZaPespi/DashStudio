import { Badge } from '../interaction/Badge';
import { PixelIcon } from '../../utils/PixelIcon';

const STATE_VARIANT = {
  running: 'success',
  stopped: 'danger',
  restarting: 'warning',
  exited: 'neutral',
};

export function DockerServicesWidget({ services = [], onRefresh }) {
  return (
    <div className="docker-services-widget">
      <div className="docker-services-widget__header">
        <PixelIcon name="terminal" size={14} />
        <span className="docker-services-widget__title">Docker Services</span>
        {onRefresh && (
          <button className="docker-services-widget__refresh" onClick={onRefresh}>
            <PixelIcon name="settings" size={12} />
          </button>
        )}
      </div>
      <div className="docker-services-widget__list">
        {services.map((svc, i) => (
          <div key={i} className="docker-services-widget__row">
            <span className="docker-services-widget__name">{svc.name}</span>
            <Badge label={svc.state} variant={STATE_VARIANT[svc.state] || 'neutral'} />
            <span className="docker-services-widget__image">{svc.image}</span>
          </div>
        ))}
        {services.length === 0 && (
          <div className="docker-services-widget__empty">No services</div>
        )}
      </div>
    </div>
  );
}
