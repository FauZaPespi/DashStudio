import { useEffect } from 'react';
import { PixelIcon } from '../../utils/PixelIcon';

export function Modal({ isOpen, onClose = () => {}, title, children, footer, className }) {
  if (!isOpen) return null;

  function handleBackdropClick(e) {
    if (e.target === e.currentTarget) {
      onClose();
    }
  }

  useEffect(() => {
    if (!isOpen) return;
    function handleKeyDown(e) {
      if (e.key === 'Escape') onClose();
    }
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <div className="modal-backdrop" onClick={handleBackdropClick}>
      <div className={`modal${className ? ` ${className}` : ''}`} role="dialog" aria-modal="true" aria-label={title}>
        <div className="modal__header">
          <div className="modal__title">{title}</div>
          <button className="modal__close" onClick={onClose} type="button" aria-label="Close">
            <PixelIcon name="close" size={16} />
          </button>
        </div>
        <div className="modal__body">{children}</div>
        {footer && <div className="modal__footer">{footer}</div>}
      </div>
    </div>
  );
}

export function ConfirmationModal({
  isOpen,
  onClose,
  title,
  message,
  onConfirm,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  variant = 'default',
}) {
  async function handleConfirm() {
    try { await Promise.resolve(onConfirm()); } finally { onClose(); }
  }

  const footer = (
    <>
      <button className="btn btn--ghost btn--md" type="button" onClick={onClose}>
        {cancelLabel}
      </button>
      <button
        className={`btn btn--${variant === 'danger' ? 'danger' : 'primary'} btn--md`}
        type="button"
        onClick={handleConfirm}
      >
        {confirmLabel}
      </button>
    </>
  );

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={title}
      footer={footer}
      className={variant === 'danger' ? 'modal--danger' : undefined}
    >
      <p className={`confirmation-modal__message${variant === 'danger' ? ' confirmation-modal__message--danger' : ''}`}>
        {message}
      </p>
    </Modal>
  );
}
