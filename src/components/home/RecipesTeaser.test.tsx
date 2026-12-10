import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { renderWithRouter } from '../../test/renderWithRouter';
import { RecipesTeaser } from './RecipesTeaser';

describe('RecipesTeaser', () => {
  it('keeps the visual teaser and links to the recipes page', () => {
    renderWithRouter(<RecipesTeaser />);

    expect(
      screen.getByRole('heading', { name: 'Ideje za doručak' }),
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Pogledaj recepte/ })).toHaveAttribute(
      'href',
      '/recepti',
    );
  });

  it('does not render individual recipe cards on the homepage', () => {
    renderWithRouter(<RecipesTeaser />);

    expect(screen.queryByText('Sastojci')).not.toBeInTheDocument();
    expect(screen.queryByText('Jogurt, granola i voće')).not.toBeInTheDocument();
  });
});
