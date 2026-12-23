import gsap from 'gsap';

/** The pointer's tip, relative to its own box, so presses pivot there wherever it has moved. */
const TIP = '95% 5%';

/** The pointer presses down and springs back. */
export function click(tl: gsap.core.Timeline, cursor: Element, at: number) {
	tl.to(cursor, { scale: 0.8, transformOrigin: TIP, duration: 0.08, ease: 'power2.in' }, at).to(
		cursor,
		{ scale: 1, duration: 0.3, ease: 'back.out(3)' },
		at + 0.08,
	);
}

/** Moves and scales `element` so it covers `target`'s box, as tween vars from its own box. */
export function coverVars(element: Element, target: Element) {
	const from = element.getBoundingClientRect();
	const to = target.getBoundingClientRect();
	return {
		x: to.left - from.left,
		y: to.top - from.top,
		scaleX: to.width / from.width,
		scaleY: to.height / from.height,
		transformOrigin: '0 0',
	};
}

export const iconWindow = (root: Element | null) =>
	root?.closest('[data-panel]')?.querySelector('[data-head] [data-part="window"]') ?? null;

export const iconCursor = (root: Element | null) =>
	root?.closest('[data-panel]')?.querySelector('[data-head] [data-part="cursor"]') ?? null;

/**
 * A window's close button: the window shrinks into the hero icon's window, the icon's pointer
 * clicks it if it has one, and the window opens again. Returns null when there is no icon to aim at.
 */
export function closeIntoIcon(item: HTMLElement, onDone: () => void) {
	const target = iconWindow(item);
	if (!target) return null;
	const cursor = iconCursor(item);
	const tl = gsap.timeline({ onComplete: onDone });
	tl.to(item, { ...coverVars(item, target), duration: 0.4, ease: 'power3.in' })
		.set(item, { autoAlpha: 0 })
		.add('reopen', '+=0.45');
	if (cursor) click(tl, cursor, tl.labels.reopen - 0.1);
	tl.set(item, { autoAlpha: 1 }, 'reopen').to(
		item,
		{ x: 0, y: 0, scaleX: 1, scaleY: 1, duration: 0.55, ease: 'back.out(1.2)', clearProps: 'transform' },
		'reopen',
	);
	return tl;
}

/** Readable address for a project's title bar, e.g. luciehoca.art. */
export function addressOf(url: string) {
	const { host, pathname } = new URL(url);
	return (host + pathname).replace(/\/$/, '');
}
