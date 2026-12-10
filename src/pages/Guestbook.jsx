import { forwardRef, useRef, useState } from 'react';

const Input = forwardRef(function Input({ label, ...props }, ref) {
  return <label>{label}<input ref={ref} {...props} /></label>;
});
const empty = { name: '', message: '', source: 'Classmate', rating: 'Great', updates: false };

export default function Guestbook() {
  const [form, setForm] = useState(empty);
  const nameRef = useRef(null);
  const change = ({ target: { name, value, type, checked } }) =>
    setForm({ ...form, [name]: type === 'checkbox' ? checked : value });
  const submit = (e) => {
    e.preventDefault();
    const { name, rating } = form;
    alert(`Thank you, ${name}! You rated this site: ${rating}. (Nothing is saved.)`);
    setForm(empty);
    nameRef.current.focus();
  };
  return (
    <>
      <h1>Guestbook</h1>
      <form onSubmit={submit}>
        <Input ref={nameRef} label="Name" name="name" value={form.name} onChange={change} required />
        <label>How do you know me?
          <select name="source" value={form.source} onChange={change}>
            <option>Classmate</option><option>Teacher</option><option>Recruiter</option><option>Other</option>
          </select>
        </label>
        <fieldset>
          <legend>Rate this site</legend>
          {['Great', 'Good', 'Needs work'].map((r) => (
            <label key={r} className="choice">
              <input type="radio" name="rating" value={r} checked={form.rating === r} onChange={change} /> {r}
            </label>
          ))}
        </fieldset>
        <label>Message
          <textarea name="message" rows="4" maxLength="200" value={form.message} onChange={change} required />
        </label>
        <small>{200 - form.message.length} characters left</small>
        <label className="choice">
          <input type="checkbox" name="updates" checked={form.updates} onChange={change} /> I want to see future updates
        </label>
        <button type="submit">Sign guestbook</button>
      </form>
    </>
  );
}
