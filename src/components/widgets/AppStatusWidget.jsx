import { Badge } from '../interaction/Badge';
import { PixelIcon } from '../../utils/PixelIcon';

const STATUS_VARIANT = {
  up: 'success',
  down: 'danger',
  degraded: 'warning',
};

export function AppStatusWidget({ apps = [] }) {
  return (
    <div className="app-status-widget">
      <div className="app-status-widget__header">
        <PixelIcon name="chart" size={14} />
        <span className="app-status-widget__title">App Status</span>
      </div>
      <div className="app-status-widget__list">
        {apps.map((app, i) => (
          <div key={i} className="app-status-widget__row">
            <span className="app-status-widget__name">{app.name}</span>
            <Badge label={app.status} variant={STATUS_VARIANT[app.status] || 'neutral'} />
            {app.latency != null && (
              <span className="app-status-widget__latency">{app.latency}ms</span>
            )}
          </div>
        ))}
        {apps.length === 0 && (
          <div className="app-status-widget__empty">No apps</div>
        )}
      </div>
    </div>
  );
}
