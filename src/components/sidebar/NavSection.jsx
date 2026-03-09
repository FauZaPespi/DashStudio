import { NavItem } from './NavItem';

export function NavSection({ title, items, onItemClick }) {
  return (
    <div className="nav-section">
      <div className="nav-section__title">{title}</div>
      {items.map((item) => (
        <NavItem
          key={item.label}
          icon={item.icon}
          label={item.label}
          active={item.active}
          href={item.href}
          onClick={onItemClick ? () => onItemClick(item) : undefined}
        />
      ))}
    </div>
  );
}
