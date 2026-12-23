import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import type { RefObject } from 'react';
import { markOpeningSeen, seenOpening, skipOnInput } from '~/scene/openings';
import { usePanelEntry } from '~/scene/PanelEntryContext';
import { prefersReducedMotion } from '~/ui/useReducedMotion';
import { click, coverVars } from './motion';

gsap.registerPlugin(useGSAP);

/**
 * The icon's pointer clicks its window and each project opens out of it as a browser window.
 * Each one loads: the bar in its title fills, placeholder lines show, then the real page.
 */
export function useProjectsOpening(root: RefObject<HTMLElement | null>) {
	const entry = usePanelEntry();

	useGSAP(
		() => {
			const el = root.current;
			const kind = entry.current;
			const source = el?.querySelector('[data-head] [data-part="window"]');
			const cursor = el?.querySelector('[data-head] [data-part="cursor"]');
			if (kind === 'static' || prefersReducedMotion() || !el || !source) return;

			const windows = gsap.utils.toArray<HTMLElement>(el.querySelectorAll('[data-project]'));
			const POP = kind === 'flight' ? 0.75 : 0.35;
			const tl = gsap.timeline();

			if (seenOpening('projects')) {
				tl.fromTo(
					windows,
					{ opacity: 0, y: 12 },
					{ opacity: 1, y: 0, duration: 0.3, ease: 'power2.out', stagger: 0.06, clearProps: 'transform' },
					POP,
				);
				return;
			}

			// Measured before Scene's entry transforms anything, so every box is final.
			const starts = windows.map((win) => coverVars(win, source));
			gsap.set(windows, { autoAlpha: 0 });

			if (cursor) click(tl, cursor, POP - 0.12);

			windows.forEach((win, i) => {
				const at = POP + i * 0.14;
				const bar = win.querySelector('[data-load]');
				const skeleton = win.querySelector('[data-skeleton]');
				const content = gsap.utils.toArray<HTMLElement>(win.querySelectorAll('[data-content] > *'));

				gsap.set(content, { opacity: 0 });
				if (skeleton) gsap.set(skeleton, { visibility: 'visible' });

				tl.set(win, { autoAlpha: 1 }, at).fromTo(
					win,
					starts[i],
					{
						x: 0,
						y: 0,
						scaleX: 1,
						scaleY: 1,
						duration: 0.55,
						ease: 'back.out(1.1)',
						clearProps: 'transform',
						immediateRender: false,
					},
					at,
				);
				if (bar) {
					tl.fromTo(
						bar,
						{ scaleX: 0, opacity: 1 },
						{ scaleX: 1, duration: 0.55, ease: 'power1.inOut', immediateRender: false },
						at + 0.4,
					).set(bar, { clearProps: 'all' }, at + 0.95);
				}
				if (skeleton) tl.set(skeleton, { clearProps: 'visibility' }, at + 0.95);
				tl.fromTo(
					content,
					{ opacity: 0, y: 6 },
					{ opacity: 1, y: 0, duration: 0.3, ease: 'power2.out', stagger: 0.06, clearProps: 'all' },
					at + 0.95,
				);
			});

			const stopSkipping = skipOnInput(tl);
			tl.eventCallback('onComplete', () => {
				markOpeningSeen('projects');
				stopSkipping();
			});
			return stopSkipping;
		},
		{ scope: root },
	);
}
