/**
 * Minimal scroll-reveal — pure CSS scroll-driven animation
 * (animation-timeline: view() in styles.css). No JS state, so a page
 * refresh can never leave content hidden or shifted: the browser
 * derives animation progress from the actual scroll position.
 */
export default function Reveal({ children, className = "", delay = 0, as: Tag = "div" }) {
  return (
    <Tag
      className={`rvl ${className}`}
      style={delay ? { animationDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  );
}
