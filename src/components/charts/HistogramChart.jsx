import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts';
import { useTheme } from '../../theme/useTheme';

export function HistogramChart({
  data,
  title = 'Distribution',
  xKey = 'range',
  dataKey = 'count',
  barColor,
  barSize = 20,
}) {
  const theme = useTheme();
  const resolvedBarColor = barColor || theme.accent;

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
          <BarChart data={data} margin={{ top: 8, right: 16, bottom: 8, left: 16 }}>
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
            <Tooltip
              contentStyle={tooltipStyle}
              cursor={{ fill: `${theme.border}40` }}
            />
            <Bar
              dataKey={dataKey}
              fill={resolvedBarColor}
              barSize={barSize}
              radius={0}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
