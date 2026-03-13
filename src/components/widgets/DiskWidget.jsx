import { ProgressBar } from '../interaction/ProgressBar';
import { PixelIcon } from '../../utils/PixelIcon';

function formatBytes(bytes) {
  if (!bytes || bytes <= 0) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB', 'TB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(1))} ${sizes[i]}`;
}

export function DiskWidget({ used, total, label = 'Disk' }) {
  const percent = total > 0 ? Math.round((used / total) * 100) : 0;

  return (
    <div className="disk-widget">
      <div className="disk-widget__header">
        <PixelIcon name="file" size={14} />
        <span className="disk-widget__label">{label}</span>
        <span className="disk-widget__percent">{percent}%</span>
      </div>
      <div className="disk-widget__usage">
        {formatBytes(used)} / {formatBytes(total)}
      </div>
      <ProgressBar value={percent} />
    </div>
  );
}
