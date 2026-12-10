import { NavLink } from 'react-router-dom';
import styles from './Header.module.css';
import { me } from '../data.js';

const Header = ({ theme, onToggle }) => (
  <header className={styles.bar}>
    <div className={styles.inner}>
      <NavLink to="/" className={styles.brand}>
        <span className={styles.monogram}>MS</span>
        <span>{me.name}</span>
      </NavLink>
      <nav className={styles.nav} aria-label="Primary navigation">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/gallery">Gallery</NavLink>
        <NavLink to="/guestbook">Guestbook</NavLink>
        <button type="button" className={styles.themeBtn} onClick={onToggle} aria-label="Toggle color theme">
          {theme === 'light' ? '🌙 Dark' : '☀️ Light'}
        </button>
      </nav>
    </div>
  </header>
);

export default Header;
