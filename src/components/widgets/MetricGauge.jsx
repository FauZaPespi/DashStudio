import { ProgressBar } from '../interaction/ProgressBar';
import { PixelIcon } from '../../utils/PixelIcon';

function formatNumber(n) {
  return n != null ? n.toLocaleString() : '0';
}

export function MetricGauge({ used = 0, total = 0, label = 'Metric', unit = '' }) {
  const percent = total > 0 ? Math.round((used / total) * 100) : 0;

  return (
    <div className="metric-gauge">
      <div className="metric-gauge__header">
        <PixelIcon name="chart" size={14} />
        <span className="metric-gauge__label">{label}</span>
        <span className="metric-gauge__percent">{percent}%</span>
      </div>
      <div className="metric-gauge__usage">
        {formatNumber(used)} / {formatNumber(total)}{unit ? ` ${unit}` : ''}
      </div>
      <ProgressBar value={percent} />
    </div>
  );
}
