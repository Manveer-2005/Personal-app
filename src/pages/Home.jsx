import { Link } from 'react-router-dom';
import ProjectCard from '../components/ProjectCard.jsx';
import ReflexGame from '../components/ReflexGame.jsx';
import withLogger from '../components/withLogger.jsx';
import { me, projects } from '../data.js';

function Home() {
  return (
    <>
      <h1>Hi, I’m {me.name}.</h1>
      <p className="lead">{me.role}</p>
      <p>{me.about}</p>
      <p><Link to="/guestbook">Leave me a message</Link></p>
      <h2>Skills</h2>
      <ul className="skills">{me.skills.map((s) => <li key={s}>{s}</li>)}</ul>
      <ReflexGame />
      <h2>Projects</h2>
      <div className="grid">
        {projects.map(({ id, text, ...rest }) => (
          <ProjectCard key={id} {...rest}><p>{text}</p></ProjectCard>
        ))}
      </div>
    </>
  );
}
export default withLogger(Home);
