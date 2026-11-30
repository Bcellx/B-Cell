import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// Load Google Fonts asynchronously (non-blocking for FCP, 100% compatible with strict CSP script-src 'self')
const GOOGLE_FONTS_HREF =
  'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@500&display=swap';

if (typeof document !== 'undefined' && !document.querySelector(`link[href="${GOOGLE_FONTS_HREF}"]`)) {
  const fontLink = document.createElement('link');
  fontLink.rel = 'stylesheet';
  fontLink.href = GOOGLE_FONTS_HREF;
  document.head.appendChild(fontLink);
}

createRoot(document.getElementById('root')!).render(<App />);
