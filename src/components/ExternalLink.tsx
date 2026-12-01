import { type ComponentProps, type MouseEvent } from 'react';

type ExternalLinkProps = ComponentProps<'a'>;

/**
 * Opens an external profile in a new tab, and still gets there when the browser
 * blocks the new tab (embedded previews do this) by navigating as a fallback.
 */
export function ExternalLink({ href, onClick, ref, children, ...props }: ExternalLinkProps) {
  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    onClick?.(event);
    if (event.defaultPrevented) return;
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (typeof href !== 'string' || href.length === 0) return;
    event.preventDefault();
    // window.open returns null only when the new tab is blocked; a features
    // string would make it return null even on success, so it is left out here.
    const opened = window.open(href, '_blank');
    if (opened) {
      try {
        opened.opener = null;
      } catch {
        /* the new window is already detached */
      }
      return;
    }
    try {
      (window.top ?? window).location.href = href;
    } catch {
      window.location.href = href;
    }
  }

  return (
    <a href={href} target="_blank" rel="noopener noreferrer" onClick={handleClick} ref={ref} {...props}>
      {children}
    </a>
  );
}
