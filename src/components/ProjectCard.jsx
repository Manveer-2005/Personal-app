import LegacyBadge from './LegacyBadge.jsx';

export default function ProjectCard({ title, course, done, tags = [], children }) {
  const status = done ? 'Completed' : 'In Progress';
  return (
    <article className={`card project-card ${done ? 'is-done' : 'is-wip'}`}>
      <div className="project-top">
        <span className="course-tag">{course}</span>
        <LegacyBadge label={status} />
      </div>
      <h3>{title}</h3>
      {children}
      {tags.length > 0 && (
        <div className="tag-list">
          {tags.map((t) => (
            <span key={t} className="mini-tag">{t}</span>
          ))}
        </div>
      )}
    </article>
  );
}
