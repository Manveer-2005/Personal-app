import { useState } from 'react';
import { Link } from 'react-router-dom';
import ProjectCard from '../components/ProjectCard.jsx';
import ReflexGame from '../components/ReflexGame.jsx';
import withLogger from '../components/withLogger.jsx';
import { me, projects } from '../data.js';

function Home() {
  const [selectedSkill, setSelectedSkill] = useState(me.skills[0]);

  return (
    <div className="page-enter">
      <section className="profile-hero">
        <figure className="profile-figure">
          <div className="photo-frame">
            <img src={me.avatar} alt={me.name} className="profile-photo" />
          </div>
          <figcaption>{me.avatarCaption}</figcaption>
        </figure>

        <div className="profile-intro">
          <span className="status-badge">
            <span className="pulse-dot" aria-hidden="true" />
            {me.status}
          </span>
          <h1>Hi, I’m {me.name}.</h1>
          <p className="lead">{me.role}</p>

          <div className="highlight-row">
            {me.highlights.map((item) => (
              <div className="highlight-chip" key={item.label}>
                <small>{item.label}</small>
                <strong>{item.value}</strong>
              </div>
            ))}
          </div>

          <h2>About Me</h2>
          <p>{me.about}</p>

          <div className="cta-row">
            <Link to="/guestbook" className="btn-primary">
              Leave me a message →
            </Link>
            <Link to="/gallery" className="btn-secondary">
              View Photo Gallery
            </Link>
          </div>
        </div>
      </section>

      <section className="section-block">
        <div className="section-head">
          <h2>Technical Skills</h2>
          <span className="muted-hint">Click a skill to inspect</span>
        </div>

        <ul className="skills">
          {me.skills.map((skill) => {
            const active = selectedSkill.name === skill.name;
            return (
              <li key={skill.name}>
                <button
                  type="button"
                  className={`skill-pill ${active ? 'active' : ''}`}
                  aria-pressed={active}
                  onClick={() => setSelectedSkill(skill)}
                >
                  {skill.name}
                </button>
              </li>
            );
          })}
        </ul>

        <div className="skill-detail-card" aria-live="polite">
          <div className="skill-detail-top">
            <div>
              <span className="eyebrow">{selectedSkill.category}</span>
              <h3>{selectedSkill.name}</h3>
            </div>
            <span className="skill-percent">{selectedSkill.level}%</span>
          </div>
          <div className="progress-track" role="progressbar" aria-valuenow={selectedSkill.level} aria-valuemin="0" aria-valuemax="100">
            <div className="progress-fill" style={{ width: `${selectedSkill.level}%` }} />
          </div>
          <p className="skill-desc">{selectedSkill.detail}</p>
        </div>
      </section>

      <ReflexGame />

      <section className="section-block">
        <div className="section-head">
          <h2>Featured Projects</h2>
          <span className="muted-hint">{projects.length} builds</span>
        </div>
        <div className="grid">
          {projects.map(({ id, text, ...rest }) => (
            <ProjectCard key={id} {...rest}>
              <p>{text}</p>
            </ProjectCard>
          ))}
        </div>
      </section>
    </div>
  );
}

export default withLogger(Home);
