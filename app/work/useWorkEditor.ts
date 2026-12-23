import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { useEffect, useRef, useState, type RefObject } from 'react';
import { useCharacterApiRef, type CharacterApi } from '~/character/CharacterContext';
import { markOpeningSeen, seenOpening, skipOnInput } from '~/scene/openings';
import { usePanelEntry } from '~/scene/PanelEntryContext';
import { prefersReducedMotion, useReducedMotion } from '~/ui/useReducedMotion';

gsap.registerPlugin(useGSAP);

/** Centre of the `</>` window in WorkArt's 200x200 viewBox. */
const WINDOW_CENTRE = '52.2 82.6';
const CHARS_PER_SECOND = 110;

type Typed = Map<Text, string>;

/** Every token's text node, with its full text, so typing can empty and refill them in place. */
function collectText(editors: HTMLElement[]): Typed {
	const typed: Typed = new Map();
	editors.forEach((editor) =>
		editor.querySelectorAll('[data-tok]').forEach((tok) => {
			const node = tok.firstChild;
			if (node instanceof Text) typed.set(node, node.data);
		}),
	);
	return typed;
}

const tokensOf = (editor: HTMLElement) => gsap.utils.toArray<HTMLElement>(editor.querySelectorAll('[data-tok]'));

/** Types an editor's tokens one after another, pausing at line ends. Returns the end time. */
function typeEditor(
	tl: gsap.core.Timeline,
	editor: HTMLElement,
	typed: Typed,
	at: number,
	character: CharacterApi | null,
) {
	let t = at;
	for (const tok of tokensOf(editor)) {
		const node = tok.firstChild;
		if (!(node instanceof Text)) continue;
		const full = typed.get(node) ?? '';
		const duration = Math.max(0.02, full.length / CHARS_PER_SECOND);
		const progress = { n: 0 };
		tl.call(
			() => {
				tok.classList.add('is-typing');
				character?.lookAt(tok);
			},
			[],
			t,
		)
			.to(
				progress,
				{
					n: full.length,
					duration,
					ease: 'none',
					onUpdate: () => {
						node.data = full.slice(0, Math.round(progress.n));
						character?.track();
					},
				},
				t,
			)
			.call(() => tok.classList.remove('is-typing'), [], t + duration);
		t += duration + (tok.nextElementSibling ? 0 : 0.08);
	}
	return t;
}

/**
 * The role cards are code editors. On entry the first one grows out of the icon's `</>` window
 * and every card types its role out, then shows its highlights. "Type it again" replays the typing.
 */
export function useWorkEditor(root: RefObject<HTMLElement | null>) {
	const entry = usePanelEntry();
	const character = useCharacterApiRef();
	const reduced = useReducedMotion();
	const [canReplay, setCanReplay] = useState(false);
	const replay = useRef<(() => void) | null>(null);

	useEffect(() => setCanReplay(!reduced), [reduced]);

	useGSAP(
		(_, contextSafe) => {
			const el = root.current;
			if (!el || !contextSafe) return;
			const editors = gsap.utils.toArray<HTMLElement>(el.querySelectorAll('[data-editor]'));
			const rests = editors.map((editor) => editor.querySelector<HTMLElement>('[data-editor-rest]'));
			const typed = collectText(editors);
			let running: gsap.core.Timeline | null = null;

			const clear = () => typed.forEach((_, node) => (node.data = ''));
			const restore = () => {
				typed.forEach((full, node) => (node.data = full));
				el.querySelectorAll('.is-typing').forEach((tok) => tok.classList.remove('is-typing'));
			};

			/** Types every editor in turn from `at`, revealing each card's highlights after its code. */
			const typeAll = (tl: gsap.core.Timeline, at: number) => {
				let t = at;
				editors.forEach((editor, i) => {
					t = typeEditor(tl, editor, typed, t, character.current);
					const rest = rests[i];
					if (rest) {
						tl.fromTo(
							rest,
							{ height: 0, opacity: 0, overflow: 'hidden' },
							{ height: 'auto', opacity: 1, duration: 0.45, ease: 'power2.out', clearProps: 'height,overflow' },
							t,
						);
					}
					t += 0.15;
				});
				tl.call(() => character.current?.lookAt(null), [], t);
			};

			replay.current = contextSafe(() => {
				running?.progress(1);
				clear();
				const tl = gsap.timeline();
				running = tl;
				typeAll(tl, 0.1);
			});

			const kind = entry.current;
			const win = el.querySelector<SVGElement>('[data-head] [data-part="window"]');
			if (kind === 'static' || prefersReducedMotion() || !editors.length || !win) {
				return () => {
					running?.kill();
					restore();
					replay.current = null;
				};
			}

			const POP = kind === 'flight' ? 0.75 : 0.35;
			const tl = gsap.timeline();
			running = tl;

			if (seenOpening('work')) {
				tl.fromTo(
					editors,
					{ opacity: 0, y: 12 },
					{ opacity: 1, y: 0, duration: 0.3, ease: 'power2.out', stagger: 0.06 },
					POP,
				);
			} else {
				clear();
				// Collapses the highlights straight away, so the card below measures at its typing size.
				typeAll(tl, POP + 0.5);
				// Measured here, before Scene's entry transforms anything, so both rects are final.
				const from = win.getBoundingClientRect();
				const to = editors[0].getBoundingClientRect();
				gsap.set(win, { svgOrigin: WINDOW_CENTRE });
				gsap.set(editors, { opacity: 0 });

				if (kind === 'flight') {
					tl.to(win, { scale: 1.12, duration: 0.1, ease: 'sine.inOut', yoyo: true, repeat: 3 }, 0.2);
				}
				tl.to(win, { scale: 0.85, duration: 0.1, ease: 'power2.in' }, POP - 0.1)
					.to(win, { scale: 1, duration: 0.6, ease: 'elastic.out(1, 0.4)' }, POP)
					.fromTo(
						editors[0],
						{
							opacity: 1,
							x: from.left - to.left,
							y: from.top - to.top,
							scaleX: from.width / to.width,
							scaleY: from.height / to.height,
							transformOrigin: '0 0',
						},
						{ x: 0, y: 0, scaleX: 1, scaleY: 1, duration: 0.55, ease: 'back.out(1.1)', immediateRender: false },
						POP,
					);
				if (editors.length > 1) {
					tl.to(editors.slice(1), { opacity: 1, duration: 0.3, stagger: 0.1 }, POP + 0.3);
				}

				const stopSkipping = skipOnInput(tl);
				tl.eventCallback('onComplete', () => {
					markOpeningSeen('work');
					stopSkipping();
				});
				return () => {
					stopSkipping();
					running?.kill();
					restore();
					replay.current = null;
				};
			}

			return () => {
				running?.kill();
				restore();
				replay.current = null;
			};
		},
		{ scope: root },
	);

	return { canReplay, replay: () => replay.current?.() };
}
