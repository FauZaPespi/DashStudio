import { useRef, useState } from 'react';
import { PixelIcon } from '../../utils/PixelIcon';

export function ChatInput({ onSubmit, disabled = false, placeholder = 'Type a message...' }) {
  const [value, setValue] = useState('');
  const textareaRef = useRef(null);

  function autoResize() {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = Math.min(el.scrollHeight, 200) + 'px';
  }

  function handleChange(e) {
    setValue(e.target.value);
    autoResize();
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      submit();
    }
  }

  function submit() {
    const trimmed = value.trim();
    if (!trimmed || disabled) return;
    if (onSubmit) onSubmit(trimmed);
    setValue('');
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
    }
  }

  return (
    <div className={`chat-input${disabled ? ' chat-input--disabled' : ''}`}>
      <textarea
        ref={textareaRef}
        className="chat-input__textarea"
        value={value}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        disabled={disabled}
        rows={1}
      />
      <button
        className="chat-input__submit"
        onClick={submit}
        disabled={disabled || !value.trim()}
        type="button"
        aria-label="Send message"
      >
        <PixelIcon name="check" size={16} />
      </button>
    </div>
  );
}
