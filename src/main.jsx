import { createRoot } from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import App from './App.jsx';
import ThemeProvider from './context/ThemeContext.jsx';
import './styles/variables.scss';
import './styles/global.css';

createRoot(document.getElementById('root')).render(
  <HashRouter><ThemeProvider><App /></ThemeProvider></HashRouter>
);
