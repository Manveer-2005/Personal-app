import { useEffect } from 'react';
import { createPortal } from 'react-dom';

export default function Modal({ photo, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return createPortal(
    <div
      className="overlay"
      role="dialog"
      aria-modal="true"
      aria-label={photo.title}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="modal-box">
        <img src={photo.src} alt={photo.title} />
        <div className="modal-bar">
          <div>
            <span className="mini-tag">{photo.tag}</span>
            <h3>{photo.title}</h3>
            {photo.caption && <p>{photo.caption}</p>}
          </div>
          <button type="button" onClick={onClose} autoFocus>
            Close (Esc)
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}
