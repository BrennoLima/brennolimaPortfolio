import gsap from 'gsap';
import { useLayoutEffect, useRef, useState } from 'react';
import { prefersReducedMotion } from './useReducedMotion';

/**
 * Folds a window body away to its title bar and back. `folded` is what the owner wants; the
 * returned `hidden` lags behind it while the height animates, and goes on the body's `hidden`.
 */
export function useFold(folded: boolean) {
	const ref = useRef<HTMLDivElement>(null);
	const [hidden, setHidden] = useState(folded);
	const unfolding = useRef(false);

	useLayoutEffect(() => {
		const body = ref.current;
		if (!body) return;
		if (folded && !hidden) {
			if (prefersReducedMotion()) {
				setHidden(true);
				return;
			}
			const tween = gsap.to(body, {
				height: 0,
				duration: 0.3,
				ease: 'power2.in',
				onComplete: () => {
					setHidden(true);
					gsap.set(body, { clearProps: 'height' });
				},
			});
			return () => {
				tween.kill();
				gsap.set(body, { clearProps: 'height' });
			};
		}
		if (!folded && hidden) {
			unfolding.current = true;
			setHidden(false);
		}
	}, [folded, hidden]);

	useLayoutEffect(() => {
		const body = ref.current;
		if (hidden || !unfolding.current || !body) return;
		unfolding.current = false;
		if (prefersReducedMotion()) return;
		gsap.fromTo(body, { height: 0 }, { height: 'auto', duration: 0.4, ease: 'power2.out', clearProps: 'height' });
	}, [hidden]);

	return { ref, hidden };
}
