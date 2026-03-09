function buildCells(segments, columns) {
  const cells = [];
  for (const seg of segments) {
    for (let i = 0; i < seg.value; i++) {
      cells.push(seg.color);
    }
  }
  return cells;
}

export function WaffleChart({
  data,
  title = 'Distribution',
  columns = 10,
  showLegend = true,
}) {
  const cells = buildCells(data, columns);

  return (
    <div className="card">
      <div className="card__title">{title}</div>
      <div className="waffle">
        <div
          className="waffle__grid"
          style={{ gridTemplateColumns: `repeat(${columns}, 1fr)` }}
        >
          {cells.map((color, i) => (
            <div
              key={i}
              className="waffle__cell"
              style={{ backgroundColor: color }}
            />
          ))}
        </div>
        {showLegend && (
          <div className="waffle__legend">
            {data.map((seg) => (
              <div key={seg.label} className="waffle__legend-item">
                <div className="waffle__legend-swatch" style={{ backgroundColor: seg.color }} />
                <span>{seg.label} ({seg.value}%)</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
