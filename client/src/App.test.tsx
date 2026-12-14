import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { App } from './App';

describe('App', () => {
  beforeEach(() => {
    window.history.pushState({}, '', '/');
    vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
  });

  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  it('renders landing page headline', async () => {
    render(<App />);
    expect(await screen.findByText('Find the people who help you build.')).toBeDefined();
  });

  it('navigates from footer to Privacy Policy and Terms of Service', async () => {
    render(<App />);
    const privacyLink = await screen.findByRole('link', { name: 'Privacy' });
    fireEvent.click(privacyLink);
    expect(await screen.findByRole('heading', { level: 1, name: 'Privacy Policy' })).toBeDefined();
    expect(window.location.pathname).toBe('/privacy');

    const termsLink = await screen.findByRole('link', { name: 'Read Terms of Service' });
    fireEvent.click(termsLink);
    expect(await screen.findByRole('heading', { level: 1, name: 'Terms of Service' })).toBeDefined();
    expect(window.location.pathname).toBe('/terms');
  });

  it('renders /terms directly via URL', async () => {
    window.history.pushState({}, '', '/terms');
    render(<App />);
    expect(await screen.findByRole('heading', { level: 1, name: 'Terms of Service' })).toBeDefined();
  });
});
