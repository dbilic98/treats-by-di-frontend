export type RecipeStatus = 'approved' | 'draft';

export type Recipe = {
  id: string;
  title: string;
  imageUrl: string;
  imageAlt: string;
  ingredients: string[];
  preparation: string[];
  status: RecipeStatus;
};

export const DRAFT_BADGE_LABEL = 'Predložak — čeka odobrenje';

/**
 * Single source of truth for the recipes page.
 *
 * To publish an owner-approved recipe, add an object with `status: 'approved'`
 * and the real title, image, ingredients and preparation. Entries marked
 * `draft` are visibly labelled as templates and must never be presented as
 * final recipes. No recipe content may be invented for this list.
 */
export const recipes: Recipe[] = [
  {
    id: 'predlozak-recepta',
    title: 'Naziv recepta (predložak)',
    imageUrl: '/images/breakfast-granola.svg',
    imageAlt: 'Neutralna ilustracija doručka s granolom',
    ingredients: ['Sastojak 1 (dopuniti)', 'Sastojak 2 (dopuniti)', 'Sastojak 3 (dopuniti)'],
    preparation: ['Korak 1 (dopuniti)', 'Korak 2 (dopuniti)'],
    status: 'draft',
  },
];
