import { Logo } from './Logo';
import { NavSection } from './NavSection';

export function Sidebar({ sections, logo = {}, onNavClick }) {
  return (
    <aside className="sidebar">
      <Logo
        letter={logo.letter}
        text={logo.text}
        href={logo.href}
      />
      {sections.map((section) => (
        <NavSection
          key={section.title}
          title={section.title}
          items={section.items}
          onItemClick={onNavClick}
        />
      ))}
    </aside>
  );
}
