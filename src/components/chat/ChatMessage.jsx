import { PixelIcon } from '../../utils/PixelIcon';

function parseInline(text) {
  if (!text) return [text || ''];
  const parts = [];
  const regex = /(\*\*[^*]+\*\*|`[^`]+`|\*[^*]+\*)/g;
  let lastIndex = 0;
  let match;
  let key = 0;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }

    const raw = match[0];
    if (raw.startsWith('**')) {
      parts.push(<strong key={key++}>{raw.slice(2, -2)}</strong>);
    } else if (raw.startsWith('`')) {
      parts.push(<code key={key++} className="chat-message__inline-code">{raw.slice(1, -1)}</code>);
    } else if (raw.startsWith('*')) {
      parts.push(<em key={key++}>{raw.slice(1, -1)}</em>);
    }

    lastIndex = match.index + raw.length;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }

  return parts;
}

export function ChatMessage({ role, content, avatar }) {
  const isUser = role === 'user';
  const fallbackLetter = (role || 'u')[0].toUpperCase();

  return (
    <div className={`chat-message chat-message--${role}`}>
      {!isUser && (
        <div className="chat-message__avatar">
          {avatar
            ? <img src={avatar} alt={role} className="chat-message__avatar-img" />
            : <span className="chat-message__avatar-fallback">{fallbackLetter}</span>
          }
        </div>
      )}
      <div className="chat-message__bubble">
        <p className="chat-message__content">{parseInline(content)}</p>
      </div>
      {isUser && (
        <div className="chat-message__avatar">
          {avatar
            ? <img src={avatar} alt={role} className="chat-message__avatar-img" />
            : <span className="chat-message__avatar-fallback">{fallbackLetter}</span>
          }
        </div>
      )}
    </div>
  );
}
