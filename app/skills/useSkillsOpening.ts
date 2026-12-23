import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import type { RefObject } from 'react';
import { markOpeningSeen, seenOpening, skipOnInput } from '~/scene/openings';
import { usePanelEntry } from '~/scene/PanelEntryContext';
import { prefersReducedMotion } from '~/ui/useReducedMotion';
import { findHead, LID_CLOSED, pop, prepareHead, shut, slotOf } from './motion';

/**
 * The head snaps shut while it flies in, pops open and bursts the stickers into their cards.
 * Runs in a child layout effect, before Scene's entry moves anything, so slots measure final.
 */
export function useSkillsOpening(
	root: RefObject<HTMLElement | null>,
	opening: RefObject<gsap.core.Timeline | null>
) {
	const entry = usePanelEntry();

	useGSAP(
		() => {
			const kind = entry.current;
			const el = root.current;
			const head = el && findHead(el);
			if (kind === 'static' || prefersReducedMotion() || !el || !head) return;

			const chips = gsap.utils.toArray<HTMLElement>(el.querySelectorAll('[data-chip]'));
			const slots = chips.map(slotOf);
			const POP = kind === 'flight' ? 0.75 : 0.35;
			const tl = gsap.timeline();
			opening.current = tl;

			if (seenOpening('skills')) {
				tl.fromTo(
					chips,
					{ opacity: 0, scale: 0.6 },
					{ opacity: 1, scale: 1, duration: 0.3, ease: 'back.out(2)', stagger: 0.008 },
					POP
				);
				return;
			}

			prepareHead(head);
			slots.forEach((slot) => slot.setAttribute('data-away', ''));
			tl.set(chips, { opacity: 0 }, 0);
			if (kind === 'swap') {
				tl.set(head.lid, LID_CLOSED, 0).set(head.doodles, { scale: 0 }, 0);
			} else {
				shut(tl, head, 0.05);
			}
			pop(tl, head, chips, POP);

			const stopSkipping = skipOnInput(tl);
			tl.eventCallback('onComplete', () => {
				markOpeningSeen('skills');
				stopSkipping();
			});

			return () => {
				stopSkipping();
				slots.forEach((slot) => slot.removeAttribute('data-away'));
				opening.current = null;
			};
		},
		{ scope: root }
	);
}
