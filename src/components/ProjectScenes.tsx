import React from 'react';
import { Language, thesisQuestion } from '../data/projects';

type Props = { language: Language };
// Sanitized HAR records from vulnerability-scanner/tests/test_website.py,
// with the corresponding header finding from modules/web_review.py.
export function ScannerScene({ language }: Props) {
  const en = language === 'en';
  return (
    <figure className="scene scan-scene">
      <figcaption>
        <span>HTTP / HAR</span>
        {en ? 'Repository test fixture' : 'Depodaki test verisi'}
      </figcaption>
      <div className="map-readout">
        <div className="scope-node">/</div>
        <div className="map-branches">
          <span>/api</span>
          <span>/profile</span>
        </div>
        <div className="http-rows">
          {[
            ['GET', '/', '200'],
            ['POST', '/api', '200'],
            ['GET', '/profile', '403'],
          ].map(([method, path, status]) => (
            <div key={path}>
              <b>{method}</b>
              <span>{path}</span>
              <code>{status}</code>
            </div>
          ))}
        </div>
      </div>
      <div className="finding">
        <small>CWE-693 · GET /</small>
        <strong>
          {en ? 'Missing response header' : 'Eksik yanıt başlığı'}
        </strong>
        <code>X-Content-Type-Options</code>
        <p>
          {en
            ? 'Send nosniff with an accurate Content-Type.'
            : 'Doğru Content-Type ile birlikte nosniff gönderin.'}
        </p>
      </div>
    </figure>
  );
}

export function GraphScene({ language }: Props) {
  const en = language === 'en';
  return (
    <figure className="scene graph-scene">
      <figcaption>
        <span>STIX / NEO4J</span>
        {en
          ? 'Planned System · Illustrative Preview'
          : 'Planlanan Sistem · Temsili Önizleme'}
      </figcaption>
      <svg
        className="graph"
        viewBox="0 0 680 236"
        role="img"
        aria-label={
          en
            ? 'Illustrative graph. A threat group uses malware and an attack technique.'
            : 'Temsili graf. Bir tehdit grubu zararlı yazılım ve saldırı tekniği kullanıyor.'
        }
      >
        <g className="graph-minor">
          {[
            [52, 72, 125, 140],
            [125, 140, 82, 194],
            [125, 140, 272, 122],
            [91, 40, 208, 54],
            [208, 54, 272, 122],
            [208, 54, 357, 32],
            [357, 32, 444, 63],
            [444, 63, 585, 31],
            [444, 63, 552, 164],
            [552, 164, 631, 206],
            [552, 164, 654, 124],
            [272, 122, 211, 197],
            [211, 197, 369, 206],
            [369, 206, 552, 164],
          ].map(([x, y, tx, ty], i) => (
            <g key={i}>
              <path d={`M${x} ${y}L${tx} ${ty}`} />
              <circle cx={x} cy={y} r={(i % 3) + 2} />
              <circle cx={tx} cy={ty} r="2" />
            </g>
          ))}
        </g>
        <g className="graph-path">
          <path d="M272 122 Q337 62 444 63 M272 122 Q393 195 552 164" />
          <text x="342" y="78">
            {en ? 'uses' : 'kullanır'}
          </text>
        </g>
        {[
          [272, 122, en ? 'Threat group' : 'Tehdit grubu'],
          [444, 63, en ? 'Malware' : 'Zararlı yazılım'],
          [552, 164, en ? 'Attack technique' : 'Saldırı tekniği'],
        ].map(([x, y, label], i) => (
          <g
            key={label}
            className={'graph-node node-' + i}
            transform={`translate(${x} ${y})`}
          >
            <circle r={i === 0 ? 21 : 13} />
            <circle r={i === 0 ? 10 : 6} />
            <text y={i === 0 ? 42 : 34} textAnchor="middle">
              {label}
            </text>
          </g>
        ))}
      </svg>
      <blockquote>
        <small>{en ? 'Example question' : 'Örnek soru'}</small>“
        {thesisQuestion[language]}”
      </blockquote>
    </figure>
  );
}

// Package entries and synthetic finding from MODA's tests/test_reporting.py.
export function DocumentScene({ language }: Props) {
  const en = language === 'en';
  return (
    <figure className="scene doc-scene">
      <figcaption>
        <span>MODA / OOXML</span>
        {en ? 'Report test fixture' : 'Rapor test verisi'}
      </figcaption>
      <div className="doc-drawing" aria-hidden="true">
        <div className="sheet sheet-back" />
        <div className="sheet sheet-mid" />
        <div className="sheet sheet-front">
          <b>W</b>
          <i />
          <i />
          <i />
        </div>
      </div>
      <div className="doc-record">
        <b>report.docx</b>
        <code>
          ├ [Content_Types].xml
          <br />└ word/document.xml
        </code>
      </div>
      <div className="doc-finding">
        <small>{en ? 'Fixture finding' : 'Test bulgusu'}</small>
        <strong>Macro Process Execution</strong>
        <span>MacroAnalyzer</span>
      </div>
    </figure>
  );
}
