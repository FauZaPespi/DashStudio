import { createContext, useContext, useState, useCallback, useRef, useEffect } from 'react';
import { PixelIcon } from '../../utils/PixelIcon';

const ICON_MAP = {
  info: 'info',
  success: 'check',
  warning: 'warning',
  error: 'warning',
};

const MAX_TOASTS = 5;
const DISMISS_DELAY = 4000;

const ToastContext = createContext(null);

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const timerRef = useRef({});

  useEffect(() => {
    return () => { Object.values(timerRef.current).forEach(clearTimeout); };
  }, []);

  const dismiss = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
    if (timerRef.current[id]) {
      clearTimeout(timerRef.current[id]);
      delete timerRef.current[id];
    }
  }, []);

  const push = useCallback(({ type = 'info', title, message }) => {
    const id = Date.now() + Math.random();
    setToasts((prev) => {
      const next = [...prev, { id, type, title, message }];
      return next.slice(-MAX_TOASTS);
    });
    timerRef.current[id] = setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
      delete timerRef.current[id];
    }, DISMISS_DELAY);
  }, []);

  return (
    <ToastContext.Provider value={{ push, dismiss }}>
      {children}
      <div className="toast-container" aria-live="polite" aria-atomic="false">
        {toasts.map((toast) => (
          <div key={toast.id} className={`toast toast--${toast.type}`} role="status">
            <div className="toast__header">
              <span className="toast__icon">
                <PixelIcon name={ICON_MAP[toast.type] || 'info'} size={14} />
              </span>
              {toast.title && <div className="toast__title">{toast.title}</div>}
              <button
                className="toast__close"
                type="button"
                aria-label="Dismiss"
                onClick={() => dismiss(toast.id)}
              >
                <PixelIcon name="close" size={12} />
              </button>
            </div>
            {toast.message && <div className="toast__message">{toast.message}</div>}
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return ctx;
}
