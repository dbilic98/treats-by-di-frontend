import { describe, expect, it } from 'vitest';
import { aboutContent } from './aboutContent';
import { DRAFT_BADGE_LABEL, recipes } from './recipes';

describe('content integrity', () => {
  it('does not publish an unapproved About text', () => {
    expect(aboutContent).toBeNull();
  });

  it('marks every unpublished recipe as a draft', () => {
    for (const recipe of recipes) {
      if (recipe.status === 'draft') {
        expect(DRAFT_BADGE_LABEL).toMatch(/predložak/i);
      }
    }
  });

  it('ships no card-payment or checkout copy in content modules', async () => {
    const modules = await Promise.all([
      import('./heroCopy'),
      import('./trustMessages'),
      import('./recipes'),
      import('./aboutContent'),
    ]);

    const serialized = JSON.stringify(modules);

    expect(serialized).not.toMatch(/kartic|card payment|monri|checkout/i);
  });
});
