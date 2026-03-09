const WEEKDAYS = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];

const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

function getCalendarShape(year, month) {
  const totalDays = new Date(year, month, 0).getDate();
  const startOffset = (new Date(year, month - 1, 1).getDay() + 6) % 7;
  return { totalDays, startOffset };
}

export function CalendarWidget({
  year: yearProp,
  month: monthProp,
  today,
  highlightedDays = [],
  onDayClick,
  title = 'Calendar',
}) {
  const now = new Date();
  const year = yearProp ?? now.getFullYear();
  const month = monthProp ?? (now.getMonth() + 1);

  const { totalDays, startOffset } = getCalendarShape(year, month);
  const blanks = Array.from({ length: startOffset });
  const days = Array.from({ length: totalDays }, (_, i) => i + 1);

  const monthLabel = `${MONTH_NAMES[month - 1]} ${year}`;

  return (
    <div className="card">
      <div className="card__title">{title}</div>
      <div className="calendar">
        <div className="calendar__header">
          <span className="calendar__month">{monthLabel}</span>
          <div className="calendar__nav">
            <button className="calendar__nav-btn">&lt;</button>
            <button className="calendar__nav-btn">&gt;</button>
          </div>
        </div>
        <div className="calendar__weekdays">
          {WEEKDAYS.map((d) => (
            <div key={d} className="calendar__weekday">{d}</div>
          ))}
        </div>
        <div className="calendar__days">
          {blanks.map((_, i) => (
            <div key={`blank-${i}`} className="calendar__day calendar__day--empty" />
          ))}
          {days.map((day) => {
            let cls = 'calendar__day';
            if (day === today) cls += ' calendar__day--today';
            else if (highlightedDays.includes(day)) cls += ' calendar__day--highlight';
            if (onDayClick) cls += ' calendar__day--clickable';

            return (
              <div
                key={day}
                className={cls}
                onClick={onDayClick ? () => onDayClick(day) : undefined}
              >
                {day}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
