import { Modal } from './Modal';
import { PixelIcon } from '../../utils/PixelIcon';

function formatBytes(bytes) {
  if (!bytes || bytes <= 0) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB', 'TB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(1))} ${sizes[i]}`;
}

export function FilePreviewModal({ file, isOpen, onClose }) {
  if (!file) return null;

  function renderPreview() {
    if (!file.url) {
      return (
        <div className="file-preview-modal__no-preview">
          <PixelIcon name="file" size={32} />
          <span className="file-preview-modal__no-preview-text">Preview not available</span>
        </div>
      );
    }

    if (file.type && file.type.startsWith('image/')) {
      return (
        <div className="file-preview-modal__image-wrap">
          <img
            className="file-preview-modal__image"
            src={file.url}
            alt={file.name}
          />
        </div>
      );
    }

    if (
      file.type === 'application/pdf' ||
      (file.type && file.type.startsWith('text/'))
    ) {
      return (
        <iframe
          className="file-preview-modal__iframe"
          src={file.url}
          title={file.name}
        />
      );
    }

    return (
      <div className="file-preview-modal__no-preview">
        <PixelIcon name="file" size={32} />
        <span className="file-preview-modal__no-preview-text">Preview not available</span>
      </div>
    );
  }

  const footer = file.url ? (
    <a
      className="btn btn--primary btn--md file-preview-modal__download"
      href={file.url}
      download={file.name || 'download'}
    >
      Download
    </a>
  ) : null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="File Preview"
      footer={footer}
      className="file-preview-modal"
    >
      <div className="file-preview-modal__meta">
        <div className="file-preview-modal__meta-row">
          <span className="file-preview-modal__meta-label">Filename</span>
          <span className="file-preview-modal__filename">{file.name}</span>
        </div>
        <div className="file-preview-modal__meta-row">
          <span className="file-preview-modal__meta-label">Type</span>
          <span className="file-preview-modal__filetype">{file.type || 'Unknown'}</span>
        </div>
        <div className="file-preview-modal__meta-row">
          <span className="file-preview-modal__meta-label">Size</span>
          <span className="file-preview-modal__filesize">{formatBytes(file.size)}</span>
        </div>
      </div>
      <div className="file-preview-modal__preview">
        {renderPreview()}
      </div>
    </Modal>
  );
}
