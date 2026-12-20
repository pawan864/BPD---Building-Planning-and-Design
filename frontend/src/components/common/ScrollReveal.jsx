import React, { useEffect, useRef, useState } from 'react';

export const ScrollReveal = ({
  children,
  variant = 'fade-up',
  delay = 0,
  duration = 700,
  className = '',
  as: Component = 'div',
  threshold = 0.14,
}) => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold, rootMargin: '0px 0px -40px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold]);

  const hiddenTransform = {
    'fade-up': 'translate3d(0, 32px, 0)',
    'fade-down': 'translate3d(0, -28px, 0)',
    'fade-left': 'translate3d(36px, 0, 0)',
    'fade-right': 'translate3d(-36px, 0, 0)',
    'zoom-in': 'scale(0.94)',
  }[variant] || 'translate3d(0, 32px, 0)';

  return (
    <Component
      ref={ref}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translate3d(0, 0, 0) scale(1)' : hiddenTransform,
        transitionProperty: 'opacity, transform',
        transitionDuration: `${duration}ms`,
        transitionDelay: `${delay}ms`,
        transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
        willChange: 'opacity, transform',
      }}
      className={className}
    >
      {children}
    </Component>
  );
};

export default ScrollReveal;
