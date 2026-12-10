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
    <div className="page-enter">
      <div className="section-head">
        <div>
          <span className="eyebrow">Visual Snapshot</span>
          <h1>Gallery</h1>
        </div>
        <div className="filters" role="group" aria-label="Filter photos">
          {['All', 'School', 'Hobby'].map((tag) => (
            <button
              type="button"
              key={tag}
              aria-pressed={filter === tag}
              onClick={() => startTransition(() => setFilter(tag))}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gallery-grid" aria-busy={isPending}>
        {shown.map((p) => (
          <button type="button" className="photo-card" key={p.id} onClick={() => setSelected(p)}>
            <div className="photo-thumb">
              <img src={p.src} alt={p.title} />
              <span className="photo-badge">{p.tag}</span>
            </div>
            <div className="photo-meta">
              <strong>{p.title}</strong>
              {p.caption && <span>{p.caption}</span>}
            </div>
          </button>
        ))}
      </div>

      {selected && <Modal photo={selected} onClose={close} />}
    </div>
  );
}
