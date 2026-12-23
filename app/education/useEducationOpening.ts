import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import type { RefObject } from 'react';
import { markOpeningSeen, seenOpening, skipOnInput } from '~/scene/openings';
import { usePanelEntry } from '~/scene/PanelEntryContext';
import { prefersReducedMotion } from '~/ui/useReducedMotion';
import { toss } from './motion';

gsap.registerPlugin(useGSAP);

/** The inset reaches past the edges so the hard shadow isn't clipped. */
const ROLLED = 'inset(-10px 100% -10px -10px)';
const UNROLLED = 'inset(-10px -10px -10px -10px)';

/**
 * The graduate throws his cap. While it's in the air the school cards unroll like diplomas and
 * their dates stamp on like seals; the certificates drop in and tick themselves off.
 */
export function useEducationOpening(
	root: RefObject<HTMLElement | null>,
	opening: RefObject<gsap.core.Timeline | null>,
) {
	const entry = usePanelEntry();

	useGSAP(
		() => {
			const el = root.current;
			const kind = entry.current;
			const head = el?.querySelector('[data-head]');
			if (kind === 'static' || prefersReducedMotion() || !el || !head) return;

			const all = <T extends Element>(selector: string) => gsap.utils.toArray<T>(el.querySelectorAll(selector));
			const schools = all<HTMLElement>('[data-school]');
			const logos = all<HTMLElement>('[data-logo]');
			const periods = all<HTMLElement>('[data-period]');
			const certsTitle = all<HTMLElement>('[data-certs-title]');
			const certs = all<HTMLElement>('[data-cert]');
			const ticks = all<HTMLElement>('[data-tick]');
			const POP = kind === 'flight' ? 0.75 : 0.35;
			const tl = gsap.timeline();
			opening.current = tl;

			if (seenOpening('education')) {
				tl.fromTo(
					[...schools, ...certsTitle, ...certs],
					{ opacity: 0, y: 12 },
					{ opacity: 1, y: 0, duration: 0.3, ease: 'power2.out', stagger: 0.05 },
					POP,
				);
				return;
			}

			gsap.set([...logos, ...periods, ...ticks, ...certsTitle, ...certs], { opacity: 0 });

			toss(tl, head, POP - 0.2);

			schools.forEach((school, i) => {
				const at = POP + 0.25 + i * 0.2;
				tl.fromTo(
					school,
					{ clipPath: ROLLED },
					{ clipPath: UNROLLED, duration: 0.55, ease: 'power2.inOut', clearProps: 'clipPath' },
					at,
				);
				if (logos[i]) {
					tl.fromTo(
						logos[i],
						{ opacity: 0, scale: 0, rotation: -90 },
						{ opacity: 1, scale: 1, rotation: 0, duration: 0.5, ease: 'back.out(2)' },
						at + 0.1,
					);
				}
				if (periods[i]) {
					tl.fromTo(
						periods[i],
						{ opacity: 0, scale: 1.8, rotation: -14 },
						{ opacity: 1, scale: 1, rotation: -3, duration: 0.3, ease: 'back.out(2.5)' },
						at + 0.5,
					).to(periods[i], { rotation: 0, duration: 0.3, ease: 'power2.out', clearProps: 'transform' }, at + 0.9);
				}
			});

			const certsAt = POP + 0.35 + schools.length * 0.2;
			tl.to(certsTitle, { opacity: 1, duration: 0.3 }, certsAt);
			certs.forEach((cert, i) => {
				const at = certsAt + 0.1 + i * 0.12;
				tl.to(cert, { opacity: 1, duration: 0.06 }, at).fromTo(
					cert,
					{ y: -40, rotation: i % 2 ? 4 : -4 },
					{ y: 0, rotation: 0, duration: 0.55, ease: 'back.out(1.6)', clearProps: 'transform' },
					at,
				);
			});
			tl.fromTo(
				ticks,
				{ opacity: 0, scale: 0 },
				{ opacity: 1, scale: 1, duration: 0.3, ease: 'back.out(3)', stagger: 0.08 },
				certsAt + 0.5,
			);

			const stopSkipping = skipOnInput(tl);
			tl.eventCallback('onComplete', () => {
				markOpeningSeen('education');
				stopSkipping();
			});
			return stopSkipping;
		},
		{ scope: root },
	);
}
