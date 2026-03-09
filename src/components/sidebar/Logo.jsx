export function Logo({ letter = 'M', text = 'AI Studio', href }) {
  const content = (
    <>
      <div className="logo__icon">
        <span className="logo__letter">{letter}</span>
      </div>
      <span className="logo__text">{text}</span>
    </>
  );

  if (href) {
    return (
      <a href={href} className="logo">
        {content}
      </a>
    );
  }

  return <div className="logo">{content}</div>;
}
