import React, { CSSProperties, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useLanguage } from '../context/LanguageContext';
import { useScrollReveal } from '../hooks/useScrollReveal';
import LabIcon from './LabIcon';
import { projects } from '../data/projects';
import '../styles/InteractiveLab.css';

type LabMode = 'idle' | 'security' | 'ai' | 'build';

interface ModeCopy {
  title: string;
  shortTitle: string;
  description: string;
  status: string;
  icon: string;
}

type SceneStyle = CSSProperties & Record<`--${string}`, string | number>;

const careerLevels = ['EGE ÜNİVERSİTESİ', 'VULNERDAY', 'İŞ BANKASI', 'LAÇİN TEMEL'];

const neuralNodes = [
  { label: 'MODA', idleX: '-280px', idleY: '-110px', aiX: '-165px', aiY: '-86px', delay: '0s' },
  { label: 'Scanner', idleX: '250px', idleY: '-120px', aiX: '0px', aiY: '-126px', delay: '.15s' },
  { label: 'Neo4j', idleX: '-245px', idleY: '105px', aiX: '165px', aiY: '-86px', delay: '.3s' },
  { label: 'STIX', idleX: '285px', idleY: '110px', aiX: '185px', aiY: '66px', delay: '.45s' },
  { label: 'OWL', idleX: '-80px', idleY: '165px', aiX: '0px', aiY: '125px', delay: '.6s' },
  { label: 'Security', idleX: '75px', idleY: '-175px', aiX: '-185px', aiY: '66px', delay: '.75s' },
  { label: 'Python', idleX: '-330px', idleY: '10px', aiX: '-82px', aiY: '8px', delay: '.9s' },
  { label: 'React', idleX: '330px', idleY: '-10px', aiX: '82px', aiY: '8px', delay: '1.05s' }
];

