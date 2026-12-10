/** The private addresses of the storefront, in Croatian. */
export const ROUTES = {
  home: '/',
  granolas: '/granola',
  cart: '/košarica',
  recipes: '/recepti',
  about: '/o-nama',
} as const;

const PAGE_TITLES: Readonly<Record<string, string>> = {
  [ROUTES.home]: 'Početna | Treats by DI',
  [ROUTES.granolas]: 'Granole | Treats by DI',
  [ROUTES.cart]: 'Košarica | Treats by DI',
  [ROUTES.recipes]: 'Recepti | Treats by DI',
  [ROUTES.about]: 'O nama | Treats by DI',
};

export const NOT_FOUND_TITLE = 'Stranica nije pronađena | Treats by DI';

export function getPageTitle(pathname: string): string {
  return PAGE_TITLES[pathname] ?? NOT_FOUND_TITLE;
}
