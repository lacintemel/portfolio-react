import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { projects } from '../data/projects';
import { ScannerScene, GraphScene, DocumentScene } from './ProjectScenes';

export default function FeaturedProjects() {
  const { language } = useLanguage();
  const en = language === 'en';
  const scenes = [ScannerScene, GraphScene, DocumentScene];
  return (
    <section
      id="projects"
      className="projects wrap"
      aria-labelledby="projects-title"
    >
      <header id="featured" className="section-heading">
        <h2 id="projects-title">
          {en ? 'Selected projects' : 'Seçili projeler'}
        </h2>
        <span>{en ? '3 projects' : '3 proje'}</span>
      </header>
      {projects.map((project, i) => {
        const Scene = scenes[i];
        return (
          <article
            className={'project project-' + project.id}
            id={project.id}
            key={project.id}
          >
            <div className="project-info">
              <div className="eyebrow">
                <i />
                {project.field[language]}
              </div>
              <h3>{project.name}</h3>
              {project.status && (
                <p className="thesis-status">{project.status[language]}</p>
              )}
              <p className="abstract">{project.description[language]}</p>
              <div className="tech">
                {project.tools.map((tool) => (
                  <span key={tool}>{tool}</span>
                ))}
              </div>
            </div>
            <Scene language={language} />
            <div className="project-links">
              <details>
                <summary
                  aria-label={
                    en
                      ? `Project details for ${project.name}`
                      : `${project.name} proje ayrıntıları`
                  }
                >
                  {en ? 'Project details' : 'Proje ayrıntıları'}
                  <b aria-hidden="true" />
                </summary>
                <div>
                  {project.details.map((detail) => (
                    <section key={detail.title.en}>
                      <h4>{detail.title[language]}</h4>
                      <p>{detail.body[language]}</p>
                    </section>
                  ))}
                </div>
              </details>
              <a
                className="source"
                href={project.github}
                aria-label={
                  en
                    ? `${project.name} source on GitHub`
                    : `${project.name} GitHub kaynak kodu`
                }
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M8 7l-5 5 5 5m8-10 5 5-5 5M14 4l-4 16" />
                </svg>
                GitHub
              </a>
            </div>
          </article>
        );
      })}
    </section>
  );
}
