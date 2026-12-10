import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { AboutPage } from './AboutPage';

describe('AboutPage', () => {
  it('shows a clearly marked pending state by default', () => {
    render(<AboutPage />);

    expect(screen.getByRole('heading', { level: 1, name: 'O nama' })).toBeInTheDocument();
    expect(screen.getByText('Sadržaj čeka odobrenje')).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'Priča o brendu još nije objavljena' }),
    ).toBeInTheDocument();

    const text = document.body.textContent ?? '';
    expect(text).not.toMatch(/kartic|card|monri|checkout/i);
  });

  it('renders approved content when the owner supplies it', () => {
    render(
      <AboutPage
        content={{
          status: 'approved',
          heading: 'Naša priča',
          paragraphs: ['Odobreni tekst o brendu.'],
          values: ['Odobrena vrijednost'],
        }}
      />,
    );

    expect(screen.getByRole('heading', { name: 'Naša priča' })).toBeInTheDocument();
    expect(screen.getByText('Odobreni tekst o brendu.')).toBeInTheDocument();
    expect(screen.getByText('Odobrena vrijednost')).toBeInTheDocument();
    expect(screen.queryByText('Sadržaj čeka odobrenje')).not.toBeInTheDocument();
  });
});
