import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from 'recharts';
import { useTheme } from '../../theme/useTheme';

export function TrendChart({
  data,
  title = 'Trend',
  lines = [],
  xKey = 'date',
}) {
  const theme = useTheme();

  const tooltipStyle = {
    backgroundColor: theme.card,
    border: `1px solid ${theme.border}`,
    borderRadius: 0,
    color: theme.text,
    fontFamily: theme['font-mono'],
    fontSize: 12,
  };

  return (
    <div className="card">
      <div className="card__title">{title}</div>
      <div className="chart-container">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 8, right: 16, bottom: 8, left: 16 }}>
            <CartesianGrid stroke={theme.border} strokeDasharray="none" vertical={false} />
            <XAxis
              dataKey={xKey}
              tick={{ fill: theme['text-muted'], fontFamily: theme['font-mono'], fontSize: 11 }}
              axisLine={{ stroke: theme.border }}
              tickLine={false}
            />
            <YAxis
              tick={{ fill: theme['text-muted'], fontFamily: theme['font-mono'], fontSize: 11 }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip contentStyle={tooltipStyle} cursor={{ stroke: theme['text-dim'] }} />
            <Legend
              wrapperStyle={{ fontFamily: theme['font-mono'], fontSize: 12, color: theme['text-muted'] }}
            />
            {lines.map((line) => (
              <Line
                key={line.dataKey}
                type="stepAfter"
                dataKey={line.dataKey}
                stroke={line.stroke}
                strokeWidth={2}
                strokeDasharray={line.strokeDasharray}
                dot={false}
                strokeLinecap="square"
              />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
