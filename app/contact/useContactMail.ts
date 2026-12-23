import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { useRef, type RefObject } from 'react';
import { useCharacterApiRef } from '~/character/CharacterContext';
import { click } from '~/projects/motion';
import { markOpeningSeen, seenOpening, skipOnInput } from '~/scene/openings';
import { usePanelEntry } from '~/scene/PanelEntryContext';
import { prefersReducedMotion } from '~/ui/useReducedMotion';

gsap.registerPlugin(useGSAP);

/** The envelope's box and its flap's hinge in ContactArt's 200×200 viewBox. */
const ENVELOPE_BOX = '85 20.5 93 56';
const FLAP_HINGE = '131.5 21';

interface Box {
	left: number;
	top: number;
	width: number;
}

const partOf = (head: Element, name: string) => head.querySelector<SVGElement>(`[data-part="${name}"]`);

/**
 * A copy of the icon's envelope on the page body, so it can fly over everything, the character
 * included. Hidden until a flight shows it.
 */
function makeFlyer(head: Element) {
	const source = head.querySelector('svg');
	if (!source) return null;
	const art = source.cloneNode(true) as SVGSVGElement;
	art.querySelectorAll(':scope > :not([data-part="envelope"])').forEach((node) => node.remove());
	// Drop whatever the habit or a flight left on the parts it copied.
	art.querySelectorAll('[data-part]').forEach((node) => {
		node.removeAttribute('style');
		node.removeAttribute('transform');
	});
	art.setAttribute('viewBox', ENVELOPE_BOX);
	art.setAttribute('overflow', 'visible');
	const flyer = document.createElement('span');
	flyer.className = 'mail-flyer';
	flyer.setAttribute('aria-hidden', 'true');
	flyer.append(art);
	document.body.append(flyer);
	return flyer;
}

/** The pointer presses SEND, the speed lines stretch and the envelope leaves the icon for `to`. Returns the landing time. */
function send(tl: gsap.core.Timeline, head: Element, flyer: HTMLElement, at: number, to: Box) {
	const envelope = partOf(head, 'envelope');
	const cursor = partOf(head, 'cursor');
	const button = partOf(head, 'send');
	const lines = head.querySelectorAll('[data-part="lines"] > *');
	if (!envelope) return at;
	const from = envelope.getBoundingClientRect();
	const scale = to.width / from.width;
	const peak = Math.min(from.top, to.top) - 70;
	const leave = at + 0.15;
	const land = leave + 0.75;

	if (cursor) click(tl, cursor, at);
	if (button) {
		tl.to(button, { scale: 0.93, svgOrigin: '85 90', duration: 0.08, ease: 'power2.in' }, at).to(
			button,
			{ scale: 1, duration: 0.35, ease: 'back.out(3)' },
			at + 0.08,
		);
	}
	tl.fromTo(
		lines,
		{ scaleX: 1 },
		{ scaleX: 1.5, svgOrigin: '94 59', duration: 0.12, ease: 'power2.out', yoyo: true, repeat: 1, stagger: 0.04 },
		at + 0.05,
	)
		.set(envelope, { autoAlpha: 0 }, leave)
		.set(
			flyer,
			{
				autoAlpha: 1,
				x: from.left,
				y: from.top,
				width: from.width,
				height: from.height,
				scale: 1,
				rotation: 0,
				transformOrigin: '0 0',
			},
			leave,
		)
		.to(flyer, { x: to.left, scale, duration: 0.75, ease: 'power1.inOut' }, leave)
		.to(flyer, { y: peak, duration: 0.3, ease: 'power2.out' }, leave)
		.to(flyer, { y: to.top, duration: 0.45, ease: 'power2.in' }, leave + 0.3)
		.fromTo(
			flyer,
			{ rotation: -12 },
			{ rotation: 0, duration: 0.75, ease: 'sine.inOut', immediateRender: false },
			leave,
		);
	return land;
}

/** A fresh envelope pops back into the icon. */
function refill(tl: gsap.core.Timeline, head: Element, at: number) {
	const envelope = partOf(head, 'envelope');
	if (!envelope) return;
	// Not from 0 or with svgOrigin: GSAP can't place a fixed origin on a zero-size element and leaves it offset.
	tl.set(envelope, { autoAlpha: 1 }, at).fromTo(
		envelope,
		{ scale: 0.01, transformOrigin: '50% 50%' },
		{ scale: 1, duration: 0.45, ease: 'back.out(2)', immediateRender: false },
		at,
	);
}

/**
 * Opening: the icon sends its envelope to the letter, which grows out of it as the flap opens;
 * the links stamp on like postage and the location like a postmark. Clicking the icon afterwards
 * sends the character an envelope instead.
 */
