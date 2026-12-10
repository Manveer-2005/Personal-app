import { useCallback, useMemo, useState, useTransition } from 'react';
import Modal from '../components/Modal.jsx';
import { photos } from '../data.js';

export default function Gallery() {
  const [filter, setFilter] = useState('All');
  const [selected, setSelected] = useState(null);
  const [isPending, startTransition] = useTransition();
  const shown = useMemo(() => photos.filter((p) => filter === 'All' || p.tag === filter), [filter]);
  const close = useCallback(() => setSelected(null), []);

  return (
    <>
      <h1>Gallery</h1>
      <div className="filters">
        {['All', 'School', 'Hobby'].map((tag) => (
          <button type="button" key={tag} aria-pressed={filter === tag}
            onClick={() => startTransition(() => setFilter(tag))}>{tag}</button>
        ))}
      </div>
      <div className="grid" aria-busy={isPending}>
        {shown.map((p) => (
          <button type="button" className="photo" key={p.id} onClick={() => setSelected(p)}>
            <img src={p.src} alt={p.title} />
          </button>
        ))}
      </div>
      {selected && <Modal photo={selected} onClose={close} />}
    </>
  );
}
