import gsap from 'gsap';

/** Geometry in SkillsArt's 200x200 viewBox. */
export const LID_HINGE = '83.87 67.48';
export const LID_CLOSED = { rotation: 143.4, scale: 1.14 };
export const DOODLE_ORIGIN = '115.8 66';

export interface Head {
	wrap: HTMLElement;
	lid: SVGElement;
	doodles: SVGElement[];
	opening: SVGElement;
	glow: SVGElement | null;
}

export function findHead(root: Element): Head | null {
	const wrap = root.querySelector<HTMLElement>('[data-head]');
	const lid = wrap?.querySelector<SVGElement>('[data-part="lid"]');
	const opening = wrap?.querySelector<SVGElement>('[data-part="opening"]');
	if (!wrap || !lid || !opening) return null;
	return {
		wrap,
		lid,
		opening,
		doodles: gsap.utils.toArray<SVGElement>(wrap.querySelectorAll('[data-doodle]')),
		glow: wrap.querySelector<SVGElement>('[data-part="bulb-glow"]'),
	};
}

export function prepareHead(head: Head) {
	gsap.set(head.lid, { svgOrigin: LID_HINGE });
	gsap.set(head.doodles, { svgOrigin: DOODLE_ORIGIN });
}

export const slotOf = (chip: Element) => chip.closest('[data-slot]')!;

const centre = (element: Element) => {
	const box = element.getBoundingClientRect();
	return { x: box.left + box.width / 2, y: box.top + box.height / 2 };
};

/** Shoot stickers out of the opening and land them in their slots. Measures when called. */
export function burst(tl: gsap.core.Timeline, chips: HTMLElement[], start: number, opening: Element) {
	const mouth = centre(opening);
	chips.forEach((chip, i) => {
		const home = centre(slotOf(chip));
		const dx = mouth.x - home.x;
		const dy = mouth.y - home.y;
		const t = start + i * 0.016;
		const peak = Math.min(dy, 0) - gsap.utils.random(40, 110);
		tl.set(chip, { x: dx, y: dy, scale: 0.3, rotation: gsap.utils.random(-60, 60), opacity: 1 }, t)
			.to(chip, { x: 0, duration: 0.6, ease: 'power1.out' }, t)
			.to(chip, { scale: 1, rotation: 0, duration: 0.45 }, t)
			.to(chip, { y: peak, duration: 0.24, ease: 'power2.out' }, t)
			.to(chip, { y: 0, duration: 0.36, ease: 'power2.in' }, t + 0.24)
			.fromTo(
				chip,
				{ scaleX: 1.18, scaleY: 0.8 },
				{ scaleX: 1, scaleY: 1, duration: 0.3, ease: 'elastic.out(1, 0.5)', immediateRender: false },
				t + 0.6
			)
			.call(() => slotOf(chip).removeAttribute('data-away'), [], t + 0.6);
	});
}

/** The lid rattles shut-side, then springs open while the doodles return and the stickers burst. */
export function pop(tl: gsap.core.Timeline, head: Head, chips: HTMLElement[], at: number) {
	tl.to(head.lid, { rotation: 136, duration: 0.035, ease: 'sine.inOut' }, at - 0.14)
		.to(head.lid, { rotation: LID_CLOSED.rotation, duration: 0.035, ease: 'sine.inOut' }, at - 0.105)
		.to(head.lid, { rotation: 136, duration: 0.035, ease: 'sine.inOut' }, at - 0.07)
		.to(head.lid, { rotation: LID_CLOSED.rotation, duration: 0.035, ease: 'sine.inOut' }, at - 0.035)
		.to(head.lid, { rotation: 0, scale: 1, duration: 0.4, ease: 'back.out(2.2)' }, at)
		.to(head.wrap, { scaleY: 0.93, transformOrigin: '50% 100%', duration: 0.08, ease: 'power2.out' }, at)
		.to(head.wrap, { scaleY: 1, duration: 0.5, ease: 'elastic.out(1, 0.4)' }, at + 0.08)
		.to(head.doodles, { scale: 1, duration: 0.5, ease: 'back.out(2)', stagger: 0.03 }, at + 0.05);
	burst(tl, chips, at + 0.08, head.opening);
}

/** Doodles shrink into the head and the lid swings shut over it. */
export function shut(tl: gsap.core.Timeline, head: Head, at: number) {
	tl.to(head.doodles, { scale: 0, duration: 0.28, ease: 'power2.in', stagger: 0.02 }, at).to(
		head.lid,
		{ ...LID_CLOSED, duration: 0.22, ease: 'power3.in' },
		at + 0.15
	);
}

/** A sticker arcs from wherever it is into the opening and vanishes. Measures when called. */
export function swallow(tl: gsap.core.Timeline, chip: HTMLElement, opening: Element, at: number) {
	const mouth = centre(opening);
	const now = centre(chip);
	const x = Number(gsap.getProperty(chip, 'x'));
	const y = Number(gsap.getProperty(chip, 'y'));
	const toY = y + mouth.y - now.y;
	tl.to(chip, { x: x + mouth.x - now.x, duration: 0.35, ease: 'power1.in' }, at)
		.to(chip, { y: Math.min(y, toY) - 40, duration: 0.14, ease: 'power2.out' }, at)
		.to(chip, { y: toY, duration: 0.21, ease: 'power2.in' }, at + 0.14)
		.to(chip, { scale: 0.3, rotation: gsap.utils.random(-90, 90), duration: 0.35, ease: 'power1.in' }, at)
		.to(chip, { opacity: 0, duration: 0.08 }, at + 0.27);
}

/** Two quick bites, with the bulb lighting up. */
export function chomp(tl: gsap.core.Timeline, head: Head, at: number) {
	tl.to(head.lid, { rotation: 110, duration: 0.1, ease: 'power2.in' }, at)
		.to(head.lid, { rotation: 0, duration: 0.1, ease: 'power2.out' }, at + 0.1)
		.to(head.lid, { rotation: 110, duration: 0.1, ease: 'power2.in' }, at + 0.2)
		.to(head.lid, { rotation: 0, duration: 0.1, ease: 'power2.out' }, at + 0.3);
	if (head.glow) {
		tl.to(head.glow, { opacity: 0.95, duration: 0.08, overwrite: 'auto' }, at + 0.1).to(
			head.glow,
			{ opacity: 0, duration: 0.25 },
			at + 0.7
		);
	}
}
