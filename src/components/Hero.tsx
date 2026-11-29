import React from 'react';
import { useLanguage } from '../context/LanguageContext';

export default function Hero() {
  const { language } = useLanguage();
  const en = language === 'en';
  return (
    <section className="hero" aria-labelledby="hero-name" id="home">
      <div className="hero-body wrap">
        <div className="hero-copy">
          <div className="eyebrow">
            <i />
            {en ? 'Personal portfolio' : 'Kişisel portfolyo'}
          </div>
          <h1 id="hero-name">
            Laçin <br />
            Temel<span aria-hidden="true">.</span>
          </h1>
          <p>
            {en
              ? 'I build software for cybersecurity and explore how AI can help analysts investigate threats.'
              : 'Siber güvenlik için yazılım geliştiriyor, yapay zekânın tehdit analizine nasıl katkı sağlayabileceğini araştırıyorum.'}
          </p>
          <a className="primary" href="#projects">
            <span className="grid-icon" aria-hidden="true" />
            {en ? 'View Projects' : 'Projeleri Gör'}
          </a>
        </div>
        <figure className="instrument">
          <div className="registration" aria-hidden="true">
            <i />
            <i />
            <i />
            <i />
          </div>
          <div className="artifact">
            <img
              src={process.env.PUBLIC_URL + '/images/lamella.jpg'}
              width="1024"
              height="1024"
              alt={
                en
                  ? 'A suspended sphere of titanium plates reflecting cobalt light.'
                  : 'Kobalt mavisi ışığı yansıtan titanyum levhalardan oluşan asılı bir küre.'
              }
            />
          </div>
          <figcaption>
            <span>
              <b /> {en ? 'Form study' : 'Form etüdü'}
            </span>
            <strong>LAMELLA</strong>
          </figcaption>
        </figure>
      </div>
      <div className="hero-foot wrap">
        <span className="disciplines">
          {en ? 'Cybersecurity' : 'Siber güvenlik'} <i />{' '}
          {en ? 'AI' : 'Yapay zekâ'} <i />{' '}
          {en ? 'Software' : 'Yazılım'}
        </span>
        <span className="place">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="12" r="8.5" />
            <ellipse cx="12" cy="12" rx="4" ry="8.5" />
            <path d="M3.5 12h17" />
          </svg>
          Türkiye
        </span>
      </div>
    </section>
  );
}
