import { useInView } from '../hooks/useInView';

export function InkText({
  children,
  as: Tag = 'div',
  variant = 'ink',
  delay = 0,
  className = '',
}) {
  const [ref, isInView] = useInView({ threshold: 0.15, triggerOnce: true });

  const animClass =
    variant === 'ink'
      ? `ink-reveal-text ${isInView ? 'is-visible' : ''}`
      : `ink-fade-up ${isInView ? 'is-visible' : ''}`;

  return (
    <Tag
      ref={ref}
      className={`${animClass} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </Tag>
  );
}