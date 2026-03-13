import { useState } from 'react';
import { Badge } from '../interaction/Badge';
import { PixelIcon } from '../../utils/PixelIcon';
import { BarChart, Bar, Cell, ResponsiveContainer } from 'recharts';

const STATUS_VARIANT = {
  up: 'success',
  down: 'danger',
  unknown: 'neutral',
};

export function MonitorWidget({ monitors = [], onAdd, onDelete, onToggle }) {
  const [inputUrl, setInputUrl] = useState('');

  function handleAdd() {
    const trimmed = inputUrl.trim();
    if (!trimmed) return;
    if (onAdd) onAdd(trimmed);
    setInputUrl('');
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter') handleAdd();
  }

  return (
    <div className="monitor-widget">
      <div className="monitor-widget__header">
        <PixelIcon name="eye" size={14} />
        <span className="monitor-widget__title">Monitors</span>
      </div>

      <div className="monitor-widget__add-form">
        <input
          className="monitor-widget__input"
          type="text"
          placeholder="https://example.com"
          value={inputUrl}
          onChange={(e) => setInputUrl(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <button className="monitor-widget__add-btn" onClick={handleAdd}>
          Add
        </button>
      </div>

      <div className="monitor-widget__list">
        {monitors.map((monitor) => {
          const histData = monitor.history
            ? monitor.history.map((up, i) => ({ i, value: 1 }))
            : null;

          return (
            <div key={monitor.id} className="monitor-widget__row">
              <div className="monitor-widget__row-main">
                <span className="monitor-widget__url">{monitor.url}</span>
                <Badge label={monitor.status} variant={STATUS_VARIANT[monitor.status] || 'neutral'} />
                {monitor.latency != null && (
                  <span className="monitor-widget__latency">{monitor.latency}ms</span>
                )}
                <div className="monitor-widget__actions">
                  <button
                    className="monitor-widget__btn"
                    onClick={() => onToggle && onToggle(monitor.id)}
                    title="Toggle"
                  >
                    <PixelIcon name="checkbox" size={12} />
                  </button>
                  <button
                    className="monitor-widget__btn monitor-widget__btn--danger"
                    onClick={() => onDelete && onDelete(monitor.id)}
                    title="Delete"
                  >
                    <PixelIcon name="close" size={12} />
                  </button>
                </div>
              </div>
              {histData && (
                <div className="monitor-widget__sparkline">
                  <ResponsiveContainer width="100%" height={30}>
                    <BarChart data={histData} barSize={4} barGap={1}>
                      <Bar dataKey="value" isAnimationActive={false}>
                        {histData.map((d, idx) => (
                          <Cell key={idx} fill={monitor.history[idx] ? '#69F0AE' : '#FF5252'} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              )}
            </div>
          );
        })}
        {monitors.length === 0 && (
          <div className="monitor-widget__empty">No monitors configured</div>
        )}
      </div>
    </div>
  );
}
