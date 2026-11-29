import React, { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';

export default function Navbar() {
  const { language, setLanguage, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const menu = useRef<HTMLButtonElement>(null);
  const en = language === 'en';
  useEffect(() => {
    const close = () => setOpen(false);
    const escape = (event: KeyboardEvent) => {
      if (open && event.key === 'Escape') {
        close();
        menu.current?.focus();
      }
    };
    window.addEventListener('hashchange', close);
    window.addEventListener('keydown', escape);
    return () => {
      window.removeEventListener('hashchange', close);
      window.removeEventListener('keydown', escape);
    };
  }, [open]);
  return (
    <header className="mast">
      <div className="wrap mast-inner">
        <a
          className="wordmark"
          href="#home"
          onClick={() => setOpen(false)}
          aria-label={en ? 'Laçin Temel, home' : 'Laçin Temel, ana sayfa'}
        >
          <b>
            LT<span>.</span>
          </b>
          <i />
          <span>{en ? 'Portfolio' : 'Portfolyo'}</span>
        </a>
        <nav
          id="navigation"
          className={open ? 'nav open' : 'nav'}
          aria-label={en ? 'Main navigation' : 'Ana gezinme'}
        >
          {['projects', 'about', 'experience', 'skills', 'contact', 'lab'].map(
            (id) => (
              <a key={id} href={'#' + id} onClick={() => setOpen(false)}>
                {id === 'lab' && (
                  <span aria-hidden="true" className="lab-glyph">
                    ⬡
                  </span>
                )}
                {t('nav.' + id)}
              </a>
            )
          )}
        </nav>
        <div
          className="language"
          role="group"
          aria-label={en ? 'Language' : 'Dil'}
        >
          {(['en', 'tr'] as const).map((lang) => (
            <button
              key={lang}
              lang={lang}
              aria-label={lang === 'en' ? 'English' : 'Türkçe'}
              aria-pressed={lang === language}
              onClick={() => setLanguage(lang)}
            >
              {lang.toUpperCase()}
            </button>
          ))}
        </div>
        <button
          ref={menu}
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="navigation"
          aria-label={
            open
              ? en
                ? 'Close menu'
                : 'Menüyü kapat'
              : en
                ? 'Open menu'
                : 'Menüyü aç'
          }
          onClick={() => setOpen(!open)}
        >
          {open ? '×' : '☰'}
        </button>
      </div>
    </header>
  );
}
