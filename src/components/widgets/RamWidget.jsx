import { ProgressBar } from '../interaction/ProgressBar';
import { PixelIcon } from '../../utils/PixelIcon';

function formatBytes(bytes) {
  if (!bytes || bytes <= 0) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB', 'TB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(1))} ${sizes[i]}`;
}

export function RamWidget({ used, total, label = 'Memory' }) {
  const percent = total > 0 ? Math.round((used / total) * 100) : 0;

  return (
    <div className="ram-widget">
      <div className="ram-widget__header">
        <PixelIcon name="chart" size={14} />
        <span className="ram-widget__label">{label}</span>
        <span className="ram-widget__percent">{percent}%</span>
      </div>
      <div className="ram-widget__usage">
        {formatBytes(used)} / {formatBytes(total)}
      </div>
      <ProgressBar value={percent} />
    </div>
  );
}
