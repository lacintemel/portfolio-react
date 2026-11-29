import React from 'react';
import { portfolioData as data } from '../data/portfolioData';
import { useLanguage } from '../context/LanguageContext';

export default function Profile() {
  const { language, t } = useLanguage();
  const en = language === 'en';
  const skills = [
    [t('skills.languages'), data.skills.languages.join(' · ')],
    [
      t('skills.security'),
      en
        ? 'Vulnerability assessment · Network security · Threat intelligence'
        : 'Zafiyet değerlendirmesi · Ağ güvenliği · Tehdit istihbaratı',
    ],
    [
      t('skills.ai'),
      en
        ? 'Machine learning · NLP · LLM integration'
        : 'Makine öğrenmesi · NLP · LLM entegrasyonu',
    ],
    [
      en ? 'Software development' : 'Yazılım geliştirme',
      'React · Flask · Node.js · PostgreSQL · Docker',
    ],
  ];
  return (
    <>
      <div className="profile wrap">
        <section id="about">
          <h2>{t('nav.about')}</h2>
          <div className="profile-body">
            <p className="lead">
              {en
                ? 'I study Computer Engineering at Ege University and build tools for security analysts.'
                : 'Ege Üniversitesinde Bilgisayar Mühendisliği okuyorum ve güvenlik analistleri için araçlar geliştiriyorum.'}
            </p>
            <p>
              {en
                ? 'My experience spans web application testing, vulnerability reporting, and full-stack development. My thesis brings that work together with my interest in threat intelligence and AI.'
                : 'Web uygulamalarının güvenlik testleri, zafiyet raporlama ve full-stack geliştirme alanlarında çalıştım. Bitirme tezim, bu deneyimi tehdit istihbaratına ve yapay zekâya duyduğum ilgiyle bir araya getiriyor.'}
            </p>
          </div>
        </section>
        <section id="experience">
          <h2>{t('nav.experience')}</h2>
          <div className="profile-body">
            {data.experiences.map((job, i) => (
              <article className="job" key={job.company}>
                <small>
                  {i === 0
                    ? en
                      ? 'Current'
                      : 'Güncel'
                    : en
                      ? 'Nov 2023 – May 2024'
                      : 'Kas 2023 – May 2024'}
                </small>
                <h3>{job.company}</h3>
                <b>
                  {en
                    ? job.title
                    : ['Bilgi Güvenliği Stajyeri', 'Siber Güvenlik Analisti'][
                        i
                      ]}
                </b>
                <p>
                  {
                    (en
                      ? [
                          'Supporting corporate information security processes and defensive operations.',
                          'Tested internal and external systems, documented findings, and recommended fixes.',
                        ]
                      : [
                          'Kurumsal bilgi güvenliği süreçlerine ve savunma operasyonlarına destek veriyorum.',
                          'İç ve dış sistemleri test ettim, bulguları raporladım ve çözüm önerileri sundum.',
                        ])[i]
                  }
                </p>
              </article>
            ))}
          </div>
        </section>
        <section id="skills">
          <h2>{t('nav.skills')}</h2>
          <dl className="profile-body skill-list">
            {skills.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
      <footer id="contact">
        <div className="wrap">
          <div className="eyebrow">
            <i />
            {t('nav.contact')}
          </div>
          <h2>{en ? 'Get in touch.' : 'İletişime geçin.'}</h2>
          <a className="email" href={'mailto:' + data.email}>
            {data.email}
          </a>
          <div className="contact-links">
            <a href={data.github}>GitHub</a>
            <a href={data.linkedin}>LinkedIn</a>
          </div>
          <div className="colophon">
            <span>
              © {new Date().getFullYear()} {data.name}
            </span>
            <a href="#home">{en ? 'Back to top' : 'Başa dön'}</a>
          </div>
        </div>
      </footer>
    </>
  );
}
