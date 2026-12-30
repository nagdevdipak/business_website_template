import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import { App } from '../App';

function renderAt(path = '/') {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  );
}

describe('Phase 3 public shell and routing', () => {
  it('renders homepage with hero, offerings, and Our Journey sequence', () => {
    renderAt('/');

    expect(
      screen.getByRole('heading', { level: 1, name: '[Organization Name Placeholder]' }),
    ).toBeInTheDocument();
    expect(screen.getByRole('region', { name: 'Our Journey — Explore Us' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Browse Books/i })).toHaveAttribute('href', '/books');
  });

  it('opens and closes desktop navigation dropdown with Escape', () => {
    renderAt('/');

    const mainNav = screen.getByRole('navigation', { name: 'Main navigation' });
    const trigger = within(mainNav).getByRole('button', { name: 'Who We Are' });

    fireEvent.click(trigger);
    expect(screen.getByRole('menu', { name: 'Who We Are submenu' })).toBeInTheDocument();

    fireEvent.keyDown(document, { key: 'Escape' });
    expect(screen.queryByRole('menu', { name: 'Who We Are submenu' })).not.toBeInTheDocument();
  });

  it('renders key sitemap routes', () => {
    const cases: [string, RegExp][] = [
      ['/books', /Book Selling — Books by Dr\. D\. D\. Dhongade Patil/i],
      ['/impact/financial-literacy', /^Financial Literacy$/i],
      ['/gallery/events', /^Events$/i],
      ['/careers/openings', /^Current Openings$/i],
      ['/founder-cmd', /^Founder \/ CMD$/i],
    ];

    for (const [path, heading] of cases) {
      const { unmount } = renderAt(path);
      expect(screen.getByRole('heading', { level: 1, name: heading })).toBeInTheDocument();
      unmount();
    }
  });

  it('validates and submits the contact enquiry form', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
      new Response(JSON.stringify({ success: true, data: { id: 'ct-1', status: 'new' } }), {
        status: 201,
        headers: { 'Content-Type': 'application/json' },
      }),
    );

    renderAt('/contact');

    fireEvent.click(screen.getByRole('button', { name: 'Submit Enquiry' }));
    expect(screen.getByText('Please enter your full name.')).toBeInTheDocument();
    expect(screen.getByText('Please enter your email address.')).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText(/Full Name/i), { target: { value: 'Test Visitor' } });
    fireEvent.change(screen.getByLabelText(/Email Address/i), {
      target: { value: 'visitor@example.com' },
    });
    fireEvent.change(screen.getByLabelText(/Subject/i), { target: { value: 'General enquiry' } });
    fireEvent.change(screen.getByLabelText(/Message/i), {
      target: { value: 'Hello, checking the contact form validation.' },
    });

    fireEvent.click(screen.getByRole('button', { name: 'Submit Enquiry' }));
    await waitFor(() => {
      expect(screen.getByRole('status')).toHaveTextContent(/received and recorded/i);
    });
  });

  it('renders 404 page for unknown routes', () => {
    renderAt('/does-not-exist');
    expect(screen.getByRole('heading', { level: 1, name: /Page not found/i })).toBeInTheDocument();
  });
});
