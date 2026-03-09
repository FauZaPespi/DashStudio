import { PixelIcon } from '../../utils/PixelIcon';

export function NavItem({ icon, label, active = false, onClick, href }) {
  const className = `nav-item${active ? ' nav-item--active' : ''}`;
  const content = (
    <>
      <span className="nav-item__icon">
        <PixelIcon name={icon} size={24} />
      </span>
      <span className="nav-item__label">{label}</span>
    </>
  );

  if (href) {
    return (
      <a href={href} className={className} onClick={onClick}>
        {content}
      </a>
    );
  }

  return (
    <div className={className} onClick={onClick} role="button" tabIndex={0}>
      {content}
    </div>
  );
}
