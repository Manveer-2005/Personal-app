import { lazy, Suspense, useCallback, useContext, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header.jsx';
import Home from './pages/Home.jsx';
import Guestbook from './pages/Guestbook.jsx';
import { ThemeContext } from './context/ThemeContext.jsx';
import { me } from './data.js';

const Gallery = lazy(() => import('./pages/Gallery.jsx'));

export default function App() {
  const { theme, dispatch } = useContext(ThemeContext);
  const { pathname } = useLocation();
  const toggle = useCallback(() => dispatch({ type: 'toggle' }), [dispatch]);
  useEffect(() => {
    const page = pathname.slice(1) || 'home';
    document.title = `${me.name} | ${page}`;
  }, [pathname]);

  return (
    <>
      <Header theme={theme} onToggle={toggle} />
      <main>
        <Suspense fallback={<p>Loading photos…</p>}>
          <Routes>
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/guestbook" element={<Guestbook />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </Suspense>
      </main>
      <footer>Built with React and Vite. Code written with help from Claude (Anthropic).</footer>
    </>
  );
}
