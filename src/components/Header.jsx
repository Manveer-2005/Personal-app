import { NavLink } from 'react-router-dom';
import styles from './Header.module.css';
import { me } from '../data.js';

const Header = ({ theme, onToggle }) => (
  <header className={styles.bar}>
    <strong>{me.name}</strong>
    <nav className={styles.nav}>
      <NavLink to="/" end>Home</NavLink>
      <NavLink to="/gallery">Gallery</NavLink>
      <NavLink to="/guestbook">Guestbook</NavLink>
      <button type="button" onClick={onToggle}>{theme === 'light' ? 'Dark mode' : 'Light mode'}</button>
    </nav>
  </header>
);
export default Header;
