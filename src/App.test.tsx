import React from 'react';
import { fireEvent, render, screen, within } from '@testing-library/react';
import App from './App';

beforeEach(() => {
  window.history.replaceState(null, '', '/');
  localStorage.setItem('portfolio-language', 'tr');
});

test('renders the ordered projects and translates the thesis status and details', () => {
  render(<App />);
  expect(
    screen.getByRole('heading', { name: 'Laçin Temel' })
  ).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'Deneyim' })).toBeInTheDocument();
  const projectSection = screen.getByRole('region', {
    name: 'Seçili projeler',
  });
  expect(
    within(projectSection)
      .getAllByRole('heading', { level: 3 })
      .map((h) => h.textContent)
  ).toEqual(['Vulnerability Web Scanner', 'CyberSec Ontology LLM', 'MODA']);
  expect(
    screen.getByText('Bitirme Tezi · Geliştirme Aşamasında')
  ).toBeVisible();
  fireEvent.click(screen.getByRole('button', { name: 'English' }));
  expect(screen.getByText('Graduation Thesis · In Development')).toBeVisible();
  expect(screen.getByRole('link', { name: 'View Projects' })).toHaveAttribute(
    'href',
    '#projects'
  );
});

test('opens all three details from the secondary lab entry point', async () => {
  window.history.replaceState(null, '', '#lab');
  jest.spyOn(window, 'scrollTo').mockImplementation(() => {});
  render(<App />);
  fireEvent.click(await screen.findByRole('button', { name: /MODA Analizi/i }));
  expect(
    within(screen.getByRole('dialog')).getByText('sample.docm')
  ).toBeVisible();
  fireEvent.click(screen.getByRole('button', { name: 'Detayları kapat' }));
  fireEvent.click(screen.getByRole('button', { name: /Proje Ağı/i }));
  expect(screen.getByRole('dialog')).toHaveTextContent('CyberSec Ontology LLM');
  fireEvent.click(screen.getByRole('button', { name: 'Detayları kapat' }));
  fireEvent.click(screen.getByRole('button', { name: /Kariyer Yolculuğu/i }));
  expect(screen.getByRole('dialog')).toHaveTextContent('Türkiye İş Bankası');
  jest.restoreAllMocks();
});
