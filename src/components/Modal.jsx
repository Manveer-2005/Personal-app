import { useEffect } from 'react';
import { createPortal } from 'react-dom';
export default function Modal({ photo, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);
  return createPortal(
    <div className="overlay" role="dialog" aria-modal="true" aria-label={photo.title}>
      <img src={photo.src} alt={photo.title} />
      <button type="button" onClick={onClose} autoFocus>Close</button>
    </div>,
    document.body
  );
}
