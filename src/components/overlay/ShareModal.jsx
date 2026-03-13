import { useState } from 'react';
import { Modal } from './Modal';
import { PixelIcon } from '../../utils/PixelIcon';

export function ShareModal({ isOpen, onClose, onCreateLink, onDeleteLink, links = [] }) {
  const [allowDownload, setAllowDownload] = useState(false);

  function handleGenerate() {
    if (onCreateLink) {
      onCreateLink({ allowDownload });
    }
  }

  function handleCopy(url) {
    if (navigator.clipboard && url) {
      navigator.clipboard.writeText(url);
    }
  }

  function formatExpiry(expiresAt) {
    if (!expiresAt) return 'Never';
    const d = new Date(expiresAt);
    if (isNaN(d.getTime())) return expiresAt;
    return d.toLocaleDateString();
  }

  function truncateUrl(url) {
    if (!url) return '';
    if (url.length <= 48) return url;
    return url.slice(0, 45) + '...';
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Share"
      className="share-modal"
    >
      <div className="share-modal__create">
        <div className="share-modal__create-title">Create Link</div>
        <div className="share-modal__create-row">
          <label className="share-modal__checkbox-label">
            <input
              className="share-modal__checkbox"
              type="checkbox"
              checked={allowDownload}
              onChange={(e) => setAllowDownload(e.target.checked)}
            />
            <span className="share-modal__checkbox-text">Allow Download</span>
          </label>
          <button
            className="btn btn--primary btn--sm share-modal__generate-btn"
            type="button"
            onClick={handleGenerate}
          >
            Generate
          </button>
        </div>
      </div>

      {links.length > 0 && (
        <div className="share-modal__links">
          <div className="share-modal__links-title">Active Links</div>
          <ul className="share-modal__link-list">
            {links.map((link) => (
              <li key={link.id} className="share-modal__link-row">
                <div className="share-modal__link-url-wrap">
                  <span className="share-modal__link-url" title={link.url}>
                    {truncateUrl(link.url)}
                  </span>
                  <button
                    className="share-modal__copy-btn"
                    type="button"
                    aria-label="Copy link"
                    onClick={() => handleCopy(link.url)}
                  >
                    <PixelIcon name="clipboard" size={14} />
                  </button>
                </div>
                <div className="share-modal__link-meta">
                  <span className="share-modal__link-expiry">
                    Expires: {formatExpiry(link.expiresAt)}
                  </span>
                  <span className="share-modal__link-download">
                    <PixelIcon name={link.allowDownload ? 'check' : 'close'} size={12} />
                    {link.allowDownload ? 'Download allowed' : 'No download'}
                  </span>
                </div>
                <button
                  className="share-modal__delete-btn"
                  type="button"
                  aria-label="Delete link"
                  onClick={() => onDeleteLink && onDeleteLink(link.id)}
                >
                  <PixelIcon name="close" size={14} />
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      {links.length === 0 && (
        <div className="share-modal__empty">
          <PixelIcon name="info" size={16} />
          <span className="share-modal__empty-text">No active links</span>
        </div>
      )}
    </Modal>
  );
}
