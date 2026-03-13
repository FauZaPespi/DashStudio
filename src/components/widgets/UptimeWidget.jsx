import { PixelIcon } from '../../utils/PixelIcon';

function formatSeconds(seconds) {
  const d = Math.floor(seconds / 86400);
  const h = Math.floor((seconds % 86400) / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  return `${d}d ${h}h ${m}m`;
}

export function UptimeWidget({ seconds, uptime }) {
  const display = uptime ?? (seconds != null ? formatSeconds(seconds) : '—');

  return (
    <div className="uptime-widget">
      <div className="uptime-widget__header">
        <PixelIcon name="check" size={14} />
        <span className="uptime-widget__title">Uptime</span>
      </div>
      <div className="uptime-widget__value">{display}</div>
    </div>
  );
}
