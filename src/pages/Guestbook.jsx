import { forwardRef, useRef, useState } from 'react';

const Input = forwardRef(function Input({ label, ...props }, ref) {
  return (
    <label className="field-label">
      <span>{label}</span>
      <input ref={ref} {...props} />
    </label>
  );
});

const empty = { name: '', message: '', source: 'Classmate', rating: 'Great', updates: false };

export default function Guestbook() {
  const [form, setForm] = useState(empty);
  const [entries, setEntries] = useState([
    {
      id: 1,
      name: 'APC Classmate',
      source: 'Classmate',
      rating: 'Great',
      message: 'Clean APC navy & gold aesthetic—nice Reflex Challenge score!',
    },
  ]);
  const [banner, setBanner] = useState('');
  const nameRef = useRef(null);

  const change = ({ target: { name, value, type, checked } }) =>
    setForm({ ...form, [name]: type === 'checkbox' ? checked : value });

  const submit = (e) => {
    e.preventDefault();
    const { name, rating, source, message } = form;
    setEntries([{ id: Date.now(), name, source, rating, message }, ...entries]);
    setBanner(`Thank you, ${name}! Your "${rating}" feedback is previewed below (session only — nothing is saved).`);
    setForm(empty);
    nameRef.current.focus();
  };

  return (
    <div className="page-enter">
      <span className="eyebrow">Say Hello</span>
      <h1>Guestbook</h1>
      <p className="lead">Leave feedback, a quick note, or your best Reflex Challenge score.</p>

      {banner && (
        <div className="toast-banner" role="status">
          {banner}
        </div>
      )}

      <div className="guestbook-layout">
        <form className="card form-card" onSubmit={submit}>
          <Input ref={nameRef} label="Name" name="name" placeholder="Your name" value={form.name} onChange={change} required />

          <label className="field-label">
            <span>How do you know me?</span>
            <select name="source" value={form.source} onChange={change}>
              <option>Classmate</option>
              <option>Teacher</option>
              <option>Recruiter</option>
              <option>Other</option>
            </select>
          </label>

          <fieldset className="rating-group">
            <legend>Rate this site</legend>
            <div className="rating-pills">
              {['Great', 'Good', 'Needs work'].map((r) => (
                <label key={r} className={`radio-pill ${form.rating === r ? 'checked' : ''}`}>
                  <input type="radio" name="rating" value={r} checked={form.rating === r} onChange={change} />
                  <span>{r}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <label className="field-label">
            <span>Message</span>
            <textarea
              name="message"
              rows="4"
              maxLength="200"
              placeholder="Write a short message..."
              value={form.message}
              onChange={change}
              required
            />
            <small className="char-count">{200 - form.message.length} characters left</small>
          </label>

          <label className="choice">
            <input type="checkbox" name="updates" checked={form.updates} onChange={change} />
            <span>I want to see future updates</span>
          </label>

          <button type="submit" className="btn-primary">
            Sign Guestbook
          </button>
        </form>

        <aside className="preview-feed">
          <h2>Session Preview ({entries.length})</h2>
          <p className="muted-hint">Previewed in browser memory only (not saved to a database).</p>
          <div className="feed-list">
            {entries.map((item) => (
              <article className="card feed-item" key={item.id}>
                <div className="feed-top">
                  <strong>{item.name}</strong>
                  <span className="mini-tag">{item.source} • {item.rating}</span>
                </div>
                <p>{item.message}</p>
              </article>
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
}
