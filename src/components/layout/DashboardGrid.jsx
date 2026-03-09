export function DashboardGrid({ children, columns = 2 }) {
  return (
    <div
      className="dashboard-grid"
      style={{ '--dashboard-columns': columns }}
    >
      {children}
    </div>
  );
}

export function DashboardGridFull({ children }) {
  return (
    <div className="dashboard-grid__full">
      {children}
    </div>
  );
}
