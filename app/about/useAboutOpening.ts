import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import type { RefObject } from 'react';
import { markOpeningSeen, seenOpening, skipOnInput } from '~/scene/openings';
import { usePanelEntry } from '~/scene/PanelEntryContext';
import { prefersReducedMotion } from '~/ui/useReducedMotion';

gsap.registerPlugin(useGSAP);

const UNDEVELOPED = 'grayscale(1) brightness(2.1) contrast(0.55)';
const DEVELOPED = 'grayscale(0) brightness(1) contrast(1)';

/**
 * The sheet's photo frame flashes like a camera and the sheet flips over to show the real photo
 * developing, then turns back to the drawing. The bio unrolls, the facts stamp in and the
 * skyline pops up.
 */
export function useAboutOpening(
	root: RefObject<HTMLElement | null>,
	opening: RefObject<gsap.core.Timeline | null>,
) {
	const entry = usePanelEntry();

	useGSAP(
		() => {
			const el = root.current;
			const kind = entry.current;
			const q = <T extends Element>(selector: string) => el?.querySelector<T>(selector) ?? null;
			const card = q<HTMLElement>('[data-about-card]');
			const flash = q<SVGElement>('[data-head] [data-part="flash"]');
			const photo = q<HTMLElement>('[data-about-photo] img');
			const bio = q<HTMLElement>('[data-bio]');
			const facts = q<HTMLElement>('[data-facts]');
			const skyline = q<HTMLElement>('[data-skyline]');
			const pin = q<HTMLElement>('[data-pin]');
			const quotes = gsap.utils.toArray<HTMLElement>(el?.querySelectorAll('[data-quote]') ?? []);
			if (kind === 'static' || prefersReducedMotion() || !el || !card || !bio || !facts) return;

			const POP = kind === 'flight' ? 0.75 : 0.35;
			const paragraphs = gsap.utils.toArray<HTMLElement>(bio.children);
			const rows = gsap.utils.toArray<HTMLElement>(facts.querySelectorAll('[data-fact]'));
			const tl = gsap.timeline();
			opening.current = tl;

			if (seenOpening('about')) {
				tl.fromTo(
					[bio, facts],
					{ opacity: 0, y: 12 },
					{ opacity: 1, y: 0, duration: 0.3, ease: 'power2.out', stagger: 0.06 },
					POP,
				);
				return;
			}

			const icons = gsap.utils.toArray<SVGElement>(
				el.querySelectorAll(
					'[data-head] [data-part="pin"], [data-head] [data-part="star"], [data-head] [data-part="flag"], [data-head] [data-part="case"]',
				),
			);

			gsap.set(paragraphs, { opacity: 0, y: 8 });
			gsap.set(rows, { opacity: 0 });

			if (kind === 'flight') {
				tl.to(icons, { y: -6, duration: 0.14, ease: 'power2.out', stagger: 0.07 }, 0.15).to(
					icons,
					{ y: 0, duration: 0.3, ease: 'bounce.out', stagger: 0.07 },
					0.29,
				);
			}
			if (flash) {
				tl.to(flash, { opacity: 1, duration: 0.05 }, POP - 0.05).to(flash, { opacity: 0, duration: 0.45 }, POP);
			}

			const FLIP = POP + 0.25;
			tl.to(card, { rotationY: 180, duration: 0.6, ease: 'power2.inOut' }, FLIP);
			if (photo) {
				tl.fromTo(
					photo,
					{ filter: UNDEVELOPED },
					{ filter: DEVELOPED, duration: 1.3, ease: 'power1.out', clearProps: 'filter', immediateRender: false },
					FLIP + 0.3,
				);
			}
			tl.to(card, { rotationY: 0, duration: 0.6, ease: 'back.out(1.4)' }, FLIP + 2.2);

			// Unrolls like paper. The inset reaches past the edges so the hard shadow isn't clipped.
			tl.fromTo(
				bio,
				{ clipPath: 'inset(-10px -10px 100% -10px)' },
				{ clipPath: 'inset(-10px -10px -10px -10px)', duration: 0.6, ease: 'power2.inOut', clearProps: 'clipPath' },
				POP + 0.25,
			).to(paragraphs, { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out', stagger: 0.12 }, POP + 0.4);

			tl.fromTo(
				facts,
				{ clipPath: 'inset(-10px -10px 100% -10px)' },
				{ clipPath: 'inset(-10px -10px -10px -10px)', duration: 0.5, ease: 'power2.inOut', clearProps: 'clipPath' },
				POP + 0.55,
			).fromTo(
				rows,
				{ opacity: 0, scale: 1.35, rotation: -6, transformOrigin: '0% 50%' },
				{ opacity: 1, scale: 1, rotation: 0, duration: 0.35, ease: 'back.out(2.5)', stagger: 0.12 },
				POP + 0.75,
			);
			if (pin)
				tl.fromTo(pin, { y: -26, opacity: 0 }, { y: 0, opacity: 1, duration: 0.55, ease: 'bounce.out' }, POP + 0.9);
			if (skyline) {
				tl.fromTo(
					skyline,
					{ scaleY: 0, transformOrigin: '50% 100%' },
					{ scaleY: 1, duration: 0.6, ease: 'back.out(1.8)' },
					POP + 0.85,
				);
			}
			if (quotes.length) {
				tl.fromTo(
					quotes,
					{ opacity: 0, x: -24, rotation: -1.5 },
					{ opacity: 1, x: 0, rotation: 0, duration: 0.45, ease: 'back.out(1.6)', stagger: 0.12, clearProps: 'transform' },
					POP + 1.1,
				);
			}

			const stopSkipping = skipOnInput(tl);
			tl.eventCallback('onComplete', () => {
				markOpeningSeen('about');
				stopSkipping();
			});
			return stopSkipping;
		},
		{ scope: root },
	);
}
