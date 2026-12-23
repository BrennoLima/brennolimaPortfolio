import type { SectionId } from '~/section-ids';

/** Section openings play in full once per visit, then shorten. */
export function seenOpening(id: SectionId) {
	try {
		return sessionStorage.getItem(`opened:${id}`) !== null;
	} catch {
		return false;
	}
}

export function markOpeningSeen(id: SectionId) {
	try {
		sessionStorage.setItem(`opened:${id}`, '1');
	} catch {
		// Storage can be unavailable; the opening then just plays again.
	}
}

/** Any pointer, wheel or key input fast-forwards the timeline. Returns a function that stops listening. */
export function skipOnInput(tl: gsap.core.Timeline) {
	const skip = () => tl.timeScale(5);
	window.addEventListener('pointerdown', skip, { passive: true });
	window.addEventListener('wheel', skip, { passive: true });
	window.addEventListener('keydown', skip);
	return () => {
		window.removeEventListener('pointerdown', skip);
		window.removeEventListener('wheel', skip);
		window.removeEventListener('keydown', skip);
	};
}
