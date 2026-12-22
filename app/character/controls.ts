import gsap from 'gsap';
import { lines } from '~/content';
import type { View } from '~/scene/view';
import { prefersReducedMotion } from '~/ui/useReducedMotion';

export interface CharacterControls {
	setPose(pose: View): void;
	poke(): void;
	lookAt(element: Element | null): void;
	destroy(): void;
}

type Vec = { x: number; y: number };

const IDLE_SECONDS = 25;
const LOGO_FILL = '#B5B5B5';
const clamp = gsap.utils.clamp(-1, 1);
const random = gsap.utils.random;

/**
 * Drives the character's SVG parts (see `data-part` in BrennoArt).
 * Gaze priority: dozing > element passed to lookAt > pose lock > pointer > idle glance.
 */
export function createCharacterControls(root: HTMLElement): CharacterControls {
	const part = (name: string) => root.querySelector<SVGGElement>(`[data-part="${name}"]`)!;
	const all = (selector: string) => gsap.utils.toArray<SVGElement>(root.querySelectorAll(selector));

	const figure = part('figure');
	const upper = part('upper-body');
	const head = part('head');
	const features = part('features');
	const eyes = all('[data-part="eye-left"], [data-part="eye-right"]');
	const brows = part('brows');
	const browL = part('brow-left');
	const browR = part('brow-right');
	const smile = part('mouth-smile');
	const mouthOpen = part('mouth-open');
	const glow = part('screen-glow');
	const logo = root.querySelector<SVGPathElement>('[data-part="laptop-logo"] path')!;
	const armL = part('arm-left');
	const armR = part('arm-right');
	const glyphs = all('[data-part="glyphs"] text');
	const thought = part('thought');
	const thoughtDots = all('[data-part="thought"] circle');
	const zzz = all('[data-part="zzz"] text');
	const question = part('question');
	const bubble = root.querySelector<HTMLElement>('[data-bubble]')!;
	const bubbleText = root.querySelector<HTMLElement>('[data-bubble-text]')!;

	const animated = [
		figure, upper, head, features, ...eyes, brows, browL, browR, smile, mouthOpen, glow, logo,
		armL, armR, ...glyphs, thought, ...thoughtDots, ...zzz, question, bubble,
	];

	gsap.set(head, { svgOrigin: '182 140' });
	gsap.set(figure, { svgOrigin: '186 440' });
	gsap.set([...eyes, browL, browR, mouthOpen, ...thoughtDots], { transformOrigin: '50% 50%' });
	gsap.set(mouthOpen, { scaleY: 0.6 });

	// ---------- gaze ----------
	const eyesX = gsap.quickTo(eyes, 'x', { duration: 0.3, ease: 'power3' });
	const eyesY = gsap.quickTo(eyes, 'y', { duration: 0.3, ease: 'power3' });
	const featuresX = gsap.quickTo(features, 'x', { duration: 0.5, ease: 'power3' });
	const featuresY = gsap.quickTo(features, 'y', { duration: 0.5, ease: 'power3' });
	const headTilt = gsap.quickTo(head, 'rotation', { duration: 0.7, ease: 'power2' });

	let pointer: Vec | null = null;
	let target: Element | null = null;
	let lock: Vec | null = null;
	let glance: Vec | null = null;
	let dozing = false;
	let frame = 0;

	const toward = (point: Vec): Vec => {
		const box = head.getBoundingClientRect();
		return {
			x: clamp((point.x - (box.left + box.width / 2)) / (window.innerWidth * 0.35)),
			y: clamp((point.y - (box.top + box.height * 0.55)) / (window.innerHeight * 0.35)),
		};
	};

	const center = (element: Element): Vec => {
		const box = element.getBoundingClientRect();
		return { x: box.left + box.width / 2, y: box.top + box.height / 2 };
	};

	const gaze = (): Vec => {
		if (dozing) return { x: 0, y: 0.7 };
		if (target?.isConnected) return toward(center(target));
		if (lock) return lock;
		if (pointer) return toward(pointer);
		return glance ?? { x: 0, y: 0 };
	};

	const applyGaze = () => {
		frame = 0;
		const { x, y } = gaze();
		eyesX(x * 3.6);
		eyesY(y * 3.2);
		featuresX(x * 4);
		featuresY(y * 3.5);
		headTilt(x * 5 + (dozing ? 9 : 0));
	};

	const scheduleGaze = () => {
		if (!frame) frame = requestAnimationFrame(applyGaze);
	};

	const glanceTick = () => {
		if (!pointer) {
			glance = Math.random() < 0.35 ? null : { x: random(-0.8, 0.8), y: random(-0.5, 0.4) };
			scheduleGaze();
		}
		gsap.delayedCall(random(2.5, 5), glanceTick);
	};

	// ---------- blinking and breathing ----------
	const blink = () => {
		if (!dozing) {
			const tl = gsap.timeline();
			tl.to(eyes, { scaleY: 0.1, duration: 0.07, ease: 'power2.in' }).to(eyes, {
				scaleY: 1,
				duration: 0.12,
				ease: 'power2.out',
			});
			if (Math.random() < 0.2) {
				tl.to(eyes, { scaleY: 0.1, duration: 0.07 }).to(eyes, { scaleY: 1, duration: 0.12 });
			}
		}
		gsap.delayedCall(random(2, 5.5), blink);
	};

	const breath = prefersReducedMotion()
		? null
		: gsap.to([upper, head], { y: -1.8, duration: 2.4, ease: 'sine.inOut', yoyo: true, repeat: -1 });

	// ---------- speech ----------
	let bubbleTl: gsap.core.Timeline | null = null;
	let lastLine = '';

	const pick = (key: keyof typeof lines) => {
		const options = lines[key].filter((line) => line !== lastLine);
		lastLine = options.length ? options[Math.floor(Math.random() * options.length)] : lines[key][0];
		return lastLine;
	};

	const talk = (text: string) => {
		const syllables = Math.min(8, Math.max(2, Math.round(text.length / 8)));
		return gsap
			.timeline({ repeat: syllables * 2 - 1, yoyo: true })
			.to(mouthOpen, { opacity: 1, scaleY: 1, duration: 0.09 })
			.to(smile, { opacity: 0, duration: 0.09 }, 0);
	};

	const say = (text: string, delay = 0) => {
		bubbleTl?.kill();
		const reduce = prefersReducedMotion();
		bubbleTl = gsap
			.timeline({ delay })
			.call(() => {
				bubbleText.textContent = text;
			})
			.fromTo(
				bubble,
				{ autoAlpha: 0, scale: reduce ? 1 : 0.6, y: reduce ? 0 : 8 },
				{ autoAlpha: 1, scale: 1, y: 0, duration: 0.35, ease: 'back.out(2)' }
			)
			.add(talk(text), 0)
			.to(bubble, { autoAlpha: 0, duration: 0.3 }, `+=${Math.min(6, 2.5 + text.length / 18)}`);
	};

	const hush = () => {
		bubbleTl?.kill();
		gsap.to(bubble, { autoAlpha: 0, duration: 0.2 });
		gsap.set(mouthOpen, { opacity: 0, scaleY: 0.6 });
		gsap.set(smile, { opacity: 1 });
	};

	// ---------- small reactions ----------
	const hop = (height: number) => {
		if (prefersReducedMotion()) return;
		gsap
			.timeline()
			.to(figure, { y: -height, duration: 0.18, ease: 'power2.out', overwrite: 'auto' })
			.to(figure, { y: 0, duration: 0.5, ease: 'bounce.out' });
	};

	const raiseBrows = () => {
		gsap
			.timeline()
			.to(brows, { y: -5, duration: 0.12, overwrite: 'auto' })
			.to(brows, { y: target ? -2.5 : 0, duration: 0.4, delay: 0.5 });
	};

	// ---------- poses ----------
	let poseTl: gsap.core.Timeline | null = null;

	const resetPose = () => {
		poseTl?.kill();
		poseTl = null;
		lock = null;
		gsap.killTweensOf([glow, logo, ...glyphs, thought, ...thoughtDots, question, armL, armR, browL, browR]);
		gsap.to(glow, { opacity: 0, duration: 0.4 });
		gsap.to(logo, { fill: LOGO_FILL, duration: 0.4 });
		gsap.set(glyphs, { opacity: 0 });
		gsap.to([thought, question], { opacity: 0, duration: 0.3 });
		gsap.to([armL, armR], { y: 0, duration: 0.2 });
		gsap.to([browL, browR], { y: 0, duration: 0.3 });
	};

	const glyphLoop = (glyph: SVGElement) => {
		const side = Number(glyph.getAttribute('x')) >= 185 ? 1 : -1;
		return gsap
			.timeline({ repeat: -1, repeatDelay: random(0.2, 0.8) })
			.fromTo(
				glyph,
				{ x: 0, y: 0, opacity: 0, scale: 0.6, transformOrigin: '50% 50%' },
				{ x: side * random(60, 130), y: random(-200, -150), scale: 1.15, duration: 2.4, ease: 'sine.out' }
			)
			.to(glyph, { opacity: 1, duration: 0.35 }, 0)
			.to(glyph, { opacity: 0, duration: 0.6 }, 1.8);
	};

	const setPose = (pose: View) => {
		resetPose();
		const reduce = prefersReducedMotion();
		const tl = gsap.timeline({ delay: 0.5 });
		poseTl = tl;

		switch (pose) {
			case 'about':
				lock = { x: 0, y: 0.05 };
				tl.to(brows, { y: -3, duration: 0.2 }).to(brows, { y: 0, duration: 0.4, delay: 0.4 });
				break;
			case 'skills':
				tl.to(glow, { opacity: 0.85, duration: 0.6 }).to(logo, { fill: '#FFE7A3', duration: 0.6 }, 0);
				if (!reduce) {
					tl.to(glow, { opacity: 0.5, duration: 1.2, yoyo: true, repeat: -1, ease: 'sine.inOut' });
					glyphs.forEach((glyph, i) => tl.add(glyphLoop(glyph), 0.2 + i * 0.45));
				}
				break;
			case 'work':
				lock = { x: -0.05, y: 1 };
				tl.to(glow, { opacity: 0.4, duration: 0.6 });
				if (!reduce) {
					tl.to(armL, { y: -2.2, duration: 0.11, yoyo: true, repeat: -1, repeatDelay: 0.05 }, 0);
					tl.to(armR, { y: -2.2, duration: 0.11, yoyo: true, repeat: -1, repeatDelay: 0.08 }, 0.07);
				}
				break;
			case 'education':
				lock = { x: 0.55, y: -0.9 };
				tl.to([browL, browR], { y: -3, duration: 0.3 }).set(thought, { opacity: 1 });
				if (reduce) {
					tl.set(thoughtDots, { opacity: 1 });
				} else {
					tl.add(
						gsap
							.timeline({ repeat: -1, repeatDelay: 0.6 })
							.fromTo(thoughtDots, { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, duration: 0.3, stagger: 0.3 })
							.to(thoughtDots, { opacity: 0, duration: 0.3 }, '+=1.2')
					);
				}
				break;
			case 'contact':
				lock = { x: 0, y: 0 };
				tl.to([browL, browR], { y: -2.5, duration: 0.3 });
				if (!reduce) {
					tl.add(
						gsap
							.timeline({ repeat: -1, repeatDelay: 2.5 })
							.to(figure, { y: -12, duration: 0.18, ease: 'power2.out' })
							.to(figure, { y: 0, duration: 0.5, ease: 'bounce.out' })
					);
				}
				break;
			case 'missing':
				lock = { x: -0.35, y: -0.4 };
				tl.to(question, { opacity: 1, duration: 0.3 })
					.to(browL, { y: -4, duration: 0.3 }, 0)
					.to(browR, { y: 1.5, duration: 0.3 }, 0);
				if (!reduce) {
					tl.to(question, { rotation: 12, transformOrigin: '50% 100%', duration: 0.6, yoyo: true, repeat: -1, ease: 'sine.inOut' });
				}
				break;
		}

		if (dozing) tl.pause();
		scheduleGaze();
		if (!dozing) say(pick(pose), 0.8);
	};

	// ---------- dozing ----------
	let dozeTl: gsap.core.Timeline | null = null;

	const doze = () => {
		if (dozing) return;
		dozing = true;
		hush();
		poseTl?.pause();
		dozeTl = gsap
			.timeline()
			.to(eyes, { scaleY: 0.12, duration: 0.6, ease: 'power2.inOut', overwrite: 'auto' })
			.to(brows, { y: 1.5, duration: 0.6 }, 0);
		if (prefersReducedMotion()) {
			dozeTl.set(zzz, { opacity: 1 });
		} else {
			dozeTl.add(
				gsap
					.timeline({ repeat: -1 })
					.fromTo(zzz, { opacity: 0, x: 0, y: 10 }, { opacity: 1, x: 6, y: -6, duration: 0.8, stagger: 0.5, ease: 'sine.out' })
					.to(zzz, { opacity: 0, duration: 0.6, stagger: 0.5 }, 1.2),
				0.4
			);
		}
		scheduleGaze();
	};

	const wake = () => {
		if (!dozing) return;
		dozing = false;
		dozeTl?.kill();
		gsap.to(zzz, { opacity: 0, duration: 0.2 });
		gsap.to(eyes, { scaleY: 1, duration: 0.15 });
		raiseBrows();
		hop(10);
		poseTl?.resume();
		scheduleGaze();
		say(pick('wake'));
	};

	const idle = gsap.delayedCall(IDLE_SECONDS, doze);

	const activity = () => {
		if (dozing) wake();
		idle.restart(true);
	};

	// ---------- input ----------
	let touchRelease: gsap.core.Tween | null = null;

	const onPointerMove = (event: PointerEvent) => {
		if (event.pointerType === 'touch') return;
		pointer = { x: event.clientX, y: event.clientY };
		activity();
		scheduleGaze();
	};

	const onPointerDown = (event: PointerEvent) => {
		pointer = { x: event.clientX, y: event.clientY };
		activity();
		scheduleGaze();
		if (event.pointerType !== 'mouse') {
			touchRelease?.kill();
			touchRelease = gsap.delayedCall(1.6, () => {
				pointer = null;
				scheduleGaze();
			});
		}
	};

	const onPointerOut = (event: PointerEvent) => {
		if (event.relatedTarget) return;
		pointer = null;
		scheduleGaze();
	};

	const onActivity = () => activity();
	const onLayout = () => scheduleGaze();

	window.addEventListener('pointermove', onPointerMove, { passive: true });
	window.addEventListener('pointerdown', onPointerDown, { passive: true });
	document.addEventListener('pointerout', onPointerOut);
	window.addEventListener('keydown', onActivity);
	window.addEventListener('wheel', onActivity, { passive: true });
	window.addEventListener('scroll', onLayout, { passive: true, capture: true });
	window.addEventListener('resize', onLayout);

	gsap.delayedCall(random(1.5, 3), blink);
	gsap.delayedCall(random(1, 3), glanceTick);

	return {
		setPose,
		poke() {
			if (dozing) {
				activity();
				return;
			}
			activity();
			hop(14);
			raiseBrows();
			say(pick('poke'));
		},
		lookAt(element) {
			target = element;
			gsap.to(brows, { y: element ? -2.5 : 0, duration: 0.3, overwrite: 'auto' });
			scheduleGaze();
		},
		destroy() {
			window.removeEventListener('pointermove', onPointerMove);
			window.removeEventListener('pointerdown', onPointerDown);
			document.removeEventListener('pointerout', onPointerOut);
			window.removeEventListener('keydown', onActivity);
			window.removeEventListener('wheel', onActivity);
			window.removeEventListener('scroll', onLayout, { capture: true });
			window.removeEventListener('resize', onLayout);
			cancelAnimationFrame(frame);
			gsap.killTweensOf([blink, glanceTick]);
			idle.kill();
			touchRelease?.kill();
			breath?.kill();
			[poseTl, dozeTl, bubbleTl].forEach((tl) => tl?.kill());
			gsap.killTweensOf(animated);
		},
	};
}
