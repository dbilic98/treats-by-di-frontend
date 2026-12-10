import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { DRAFT_BADGE_LABEL, type Recipe } from '../../content/recipes';
import { RecipeCard } from './RecipeCard';

const draftRecipe: Recipe = {
  id: 'test-recept',
  title: 'Testni recept',
  imageUrl: '/images/breakfast-granola.svg',
  imageAlt: 'Testna ilustracija',
  ingredients: ['Sastojak A', 'Sastojak B'],
  preparation: ['Prvi korak', 'Drugi korak'],
  status: 'draft',
};

describe('RecipeCard', () => {
  it('renders image, title, ingredients, preparation and the draft badge', () => {
    render(<RecipeCard recipe={draftRecipe} />);

    expect(
      screen.getByRole('heading', { level: 2, name: 'Testni recept' }),
    ).toBeInTheDocument();
    expect(screen.getByRole('img', { name: 'Testna ilustracija' })).toHaveAttribute(
      'src',
      '/images/breakfast-granola.svg',
    );
    expect(screen.getByText('Sastojak A')).toBeInTheDocument();
    expect(screen.getByText('Prvi korak')).toBeInTheDocument();
    expect(screen.getByText(DRAFT_BADGE_LABEL)).toBeInTheDocument();
  });

  it('does not show the draft badge for approved content', () => {
    render(<RecipeCard recipe={{ ...draftRecipe, status: 'approved' }} />);

    expect(screen.queryByText(DRAFT_BADGE_LABEL)).not.toBeInTheDocument();
  });

  it('falls back to the neutral placeholder when the image fails', () => {
    render(<RecipeCard recipe={draftRecipe} />);

    const image = screen.getByRole('img', { name: 'Testna ilustracija' });
    fireEvent.error(image);

    expect(image).toHaveAttribute('src', '/images/products/placeholder.svg');
  });
});
