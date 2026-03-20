import { useEffect, useRef } from 'react';

export function useScrollAnimation(options = { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }) {
    const ref = useRef(null);

    useEffect(() => {
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (prefersReducedMotion) {
            if (ref.current) {
                ref.current.classList.add('visible');
            }
            return;
        }

        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        }, options);

        const el = ref.current;
        if (el) {
            observer.observe(el);
        }

        return () => {
            if (el) observer.unobserve(el);
        };
    }, [options.threshold, options.rootMargin]);

    return ref;
}
