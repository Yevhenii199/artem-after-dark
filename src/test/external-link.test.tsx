import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { ExternalLink } from '@/components/ExternalLink';
import { profile } from '@/lib/portfolio';

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe('External profile links', () => {
  it('points at the LinkedIn profile and opens it in a new tab', () => {
    render(<ExternalLink href={profile.linkedin} aria-label="LinkedIn">LinkedIn</ExternalLink>);
    const link = screen.getByRole('link', { name: 'LinkedIn' });
    expect(link).toHaveAttribute('href', 'https://www.linkedin.com/in/artiom-sh/');
    expect(link).toHaveAttribute('target', '_blank');
    expect(link.getAttribute('rel')).toContain('noopener');
  });

  it('opens the profile when the new tab is allowed', () => {
    const opened = { opener: {} } as unknown as Window;
    const open = vi.spyOn(window, 'open').mockReturnValue(opened);
    render(<ExternalLink href={profile.linkedin}>LinkedIn</ExternalLink>);
    const event = fireEvent.click(screen.getByText('LinkedIn'));
    expect(event).toBe(false); // default navigation was prevented
    expect(open).toHaveBeenCalledWith('https://www.linkedin.com/in/artiom-sh/', '_blank');
    expect(opened.opener).toBeNull();
  });

  it('navigates to the profile when the new tab is blocked', () => {
    vi.spyOn(window, 'open').mockReturnValue(null);
    const top = { location: { href: '' } };
    Object.defineProperty(window, 'top', { value: top, configurable: true });
    render(<ExternalLink href={profile.linkedin}>LinkedIn</ExternalLink>);
    fireEvent.click(screen.getByText('LinkedIn'));
    expect(top.location.href).toBe('https://www.linkedin.com/in/artiom-sh/');
  });
});
