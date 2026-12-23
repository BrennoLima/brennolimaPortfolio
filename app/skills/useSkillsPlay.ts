import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { Draggable } from 'gsap/Draggable';
import { InertiaPlugin } from 'gsap/InertiaPlugin';
import { useEffect, useRef, useState, type RefObject } from 'react';
import { useCharacterApiRef } from '~/character/CharacterContext';
import { useReducedMotion } from '~/ui/useReducedMotion';
import { burst, chomp, findHead, pop, prepareHead, shut, slotOf, swallow } from './motion';

gsap.registerPlugin(Draggable, InertiaPlugin, useGSAP);

type PlayMode = 'off' | 'throw' | 'tap';

const LINE_GAP_MS = 4000;

/**
 * Stickers can be thrown (fine pointers only, so touch can still scroll), fed to the head by
 * clicking or dropping them on it, shaken up or tidied away. Off under reduced motion.
 */
export function useSkillsPlay(root: RefObject<HTMLElement | null>, opening: RefObject<gsap.core.Timeline | null>) {
	const character = useCharacterApiRef();
	const reduced = useReducedMotion();
	const [mode, setMode] = useState<PlayMode>('off');
	const [messy, setMessy] = useState(false);
	const actions = useRef<{ shake(): void; tidy(): void } | null>(null);

	useEffect(() => {
		if (reduced) setMode('off');
		else setMode(window.matchMedia('(hover: hover) and (pointer: fine)').matches ? 'throw' : 'tap');
	}, [reduced]);

	useGSAP(
		(_, contextSafe) => {
			const el = root.current;
			const head = el && findHead(el);
			if (mode === 'off' || !el || !head || !contextSafe) return;

			prepareHead(head);
			const chips = gsap.utils.toArray<HTMLElement>(el.querySelectorAll('[data-chip]'));
			const busy = new Set<HTMLElement>();
			const away = new Set<HTMLElement>();
			let shaking = false;
			let lastLine = 0;

			const sync = () => setMessy(away.size > 0);
			const finishOpening = () => {
				if (opening.current?.isActive()) opening.current.progress(1);
			};
			const speak = () => {
				const now = Date.now();
				if (now - lastLine < LINE_GAP_MS) return;
				lastLine = now;
				character.current?.say('feed');
			};
			const markAway = (chip: HTMLElement) => {
				slotOf(chip).setAttribute('data-away', '');
				away.add(chip);
				sync();
			};

			const feed = contextSafe((chip: HTMLElement) => {
				if (busy.has(chip) || shaking) return;
				finishOpening();
				busy.add(chip);
				const drag = Draggable.get(chip);
				drag?.tween?.kill();
				drag?.disable();
				gsap.killTweensOf(chip);
				slotOf(chip).setAttribute('data-away', '');
				character.current?.lookAt(chip);

				const tl = gsap.timeline({
					onUpdate: () => character.current?.track(),
					onComplete: () => {
						busy.delete(chip);
						away.delete(chip);
						sync();
						drag?.enable();
						character.current?.lookAt(null);
					},
				});
				swallow(tl, chip, head.opening, 0);
				chomp(tl, head, 0.35);
				tl.call(speak, [], 0.4);
				burst(tl, [chip], 0.8, head.opening);
			});

			const shake = contextSafe(() => {
				if (shaking) return;
				finishOpening();
				shaking = true;
				chips.forEach((chip) => {
					const drag = Draggable.get(chip);
					drag?.tween?.kill();
					drag?.disable();
					gsap.killTweensOf(chip);
					slotOf(chip).setAttribute('data-away', '');
				});

				const tl = gsap.timeline({
					onComplete: () => {
						shaking = false;
						busy.clear();
						away.clear();
						sync();
						chips.forEach((chip) => Draggable.get(chip)?.enable());
					},
				});
				tl.to(head.wrap, {
					rotation: 4,
					transformOrigin: '50% 100%',
					duration: 0.06,
					ease: 'sine.inOut',
					yoyo: true,
					repeat: 7,
				}).to(head.wrap, { rotation: 0, duration: 0.08 });
				chips.forEach((chip, i) => swallow(tl, chip, head.opening, 0.15 + i * 0.025));
				const swallowed = 0.15 + chips.length * 0.025 + 0.35;
				tl.call(speak, [], swallowed - 0.2);
				shut(tl, head, swallowed);
				pop(tl, head, chips, swallowed + 0.37 + 0.3);
			});

			const tidy = contextSafe(() => {
				const strays = [...away].filter((chip) => !busy.has(chip));
				if (!strays.length) return;
				const tl = gsap.timeline();
				strays.forEach((chip, i) => {
					Draggable.get(chip)?.tween?.kill();
					away.delete(chip);
					tl.to(chip, { x: 0, y: 0, rotation: 0, duration: 0.6, ease: 'back.out(1.6)' }, i * 0.03).call(
						() => slotOf(chip).removeAttribute('data-away'),
						[],
						i * 0.03 + 0.45
					);
				});
				sync();
			});

			actions.current = { shake, tidy };

			let draggables: Draggable[] = [];
			const onTap = (event: Event) => feed(event.currentTarget as HTMLElement);

			if (mode === 'throw') {
				const panel = el.closest('[data-panel]') ?? el;
				const settle = (chip: HTMLElement) => {
					if (Draggable.hitTest(chip, head.opening)) {
						feed(chip);
					} else {
						character.current?.lookAt(null);
					}
				};
				// Bounds are applied on press, not at creation: the panel's box ends at the fold,
				// and Draggable would otherwise shove every sticker below it upwards.
				draggables = Draggable.create(chips, {
					type: 'x,y',
					inertia: true,
					edgeResistance: 0.7,
					cursor: 'grab',
					activeCursor: 'grabbing',
					onPress() {
						finishOpening();
						this.applyBounds(panel);
					},
					onClick() {
						feed(this.target);
					},
					onDragStart() {
						markAway(this.target);
						character.current?.lookAt(this.target);
						gsap.to(this.target, { rotation: gsap.utils.random(-12, 12), duration: 0.2 });
					},
					onDrag: () => character.current?.track(),
					onDragEnd() {
						if (Draggable.hitTest(this.target, head.opening)) {
							this.tween?.kill();
							feed(this.target);
						} else if (!this.tween?.isActive()) {
							character.current?.lookAt(null);
						}
					},
					onThrowUpdate: () => character.current?.track(),
					onThrowComplete() {
						settle(this.target);
					},
				});
			} else {
				chips.forEach((chip) => chip.addEventListener('click', onTap));
			}

			return () => {
				draggables.forEach((drag) => drag.kill());
				chips.forEach((chip) => {
					chip.removeEventListener('click', onTap);
					slotOf(chip).removeAttribute('data-away');
				});
				actions.current = null;
				character.current?.lookAt(null);
				setMessy(false);
			};
		},
		{ scope: root, dependencies: [mode], revertOnUpdate: true }
	);

	return {
		mode,
		messy,
		shake: () => actions.current?.shake(),
		tidy: () => actions.current?.tidy(),
	};
}