export function useContactMail(root: RefObject<HTMLElement | null>) {
	const entry = usePanelEntry();
	const character = useCharacterApiRef();
	const flyer = useRef<HTMLElement | null>(null);
	const opening = useRef<gsap.core.Timeline | null>(null);
	const sending = useRef<gsap.core.Timeline | null>(null);

	const { contextSafe } = useGSAP(
		() => {
			const el = root.current;
			const head = el?.querySelector('[data-head]');
			if (!el || !head) return;
			const removeFlyer = () => {
				flyer.current?.remove();
				flyer.current = null;
			};
			const kind = entry.current;
			if (kind === 'static' || prefersReducedMotion()) return removeFlyer;

			const letter = el.querySelector<HTMLElement>('[data-letter]');
			const lines = gsap.utils.toArray<HTMLElement>(el.querySelectorAll('[data-letter] > *'));
			const stamps = gsap.utils.toArray<HTMLElement>(el.querySelectorAll('[data-stamp]'));
			const postmark = el.querySelector('[data-postmark]');
			const POP = kind === 'flight' ? 0.75 : 0.35;
			const tl = gsap.timeline();
			opening.current = tl;

			if (seenOpening('contact') || !letter) {
				tl.fromTo(
					[letter, ...stamps, postmark].filter(Boolean),
					{ opacity: 0, y: 12 },
					{ opacity: 1, y: 0, duration: 0.3, ease: 'power2.out', stagger: 0.06, clearProps: 'transform' },
					POP,
				);
				return removeFlyer;
			}

			flyer.current ??= makeFlyer(head);
			const paper = letter.getBoundingClientRect();
			const width = Math.min(150, paper.width * 0.45);
			const to = { left: paper.left + paper.width / 2 - width / 2, top: paper.top + 8, width };

			gsap.set(letter, { autoAlpha: 0 });
			gsap.set(lines, { opacity: 0 });
			gsap.set([...stamps, postmark], { autoAlpha: 0 });

			if (flyer.current) {
				const land = send(tl, head, flyer.current, POP - 0.1, to);
				const flap = flyer.current.querySelector('[data-part="flap"]');
				if (flap) {
					tl.fromTo(
						flap,
						{ scaleY: 1 },
						{ scaleY: -1, svgOrigin: FLAP_HINGE, duration: 0.25, ease: 'power2.in', immediateRender: false },
						land,
					);
				}
				const envelopeHeight = (width * 56) / 93;
				tl.set(letter, { autoAlpha: 1 }, land + 0.2)
					.fromTo(
						letter,
						{
							x: to.left - paper.left,
							y: to.top - paper.top,
							scaleX: width / paper.width,
							scaleY: envelopeHeight / paper.height,
							transformOrigin: '0 0',
						},
						{
							x: 0,
							y: 0,
							scaleX: 1,
							scaleY: 1,
							duration: 0.55,
							ease: 'back.out(1.2)',
							clearProps: 'transform',
							immediateRender: false,
						},
						land + 0.2,
					)
					.to(flyer.current, { y: `+=${40}`, autoAlpha: 0, duration: 0.3, ease: 'power2.in' }, land + 0.3)
					.set(flap ?? [], { clearProps: 'transform' }, land + 0.6);
				refill(tl, head, land + 0.4);

				tl.to(lines, { opacity: 1, duration: 0.3, ease: 'power2.out', stagger: 0.08 }, land + 0.55).fromTo(
					stamps,
					{ autoAlpha: 0, scale: 1.4, rotation: -8 },
					{
						autoAlpha: 1,
						scale: 1,
						rotation: 0,
						duration: 0.35,
						ease: 'back.out(2.5)',
						stagger: 0.15,
						clearProps: 'transform',
					},
					land + 0.75,
				);
				if (postmark) {
					tl.fromTo(
						postmark,
						{ autoAlpha: 0, scale: 1.6, rotation: 12 },
						{ autoAlpha: 1, scale: 1, rotation: 0, duration: 0.3, ease: 'back.out(3)', clearProps: 'transform' },
						land + 1.1,
					);
				}
			}

			const stopSkipping = skipOnInput(tl);
			tl.eventCallback('onComplete', () => {
				markOpeningSeen('contact');
				stopSkipping();
			});
			return () => {
				stopSkipping();
				removeFlyer();
			};
		},
		{ scope: root },
	);

	const sendToCharacter = contextSafe(() => {
		const head = root.current?.querySelector('[data-head]');
		const target = document.querySelector('[data-character] .character-art');
		if (!head || sending.current?.isActive()) return;
		opening.current?.progress(1);
		if (prefersReducedMotion() || !target) {
			character.current?.say('mail');
			return;
		}
		flyer.current ??= makeFlyer(head);
		if (!flyer.current) return;

		const box = target.getBoundingClientRect();
		const width = Math.min(70, box.width * 0.4);
		const to = { left: box.left + box.width / 2 - width / 2, top: box.top + box.height * 0.45, width };
		const tl = gsap.timeline();
		sending.current = tl;
		const land = send(tl, head, flyer.current, 0, to);
		tl.call(() => character.current?.say('mail'), [], land)
			.to(
				flyer.current,
				{
					scale: (_, el) => Number(gsap.getProperty(el, 'scale')) * 0.3,
					autoAlpha: 0,
					duration: 0.25,
					ease: 'power2.in',
				},
				land,
			)
			.set(flyer.current, { clearProps: 'transform' }, land + 0.25);
		refill(tl, head, land + 0.15);
	});

	return { send: sendToCharacter, opening };
}
