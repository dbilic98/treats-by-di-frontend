import { render, type RenderOptions } from '@testing-library/react';
import type { ReactElement, ReactNode } from 'react';
import { MemoryRouter } from 'react-router-dom';

type RouterRenderOptions = Omit<RenderOptions, 'wrapper'> & {
  initialEntries?: string[];
};

/** Renders UI inside a MemoryRouter so links and routes resolve in tests. */
export function renderWithRouter(
  ui: ReactElement,
  { initialEntries = ['/'], ...options }: RouterRenderOptions = {},
) {
  return render(ui, {
    wrapper: ({ children }: { children: ReactNode }) => (
      <MemoryRouter initialEntries={initialEntries}>{children}</MemoryRouter>
    ),
    ...options,
  });
}
