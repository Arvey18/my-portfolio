import { render, screen, act } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, it, expect, vi } from 'vitest';
import MainRoute from '.';

vi.mock('@/pages/home', () => ({
  default: () => <div>Home Page</div>,
}));

vi.mock('@/pages/contact', () => ({
  default: () => <div>Contact Page</div>,
}));

vi.mock('@/pages/no-match', () => ({
  default: () => <div>Page not Found!</div>,
}));

// Pages are mocked so these tests only check that each URL renders the right
// page; the real layouts (navigation, footer) still render around them.
describe('Main Route', () => {
  it('renders the Home page at the root route', async () => {
    await act(async () => {
      render(
        <MemoryRouter initialEntries={['/']}>
          <MainRoute />
        </MemoryRouter>
      );
    });

    expect(await screen.findByText(/Home Page/)).toBeInTheDocument();
  });

  it('renders the Contact page at the /contact route', async () => {
    await act(async () => {
      render(
        <MemoryRouter initialEntries={['/contact']}>
          <MainRoute />
        </MemoryRouter>
      );
    });

    expect(await screen.findByText(/Contact Page/)).toBeInTheDocument();
  });

  it('renders the NoMatch page for an unknown route', async () => {
    await act(async () => {
      render(
        <MemoryRouter initialEntries={['/unknown']}>
          <MainRoute />
        </MemoryRouter>
      );
    });

    expect(await screen.findByText(/Page not Found!/)).toBeInTheDocument();
  });
});
