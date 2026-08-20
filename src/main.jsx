import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import './index.css';
import App from './App.jsx';

// Global Scroll Reveal Observer
if (typeof window !== 'undefined') {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  // MutationObserver to catch dynamically rendered elements
  const mutationObserver = new MutationObserver(() => {
    document.querySelectorAll('.animate-fade-up:not(.is-visible)').forEach((el) => {
      observer.observe(el);
    });
  });

  // Start observing after DOM is loaded
  window.addEventListener('DOMContentLoaded', () => {
    mutationObserver.observe(document.body, { childList: true, subtree: true });
    document.querySelectorAll('.animate-fade-up').forEach((el) => observer.observe(el));
  });
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
