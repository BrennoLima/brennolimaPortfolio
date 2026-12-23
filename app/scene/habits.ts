import gsap from 'gsap';
import { PEACE_WRIST, TASSEL_KNOT } from '~/education/motion';
import { click } from '~/projects/motion';
import type { SectionId } from '~/section-ids';

/**
 * Each icon's own idle loop. Only inner `data-part` groups move; the outer `[data-doodle]`
 * groups are left free for the section openings to scale.
 */
export const habits: Partial<Record<SectionId, (root: Element) => void>> = {
	about(root) {
		// The four little icons on the sheet hop in turn, and the star spins on its own now and then.
		const icons = ['pin', 'star', 'flag', 'case']
			.map((name) => root.querySelector<SVGElement>(`[data-part="${name}"]`))
			.filter((icon): icon is SVGElement => icon !== null);
		if (!icons.length) return;
		gsap
			.timeline({ repeat: -1, repeatDelay: 3, delay: 1.5 })
			.to(icons, { y: -4, duration: 0.18, ease: 'power2.out', stagger: 0.15 })
			.to(icons, { y: 0, duration: 0.4, ease: 'bounce.out', stagger: 0.15 }, 0.18);
		const star = root.querySelector('[data-part="star"]');
		if (star) {
			gsap.to(star, {
				rotation: 360,
				transformOrigin: '50% 50%',
				duration: 0.8,
				ease: 'back.inOut(1.6)',
				repeat: -1,
				repeatDelay: 6,
				delay: 4,
			});
		}
	},
	education(root) {
		// The tassel sways, and now and then the peace sign gives a little wave.
		const tassel = root.querySelector('[data-part="tassel"]');
		const peace = root.querySelector('[data-part="peace"]');
		if (tassel) {
			gsap.fromTo(
				tassel,
				{ rotation: -6 },
				{ rotation: 6, svgOrigin: TASSEL_KNOT, duration: 1.6, ease: 'sine.inOut', yoyo: true, repeat: -1 },
			);
		}
		if (peace) {
			gsap
				.timeline({ repeat: -1, repeatDelay: 4, delay: 2.5 })
				.to(peace, { rotation: -14, svgOrigin: PEACE_WRIST, duration: 0.12, ease: 'power2.out' })
				.to(peace, { rotation: 10, duration: 0.16, ease: 'sine.inOut' })
				.to(peace, { rotation: -8, duration: 0.14, ease: 'sine.inOut' })
				.to(peace, { rotation: 0, duration: 0.35, ease: 'back.out(3)' });
		}
	},
	projects(root) {
		// The pointer drifts over to the round button and clicks it; now and then the window's dots blink in turn.
		const cursor = root.querySelector('[data-part="cursor"]');
		const button = root.querySelector('[data-part="circle-a"]');
		const dots = root.querySelectorAll('[data-part="dot"]');
		if (cursor && button) {
			const tl = gsap.timeline({ repeat: -1, repeatDelay: 3.5, delay: 2.5 });
			tl.to(cursor, { x: 11, y: -2, duration: 0.6, ease: 'power2.inOut' });
			click(tl, cursor, 0.65);
			tl.to(button, { scale: 0.85, transformOrigin: '50% 50%', duration: 0.08, ease: 'power2.in' }, 0.65)
				.to(button, { scale: 1, duration: 0.45, ease: 'back.out(4)' }, 0.73)
				.to(cursor, { x: 0, y: 0, duration: 0.8, ease: 'power2.inOut' }, 1.4);
		}
		if (dots.length) {
			gsap
				.timeline({ repeat: -1, repeatDelay: 5, delay: 4 })
				.to(dots, { scale: 1.45, transformOrigin: '50% 50%', duration: 0.12, ease: 'power2.out', stagger: 0.1 })
				.to(dots, { scale: 1, duration: 0.3, ease: 'back.out(3)', stagger: 0.1 }, 0.12);
		}
	},
	contact(root) {
		// The envelope bobs as if it can't wait to go, and now and then its @ spins.
		const envelope = root.querySelector('[data-part="envelope"]');
		const at = root.querySelector('[data-part="at"]');
		if (envelope) gsap.to(envelope, { y: -3, duration: 1.4, ease: 'sine.inOut', yoyo: true, repeat: -1 });
		if (at) {
			gsap.to(at, {
				rotation: 360,
				transformOrigin: '50% 50%',
				duration: 0.7,
				ease: 'back.inOut(1.6)',
				repeat: -1,
				repeatDelay: 5,
				delay: 3,
			});
		}
	},
	work(root) {
		// The slash in the window's </> blinks like a caret, and now and then the brackets twitch.
		const glyph = gsap.utils.toArray<SVGElement>(root.querySelectorAll('[data-part="glyph"] > path'));
		if (glyph.length !== 3) return;
		const [open, slash, close] = glyph;
		gsap.to(slash, { opacity: 0, duration: 0.01, yoyo: true, repeat: -1, repeatDelay: 0.55 });
		const twitch = gsap.timeline({ repeat: -1, repeatDelay: 5, delay: 3 });
		twitch
			.to(open, { x: -1.5, duration: 0.12, ease: 'power2.out' })
			.to(close, { x: 1.5, duration: 0.12, ease: 'power2.out' }, '<')
			.to([open, close], { x: 0, duration: 0.4, ease: 'back.out(3)' });
	},
	skills(root) {
		const part = (name: string) => root.querySelector<SVGElement>(`[data-part="${name}"]`);
		const gear = part('gear');
		const electron = part('electron');
		const glow = part('bulb-glow');
		const letter = part('letter');
		const pi = part('pi');
		const sparks = root.querySelectorAll('[data-part="sparks"] > *');

		if (gear) gsap.to(gear, { rotation: 360, svgOrigin: '79.8 37.9', duration: 9, ease: 'none', repeat: -1 });

		if (electron) {
			const orbit = { a: 0 };
			gsap.to(orbit, {
				a: Math.PI * 2,
				duration: 2.4,
				ease: 'none',
				repeat: -1,
				onUpdate() {
					electron.setAttribute('cx', (150.4 + 7.4 * Math.sin(orbit.a)).toFixed(2));
					electron.setAttribute('cy', (21.6 - 18.3 * Math.cos(orbit.a)).toFixed(2));
				},
			});
		}

		if (glow) {
			const flicker = gsap.timeline({ repeat: -1, repeatDelay: gsap.utils.random(4, 7), delay: 2 });
			flicker
				.to(glow, { opacity: 0.9, duration: 0.08 })
				.to(glow, { opacity: 0.3, duration: 0.06 })
				.to(glow, { opacity: 0.9, duration: 0.08 })
				.to(glow, { opacity: 0, duration: 0.38 });
			flicker.eventCallback('onRepeat', () => flicker.repeatDelay(gsap.utils.random(4, 7)));
		}

		if (letter) gsap.to(letter, { x: 2, y: -2, duration: 3.1, ease: 'sine.inOut', yoyo: true, repeat: -1 });
		if (pi) gsap.to(pi, { x: -2, y: 2, duration: 3.8, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 0.7 });

		if (sparks.length) {
			gsap.fromTo(
				sparks,
				{ opacity: 1 },
				{
					opacity: 0.4,
					duration: 0.7,
					ease: 'sine.inOut',
					yoyo: true,
					repeat: -1,
					stagger: { each: 0.3, from: 'random' },
				},
			);
		}
	},
};
