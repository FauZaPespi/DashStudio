import { useRef, useState } from 'react';
import { Button } from '../forms/Button';

const OTP_LENGTH = 6;

export function OtpForm({ onSubmit, onResend, loading = false, error }) {
  const [digits, setDigits] = useState(Array(OTP_LENGTH).fill(''));
  const inputRefs = useRef([]);

  function handleChange(index, e) {
    const val = e.target.value.replace(/\D/g, '');
    if (!val) return;
    const char = val[val.length - 1];
    const next = [...digits];
    next[index] = char;
    setDigits(next);
    if (index < OTP_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  }

  function handleKeyDown(index, e) {
    if (e.key === 'Backspace') {
      if (digits[index]) {
        const next = [...digits];
        next[index] = '';
        setDigits(next);
      } else if (index > 0) {
        const next = [...digits];
        next[index - 1] = '';
        setDigits(next);
        inputRefs.current[index - 1]?.focus();
      }
    }
  }

  function handlePaste(e) {
    e.preventDefault();
    const text = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, OTP_LENGTH);
    if (!text) return;
    const next = [...digits];
    for (let i = 0; i < text.length; i++) {
      next[i] = text[i];
    }
    setDigits(next);
    const focusIdx = Math.min(text.length, OTP_LENGTH - 1);
    inputRefs.current[focusIdx]?.focus();
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (onSubmit) onSubmit(digits.join(''));
  }

  return (
    <form className="otp-form" onSubmit={handleSubmit}>
      <div className="otp-form__inputs">
        {digits.map((digit, i) => (
          <input
            key={i}
            ref={(el) => (inputRefs.current[i] = el)}
            className={`otp-form__digit${error ? ' otp-form__digit--error' : ''}`}
            type="text"
            inputMode="numeric"
            maxLength={1}
            value={digit}
            onChange={(e) => handleChange(i, e)}
            onKeyDown={(e) => handleKeyDown(i, e)}
            onPaste={handlePaste}
            disabled={loading}
            autoComplete="off"
          />
        ))}
      </div>

      {error && (
        <div className="otp-form__error">
          <span className="otp-form__error-text">{error}</span>
        </div>
      )}

      <div className="otp-form__actions">
        <Button type="submit" variant="primary" size="md" disabled={loading}>
          {loading ? 'Verifying...' : 'Verify'}
        </Button>
        {onResend && (
          <button
            type="button"
            className="otp-form__resend"
            onClick={onResend}
            disabled={loading}
          >
            Resend code
          </button>
        )}
      </div>
    </form>
  );
}
