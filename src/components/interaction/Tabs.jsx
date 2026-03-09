import { useTheme } from '../../theme/useTheme';

export function Tabs({ tabs = [], activeTab, onTabChange, children }) {
  const theme = useTheme();

  return (
    <div className="tabs">
      <div className="tabs__nav">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            className={`tabs__tab${activeTab === tab.id ? ' tabs__tab--active' : ''}`}
            style={activeTab === tab.id ? { borderBottomColor: theme.accent } : {}}
            onClick={() => onTabChange(tab.id)}
            type="button"
          >
            {tab.label}
          </button>
        ))}
      </div>
      {children}
    </div>
  );
}

export function TabPanel({ id, activeTab, children }) {
  if (id !== activeTab) return null;
  return <div className="tabs__panel">{children}</div>;
}
