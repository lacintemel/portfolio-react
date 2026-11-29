import React, { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FeaturedProjects from './components/FeaturedProjects';
import Profile from './components/Profile';
import { useSceneMotion } from './hooks/useSceneMotion';
import './App.css';

const InteractiveLab = lazy(() => import('./components/InteractiveLab'));
const Assistant = lazy(() => import('./components/Assistant'));

function Portfolio() {
  const { language } = useLanguage();
  const en = language === 'en';
  const [hash, setHash] = useState(window.location.hash);
  const [assistant, setAssistant] = useState(false);
  const launcher = useRef<HTMLButtonElement>(null);
  const lab = hash === '#lab';
  useSceneMotion(!lab);
  useEffect(() => {
    const sync = () => setHash(window.location.hash);
    window.addEventListener('hashchange', sync);
    return () => window.removeEventListener('hashchange', sync);
  }, []);
  useEffect(() => {
    if (lab) window.scrollTo(0, 0);
    else if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
  }, [hash, lab]);
  const loading = (
    <p role="status" className="wrap">
      {en ? 'Loading…' : 'Yükleniyor…'}
    </p>
  );
  return (
    <>
      <a
        className="skip"
        href="#content"
        onClick={(event) => {
          event.preventDefault();
          document.getElementById('content')?.focus();
        }}
      >
        {en ? 'Skip to content' : 'İçeriğe geç'}
      </a>
      <Navbar />
      <main id="content" tabIndex={-1}>
        {lab ? (
          <Suspense fallback={loading}>
            <InteractiveLab />
          </Suspense>
        ) : (
          <>
            <Hero />
            <FeaturedProjects />
            <Profile />
          </>
        )}
      </main>
      <button
        ref={launcher}
        className="assistant-trigger"
        aria-haspopup="dialog"
        onClick={() => setAssistant(true)}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M20 5H4v12h4v4l5-4h7z" />
          <path d="M8 10h2m4 0h2" />
        </svg>
        {en ? 'AI Assistant' : 'AI Asistan'}
      </button>
      {assistant && (
        <Suspense fallback={loading}>
          <Assistant
            onClose={() => {
              setAssistant(false);
              launcher.current?.focus();
            }}
          />
        </Suspense>
      )}
    </>
  );
}
export default function App() {
  return (
    <LanguageProvider>
      <Portfolio />
    </LanguageProvider>
  );
}
