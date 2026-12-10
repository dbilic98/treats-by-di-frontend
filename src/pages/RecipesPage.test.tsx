import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { recipes } from '../content/recipes';
import { RecipesPage } from './RecipesPage';

describe('RecipesPage', () => {
  it('renders every recipe from the single source', () => {
    render(<RecipesPage />);

    expect(screen.getByRole('heading', { level: 1, name: 'Recepti' })).toBeInTheDocument();

    for (const recipe of recipes) {
      expect(screen.getByRole('heading', { name: recipe.title })).toBeInTheDocument();
    }
  });

  it('shows a pending-content state for an empty source', () => {
    render(<RecipesPage items={[]} />);

    expect(screen.getByText('Sadržaj čeka odobrenje')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Recepti uskoro' })).toBeInTheDocument();
  });
});
