import gsap from 'gsap';

/** Pivots in the Education art's 200×200 viewBox. */
export const TASSEL_KNOT = '63 23';
export const PEACE_WRIST = '134 169';
export const CAP_CENTRE = '105 27';

/**
 * The graduate crouches and throws his cap: it spins up out of the icon and lands back on his
 * head, the tassel swinging. Confetti, if any, bursts from the top of the throw.
 */
export function toss(tl: gsap.core.Timeline, head: Element, at: number) {
	const art = head.querySelector('svg');
	const cap = head.querySelector('[data-part="cap"]');
	const tassel = head.querySelector('[data-part="tassel"]');
	if (!art || !cap) return;
	const confetti = gsap.utils.toArray<HTMLElement>(head.querySelectorAll('[data-confetti] > *'));

	tl.to(art, { scaleY: 0.92, transformOrigin: '50% 100%', duration: 0.1, ease: 'power2.out' }, at)
		.to(art, { scaleY: 1, duration: 0.55, ease: 'elastic.out(1, 0.4)' }, at + 0.1)
		.to(cap, { x: 16, duration: 0.36, ease: 'sine.out', yoyo: true, repeat: 1 }, at + 0.08)
		.to(cap, { y: -40, duration: 0.36, ease: 'power2.out' }, at + 0.08)
		.fromTo(cap, { rotation: 0 }, { rotation: -360, svgOrigin: CAP_CENTRE, duration: 0.72, ease: 'none' }, at + 0.08)
		.to(cap, { y: 0, duration: 0.36, ease: 'power2.in' }, at + 0.44);
	if (tassel) {
		tl.fromTo(
			tassel,
			{ rotation: 35 },
			{ rotation: 0, svgOrigin: TASSEL_KNOT, duration: 0.9, ease: 'elastic.out(1.2, 0.3)', immediateRender: false },
			at + 0.8,
		);
	}

	confetti.forEach((piece) => {
		const t = at + 0.38 + gsap.utils.random(0, 0.08);
		const x = gsap.utils.random(-80, 80);
		tl.set(piece, { x: 0, y: 0, opacity: 1, rotation: gsap.utils.random(-90, 90) }, t)
			.to(piece, { x, duration: 1.1, ease: 'power1.out' }, t)
			.to(piece, { y: gsap.utils.random(-25, -10), duration: 0.25, ease: 'power2.out' }, t)
			.to(piece, { y: gsap.utils.random(110, 170), duration: 0.85, ease: 'power1.in' }, t + 0.25)
			.to(piece, { rotation: `+=${gsap.utils.random(180, 540)}`, duration: 1.1, ease: 'none' }, t)
			.to(piece, { opacity: 0, duration: 0.25 }, t + 0.85);
	});
}
