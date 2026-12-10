import LegacyBadge from './LegacyBadge.jsx';
export default function ProjectCard({ title, course, done, children }) {
  let status = 'In progress';
  if (done) {
    status = 'Completed';
  }
  const style = { borderTop: `4px solid ${done ? '#f2a900' : '#7a8899'}` };
  return (
    <article className="card" style={style}>
      <h3>{title}</h3>
      <p>{course} <LegacyBadge label={status} /></p>
      {children}
    </article>
  );
}
