import { describe, expect, it } from 'vitest';
import { DRAFT_BADGE_LABEL, recipes } from './recipes';

describe('recipes content', () => {
  it('has unique ids and complete fields', () => {
    const ids = recipes.map((recipe) => recipe.id);

    expect(new Set(ids).size).toBe(ids.length);

    for (const recipe of recipes) {
      expect(recipe.title.trim()).not.toBe('');
      expect(recipe.imageUrl.trim()).not.toBe('');
      expect(recipe.ingredients.length).toBeGreaterThan(0);
      expect(recipe.preparation.length).toBeGreaterThan(0);
      expect(['approved', 'draft']).toContain(recipe.status);
    }
  });

  it('marks unapproved template content clearly', () => {
    expect(DRAFT_BADGE_LABEL).toBe('Predložak — čeka odobrenje');
    expect(recipes.some((recipe) => recipe.status === 'draft')).toBe(true);
  });
});
