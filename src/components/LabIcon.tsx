import React from 'react';

const paths: Record<string, string> = {
  shield: 'M12 2l8 3v6c0 5-4 9-8 11-4-2-8-6-8-11V5z M8 12l3 3 5-6',
  network: 'M3 4h5v5H3z M16 4h5v5h-5z M9 16h6v5H9z M8 6h8 M5 9l5 7m8-7-5 7',
  layers: 'M2 8l10-5 10 5-10 5z M2 12l10 5 10-5 M2 16l10 5 10-5',
  terminal: 'M3 4h18v16H3z M6 9l3 3-3 3 M12 15h5',
  file: 'M5 2h9l5 5v15H5z M14 2v6h5 M8 12h8 M8 16h6',
  fingerprint:
    'M4 15c-2-12 16-16 16-2 M7 18c-4-12 10-15 10-5 0 3 0 5 2 6 M10 21c-4-8-1-13 3-11 3 2-2 7 2 12',
  bug: 'M8 7h8v7a4 4 0 0 1-8 0z M9 7V5a3 3 0 0 1 6 0v2 M4 10h4m8 0h4M4 15h4m8 0h4',
  briefcase: 'M3 7h18v14H3z M8 7V3h8v4 M3 12h18 M10 12v3h4v-3',
  education: 'M2 8l10-5 10 5-10 5z M6 11v5l6 3 6-3v-5',
  bank: 'M2 8l10-6 10 6z M4 20h16 M6 11v6m6-6v6m6-6v6',
  code: 'M8 7l-5 5 5 5m8-10 5 5-5 5 M14 4l-4 16',
  reset: 'M4 4v6h6 M4 10a8 8 0 1 1 0 5',
  close: 'M5 5l14 14 M19 5L5 19',
};

export default function LabIcon({ kind }: { kind: string }) {
  return (
    <i className="lab-icon" aria-hidden="true">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d={paths[kind]} />
      </svg>
    </i>
  );
}
