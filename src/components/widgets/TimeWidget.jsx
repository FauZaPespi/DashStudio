import { useState, useEffect } from 'react';
import { PixelIcon } from '../../utils/PixelIcon';

export function TimeWidget() {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const pad = (n) => String(n).padStart(2, '0');
  const timeStr = `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
  const dateStr = now.toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

  return (
    <div className="time-widget">
      <div className="time-widget__header">
        <PixelIcon name="terminal" size={14} />
        <span className="time-widget__title">Clock</span>
      </div>
      <div className="time-widget__time">{timeStr}</div>
      <div className="time-widget__date">{dateStr}</div>
    </div>
  );
}