const InteractiveLab: React.FC = () => {
  const { language } = useLanguage();
  const [mode, setMode] = useState<LabMode>('idle');
  const [detailMode, setDetailMode] = useState<Exclude<LabMode, 'idle'> | null>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const { ref: sectionRef, isVisible } = useScrollReveal({ threshold: 0.08 });

  const modaProject = projects[2];

  useEffect(() => {
    if (!detailMode) return;

    const previousOverflow = document.body.style.overflow;
    const trigger = document.activeElement as HTMLElement | null;
    const dialog = document.querySelector<HTMLElement>('.lab-detail-dialog');
    const controls = dialog?.querySelectorAll<HTMLElement>('button, a[href]');
    controls?.[0]?.focus();
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Tab' && controls?.length) {
        const first = controls[0], last = controls[controls.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      }
      if (event.key === 'Escape') setDetailMode(null);
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      trigger?.focus({ preventScroll: true });
      window.removeEventListener('keydown', handleEscape);
    };
  }, [detailMode]);

  const modeCopy: Record<Exclude<LabMode, 'idle'>, ModeCopy> = language === 'en' ? {
    security: {
      title: 'Analyze a malicious document with MODA',
      shortTitle: 'MODA Analysis',
      description: 'A suspicious Office document is separated into OOXML/OLE, macro, IOC, and YARA layers before receiving a risk score.',
      status: 'ILLUSTRATIVE MODA REPORT',
      icon: 'shield'
    },
    ai: {
      title: 'Connect Laçin\'s project ecosystem',
      shortTitle: 'Project Network',
      description: 'Explore the connections between application security, document analysis, and threat intelligence.',
      status: 'LAÇİN / PROJECT NETWORK',
      icon: 'network'
    },
    build: {
      title: 'Build the career journey',
      shortTitle: 'Career Journey',
      description: 'Ege University, Vulnerday, and Türkiye İş Bankası come together as the layers shaping Laçin\'s cybersecurity career.',
      status: 'CAREER PATH ASSEMBLED',
      icon: 'layers'
    }
  } : {
    security: {
      title: 'MODA ile zararlı belgeyi analiz et',
      shortTitle: 'MODA Analizi',
      description: 'Şüpheli Office belgesi OOXML/OLE, makro, IOC ve YARA katmanlarına ayrılır; ardından risk puanı oluşturulur.',
      status: 'TEMSİLİ MODA RAPORU',
      icon: 'shield'
    },
    ai: {
      title: 'Laçin\'in proje ekosistemini bağla',
      shortTitle: 'Proje Ağı',
      description: 'Uygulama güvenliği, belge analizi ve tehdit istihbaratı arasındaki bağlantıları keşfet.',
      status: 'LAÇİN / PROJE AĞI',
      icon: 'network'
    },
    build: {
      title: 'Kariyer yolculuğunu inşa et',
      shortTitle: 'Kariyer Yolculuğu',
      description: 'Ege Üniversitesi, Vulnerday ve Türkiye İş Bankası; Laçin\'in siber güvenlik kariyerini oluşturan katmanlar olarak birleşir.',
      status: 'KARİYER YOLU TAMAMLANDI',
      icon: 'layers'
    }
  };

  const idleCopy = language === 'en' ? {
    title: 'Laçin\'s portfolio is ready',
    description: 'Choose a real project or career story to transform the scene.',
    status: 'LAÇİN TEMEL / PORTFOLIO'
  } : {
    title: 'Laçin\'in portfolyosu hazır',
    description: 'Sahneyi dönüştürmek için gerçek bir proje veya kariyer hikâyesi seç.',
    status: 'LAÇİN TEMEL / PORTFOLYO'
  };

  const activeCopy = mode === 'idle' ? idleCopy : modeCopy[mode];

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches || event.pointerType !== 'mouse' || !viewportRef.current) return;

    const bounds = viewportRef.current.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width;
    const y = (event.clientY - bounds.top) / bounds.height;
    viewportRef.current.style.setProperty('--room-rotate-y', `${((x - 0.5) * 8).toFixed(2)}deg`);
    viewportRef.current.style.setProperty('--room-rotate-x', `${((0.5 - y) * 5).toFixed(2)}deg`);
    viewportRef.current.style.setProperty('--pointer-x', `${(x * 100).toFixed(1)}%`);
    viewportRef.current.style.setProperty('--pointer-y', `${(y * 100).toFixed(1)}%`);
  };

  const resetPerspective = () => {
    viewportRef.current?.style.setProperty('--room-rotate-y', '0deg');
    viewportRef.current?.style.setProperty('--room-rotate-x', '0deg');
  };

  return (
    <section id="lab" className={`interactive-lab lab-mode-${mode}`} ref={sectionRef}>
      <div className="lab-background-grid" aria-hidden="true" />
      <div className="container">
        <header className={`lab-intro reveal ${isVisible ? 'visible' : ''}`}>
          <span className="section-kicker">{language === 'en' ? 'Laçin Temel / Interactive Story' : 'Laçin Temel / Etkileşimli Hikâye'}</span>
          <h2 className="section-title">{language === 'en' ? '3D Lab' : '3D Lab'}</h2>
          <p>
            {language === 'en'
              ? 'Choose a scene to explore my work and career in 3D.'
              : 'Projelerimi ve kariyerimi üç boyutlu olarak keşfetmek için bir sahne seç.'}
          </p>
        </header>

        <div className={`lab-experience reveal-scale ${isVisible ? 'visible' : ''}`}>
          <div
            className="lab-viewport"
            ref={viewportRef}
            onPointerMove={handlePointerMove}
            onPointerLeave={resetPerspective}
          >
            <div className="lab-ambient-light" aria-hidden="true" />
            <div className="lab-room" aria-hidden="true">
              <div className="lab-wall">
                <span className="wall-light wall-light-left" />
                <span className="wall-light wall-light-right" />
                <div className="wall-display wall-display-left">
                  <span>LAÇİN / PORTFOLIO</span>
                  <LabIcon kind="fingerprint" />
                </div>
                <div className="wall-display wall-display-right">
                  <span>CYBER · AI · SOFTWARE</span>
                  <span className="display-bars"><i /><i /><i /><i /></span>
                </div>
              </div>
              <div className="lab-floor"><span /></div>
            </div>

            <div className="lab-console" aria-hidden="true">
              <div className="console-top">
                <div className="console-screen">
                  <div className="screen-topline">
                    <span className="screen-dot" />
                    <span>{activeCopy.status}</span>
                  </div>
                  <div className="screen-symbol">
                    <LabIcon kind={mode === 'security' ? 'shield' : mode === 'ai' ? 'network' : mode === 'build' ? 'briefcase' : 'terminal'} />
                  </div>
                  <div className="screen-readout"><i /><i /><i /><i /><i /></div>
                </div>
                <div className="console-frame" />
              </div>
              <div className="console-neck" />
              <div className="console-desk">
                <span className="desk-keyboard" />
                <span className="desk-line" />
              </div>
            </div>

            <div className="security-system" aria-hidden="true">
              <div className="moda-file-card">
                <LabIcon kind="file" />
                <span>sample.docm</span>
                <small>{language === 'en' ? 'MACRO ENABLED' : 'MAKRO ETKİN'}</small>
              </div>
              <div className="moda-risk-card">
                <span>{language === 'en' ? 'MODA RISK' : 'MODA RİSKİ'}</span>
                <strong>87</strong>
                <small>/ 100</small>
              </div>
              <div className="security-orbit orbit-one" />
              <div className="security-orbit orbit-two" />
              <div className="shield-panel shield-panel-left"><span>OOXML · OLE</span><small>{language === 'en' ? 'STRUCTURE' : 'YAPI'}</small></div>
              <div className="shield-core"><LabIcon kind="shield" /></div>
              <div className="shield-panel shield-panel-right"><span>IOC · YARA</span><small>{language === 'en' ? 'INTELLIGENCE' : 'İSTİHBARAT'}</small></div>
              <div className="scan-beam" />
              {Array.from({ length: 5 }).map((_, index) => (
                <span className={`threat-point threat-${index + 1}`} key={index}><LabIcon kind="bug" /></span>
              ))}
            </div>

            <div className="neural-system" aria-hidden="true">
              <div className="neural-core"><span>LT</span><i /><i /><i /></div>
              <div className="neural-rings"><i /><i /><i /></div>
              {neuralNodes.map((node, index) => (
                <span
                  className="neural-node"
                  key={index}
                  style={{
                    '--idle-x': node.idleX,
                    '--idle-y': node.idleY,
                    '--ai-x': node.aiX,
                    '--ai-y': node.aiY,
                    '--node-delay': node.delay
                  } as SceneStyle}
                >
                  <i />
                  <small>{node.label}</small>
                </span>
              ))}
            </div>

            <div className="project-assembly" aria-hidden="true">
              <div className="assembly-spine" />
              {careerLevels.map((project, index) => (
                <div
                  className="project-level"
                  key={project}
                  style={{ '--level': index } as SceneStyle}
                >
                  <span>{project}</span>
                  <LabIcon kind={index === 0 ? 'education' : index === 1 ? 'shield' : index === 2 ? 'bank' : 'fingerprint'} />
                </div>
              ))}
              <div className="assembly-beacon"><LabIcon kind="code" /></div>
            </div>

            <div className="lab-scene-caption">
              <span className="caption-index">0{mode === 'idle' ? 0 : mode === 'security' ? 1 : mode === 'ai' ? 2 : 3}</span>
              <div>
                <strong>{activeCopy.title}</strong>
                <p>{activeCopy.description}</p>
              </div>
            </div>
          </div>

          <div className="lab-controls">
            <div className="lab-controls-heading">
              <span>{language === 'en' ? 'SELECT MODE' : 'MOD SEÇ'}</span>
              <small>{language === 'en' ? 'Hover to preview · click for details' : 'Önizleme için üzerine gel · detay için tıkla'}</small>
            </div>
            {(Object.keys(modeCopy) as Array<Exclude<LabMode, 'idle'>>).map((item, index) => (
              <button
                key={item}
                type="button"
                className={`lab-mode-button ${mode === item ? 'active' : ''}`}
                onPointerEnter={() => setMode(item)}
                onFocus={() => setMode(item)}
                onClick={() => {
                  setMode(item);
                  setDetailMode(item);
                }}
                aria-pressed={mode === item}
                aria-haspopup="dialog"
              >
                <span className="mode-button-number">0{index + 1}</span>
                <span className="mode-button-icon"><LabIcon kind={modeCopy[item].icon} /></span>
                <span className="mode-button-copy">
                  <strong>{modeCopy[item].shortTitle}</strong>
                  <small>{modeCopy[item].title}</small>
                </span>
              </button>
            ))}
            <button type="button" className="lab-reset-button" onClick={() => setMode('idle')}>
              <LabIcon kind="reset" />
              {language === 'en' ? 'Reset scene' : 'Sahneyi sıfırla'}
            </button>
          </div>
        </div>
      </div>

      {detailMode && createPortal(
        <div className={`lab-detail-overlay detail-${detailMode}`} onClick={() => setDetailMode(null)}>
          <div
            className="lab-detail-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="lab-detail-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="lab-detail-close"
              onClick={() => setDetailMode(null)}
              aria-label={language === 'en' ? 'Close details' : 'Detayları kapat'}
            >
              <LabIcon kind="close" />
            </button>

            <header className="lab-detail-header">
              <span>0{detailMode === 'security' ? 1 : detailMode === 'ai' ? 2 : 3} / {language === 'en' ? 'DEEP DIVE' : 'DETAY GÖRÜNÜMÜ'}</span>
              <div className="lab-detail-title-row">
                <div className="lab-detail-icon"><LabIcon kind={modeCopy[detailMode].icon} /></div>
                <div>
                  <h3 id="lab-detail-title">{modeCopy[detailMode].shortTitle}</h3>
                  <p>{modeCopy[detailMode].title}</p>
                </div>
              </div>
            </header>

            {detailMode === 'security' && (
              <div className="lab-detail-body moda-detail-body">
                <div className="moda-detail-visual">
                  <div className="moda-detail-document">
                    <LabIcon kind="file" />
                    <span>sample.docm</span>
                  </div>
                  <div className="moda-detail-flow">
                    <span>OOXML / OLE</span><i />
                    <span>MACRO</span><i />
                    <span>IOC / YARA</span><i />
                    <strong>87<small>/100</small></strong>
                  </div>
                </div>
                <div className="moda-detail-copy">
                  <p>{language === 'en' ? 'Illustrative report for a sample document.' : 'Örnek bir belge için temsili rapor.'}</p>
                  <div className="lab-detail-actions">
                    <a href={modaProject.github} target="_blank" rel="noopener noreferrer" className="lab-detail-primary">
                      <LabIcon kind="code" /> {language === 'en' ? 'View MODA' : 'MODA\'yı İncele'}
                    </a>
                    <a href="#projects" onClick={() => setDetailMode(null)} className="lab-detail-secondary">
                      {language === 'en' ? 'All projects' : 'Tüm projeler'}
                    </a>
                  </div>
                </div>
              </div>
            )}

            {detailMode === 'ai' && (
              <div className="lab-detail-body project-detail-body">
                <div className="lab-project-detail-intro">
                  <p>
                    {language === 'en'
                      ? 'Explore the work behind each part of the network.'
                      : 'Ağdaki her bir projenin ayrıntılarını inceleyin.'}
                  </p>
                  <a href="#projects" onClick={() => setDetailMode(null)}>
                    {language === 'en' ? 'Open project section' : 'Projeler bölümünü aç'}
                  </a>
                </div>
                <div className="lab-project-detail-grid">
                  {projects.map((project) => (
                    <a
                      className="lab-project-detail-card"
                      href={'#'+project.id} onClick={() => setDetailMode(null)}
                      key={project.name}
                    >
                      <div className="lab-project-detail-image">
                        <LabIcon kind="shield" />
                      </div>
                      <div className="lab-project-detail-content">
                        <span>{project.field[language]}</span>
                        <h4>{project.name}</h4>
                        <div>{project.tools.map((tech) => <small key={tech}>{tech}</small>)}</div>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            )}

            {detailMode === 'build' && (
              <div className="lab-detail-body career-detail-body">
                <div className="career-detail-line" aria-hidden="true" />
                <article className="career-detail-item current">
                  <div className="career-detail-marker"><LabIcon kind="bank" /></div>
                  <div>
                    <span>{language === 'en' ? 'CURRENT' : 'GÜNCEL'}</span>
                    <h4>{language === 'en' ? 'Information Security Intern' : 'Bilgi Güvenliği Stajyeri'}</h4>
                    <p>Türkiye İş Bankası</p>
                    <small>{language === 'en' ? 'Corporate information security and defensive operations' : 'Kurumsal bilgi güvenliği ve savunma operasyonları'}</small>
                  </div>
                </article>
                <article className="career-detail-item">
                  <div className="career-detail-marker"><LabIcon kind="shield" /></div>
                  <div>
                    <span>2023 — 2024</span>
                    <h4>{language === 'en' ? 'Cyber Security Analyst' : 'Siber Güvenlik Analisti'}</h4>
                    <p>Vulnerday</p>
                    <small>{language === 'en' ? 'Penetration testing, vulnerability analysis, and bug bounty' : 'Penetrasyon testi, zafiyet analizi ve bug bounty'}</small>
                  </div>
                </article>
                <article className="career-detail-item">
                  <div className="career-detail-marker"><LabIcon kind="education" /></div>
                  <div>
                    <span>2022 — 2027</span>
                    <h4>{language === 'en' ? 'Computer Engineering' : 'Bilgisayar Mühendisliği'}</h4>
                    <p>{language === 'en' ? 'Ege University' : 'Ege Üniversitesi'}</p>
                    <small>{language === 'en' ? 'Software, networks, AI, and cybersecurity foundation' : 'Yazılım, ağlar, AI ve siber güvenlik temeli'}</small>
                  </div>
                </article>
                <a href="#experience" onClick={() => setDetailMode(null)} className="career-detail-link">
                  {language === 'en' ? 'View full experience' : 'Tüm deneyimi gör'}
                </a>
              </div>
            )}
          </div>
        </div>,
        document.body
      )}
    </section>
  );
};

export default InteractiveLab;
