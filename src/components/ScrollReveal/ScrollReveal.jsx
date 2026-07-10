import useScrollReveal from '../../hooks/useScrollReveal';

/**
 * ScrollReveal — wraps any content with an IntersectionObserver-triggered
 * reveal animation. Applies CSS classes from the global animation system.
 *
 * @param {string} animation  - 'reveal-up' | 'reveal-left' | 'reveal-right' | 'reveal-scale' | 'reveal-fade'
 * @param {number} delay      - transition-delay in milliseconds (for stagger effects)
 * @param {string} className  - additional Tailwind classes on the wrapper
 * @param {string} tag        - HTML tag to render ('div', 'section', 'li', etc.)
 * @param {number} threshold  - IntersectionObserver threshold (0–1)
 */
const ScrollReveal = ({
  children,
  animation = 'reveal-up',
  delay = 0,
  className = '',
  tag: Tag = 'div',
  threshold = 0.12,
}) => {
  const [ref, isVisible] = useScrollReveal({ threshold });

  return (
    <Tag
      ref={ref}
      className={`${animation} ${isVisible ? 'visible' : ''} ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  );
};

export default ScrollReveal;
