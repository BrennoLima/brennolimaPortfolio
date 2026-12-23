import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { Flip } from 'gsap/Flip';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router';
import { Character } from '~/character/Character';
import { CharacterProvider } from '~/character/CharacterContext';
import { profile } from '~/content';
import { prefersReducedMotion, useReducedMotion } from '~/ui/useReducedMotion';
import { LandingBlob } from './LandingBlob';
import { Navbar } from './Navbar';
import { Orbit } from './Orbit';
import { Panel } from './Panel';
import { PanelEntryContext, type PanelEntry } from './PanelEntryContext';
import {
	fadeIntro,
	gatherOrbit,
	parkOrbitItem,
	placeOrbit,
	scatterOrbit,
	startBobbing,
} from './transitions';
import { viewFromPath, type View } from './view';

gsap.registerPlugin(Flip, useGSAP);

interface PendingEntry {
	from: View;
	flip: Flip.FlipState | null;
	/** Where the clicked orbit icon was, in page coordinates, so the panel icon can fly out of it. */
	iconBox: { left: number; top: number; height: number } | null;
}

/**
 * The persistent layout: the character, blob and orbit never unmount; only the panel changes.
 * The URL decides the view. A change plays an exit (panel fades, icons scatter), swaps the
 * rendered view, then plays an entry (character FLIPs to its new spot, panel and icon arrive).
 * Every step can be interrupted by the next navigation.
 */
export default function Scene() {
	const { pathname } = useLocation();
	const navigate = useNavigate();
	const target = viewFromPath(pathname);
	const [shown, setShown] = useState<View>(target);
	const shownRef = useRef(shown);
	const stageRef = useRef<HTMLElement>(null);
	const mounted = useRef(false);
	const pending = useRef<PendingEntry | null>(null);
	const running = useRef<gsap.core.Timeline[]>([]);
	const entryKind = useRef<PanelEntry>('static');
	const reduced = useReducedMotion();

	useGSAP(
		() => {
			if (!reduced) startBobbing(stageRef.current!);
		},
		{ scope: stageRef, dependencies: [reduced], revertOnUpdate: true }
	);

	useLayoutEffect(() => {
		placeOrbit(stageRef.current!, shownRef.current === 'home' ? 'home' : 'section');
	}, []);

	// Exit: runs whenever the URL points somewhere other than what is on screen.
	useLayoutEffect(() => {
		const stage = stageRef.current!;
		const from = shownRef.current;
		const reduce = prefersReducedMotion();
		running.current.forEach((tl) => tl.kill());
		running.current = [];
		const panel = stage.querySelector('[data-panel]');
		if (panel) gsap.set(panel, { clearProps: 'overflowY' });

		if (!mounted.current) {
			mounted.current = true;
			return;
		}

		const fades = stage.querySelectorAll('[data-panel-fade], [data-panel-icon]');

		if (target === from) {
			// Navigated back before the swap happened: restore what is on screen.
			if (fades.length) {
				gsap.to(fades, { autoAlpha: 1, x: 0, y: 0, scale: 1, duration: 0.25, overwrite: 'auto' });
			}
			if (from === 'home') {
				gatherOrbit(stage, reduce, 0);
				fadeIntro(stage, true, reduce);
			}
			return;
		}

		let iconBox: PendingEntry['iconBox'] = null;
		if (from === 'home' && target !== 'missing') {
			const box = stage.querySelector(`[data-orbit-item="${target}"] .orbit-art`)?.getBoundingClientRect();
			if (box) iconBox = { left: box.left + window.scrollX, top: box.top + window.scrollY, height: box.height };
		}

		if (target !== 'home') {
			scatterOrbit(stage, reduce);
			fadeIntro(stage, false, reduce);
		}

		const exit = gsap.timeline();
		if (from !== 'home') {
			exit.to(fades, { autoAlpha: 0, y: reduce ? 0 : -12, duration: 0.2, ease: 'power1.in' });
		}
		exit.call(() => {
			const character = stage.querySelector('[data-character]');
			pending.current = {
				from,
				iconBox,
				flip: reduce || !character ? null : Flip.getState(character),
			};
			entryKind.current = reduce ? 'static' : iconBox ? 'flight' : 'swap';
			shownRef.current = target;
			setShown(target);
		});
		running.current.push(exit);
	}, [target]);

	// Entry: runs after the swapped view has rendered.
	useLayoutEffect(() => {
		const entry = pending.current;
		if (!entry) return;
		pending.current = null;

		const stage = stageRef.current!;
		const reduce = prefersReducedMotion();
		const tl = gsap.timeline();
		running.current.push(tl);

		if (entry.flip) {
			tl.add(Flip.from(entry.flip, { duration: 0.9, ease: 'power3.inOut', scale: true }), 0);
		}

		if (shown === 'home') {
			gatherOrbit(stage, reduce, 0.25);
			fadeIntro(stage, true, reduce, 0.6);
			// The focused panel just unmounted; hand focus back to the icon the visitor came from.
			tl.call(
				() => {
					if (document.activeElement && document.activeElement !== document.body) return;
					stage.querySelector<HTMLElement>(`[data-orbit-item="${entry.from}"] a`)?.focus({ preventScroll: true });
				},
				[],
				0.5
			);
		} else if (entry.from === 'home') {
			parkOrbitItem(stage, shown);
		}

		const panel = stage.querySelector<HTMLElement>('[data-panel]');
		if (!panel) return;

		panel.scrollTop = 0;
		if (window.scrollY > 0) window.scrollTo({ top: 0 });

		const fadeStart = entry.from === 'home' ? 0.4 : 0.05;
		tl.fromTo(
			panel.querySelectorAll('[data-panel-fade]'),
			{ autoAlpha: 0, y: reduce ? 0 : 24 },
			{ autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.08, ease: 'power2.out' },
			fadeStart
		);
		// Hidden elements can't take focus, so wait until the heading has started fading in.
		tl.call(
			() => panel.querySelector<HTMLElement>('[data-panel-title]')?.focus({ preventScroll: true }),
			[],
			fadeStart + 0.1
		);

		const icon = panel.querySelector<HTMLElement>('[data-panel-icon]');
		if (icon && entry.iconBox && !reduce) {
			const to = icon.getBoundingClientRect();
			// The panel scrolls on wide screens, which would clip the icon while it flies in.
			tl.set(panel, { overflowY: 'visible' }, 0).set(panel, { clearProps: 'overflowY' }, 0.9);
			tl.fromTo(
				icon,
				{
					x: entry.iconBox.left - window.scrollX - to.left,
					y: entry.iconBox.top - window.scrollY - to.top,
					scale: entry.iconBox.height / to.height,
					transformOrigin: '0 0',
					autoAlpha: 1,
				},
				{ x: 0, y: 0, scale: 1, duration: 0.9, ease: 'power3.inOut' },
				0
			);
		} else if (icon) {
			tl.fromTo(
				icon,
				{ autoAlpha: 0, scale: reduce ? 1 : 0.6 },
				{ autoAlpha: 1, scale: 1, duration: 0.4, ease: 'back.out(2)' },
				0.05
			);
		}
	}, [shown]);

	useEffect(() => {
		if (shown === 'home') return;
		const onKey = (event: KeyboardEvent) => {
			if (event.key === 'Escape' && !event.defaultPrevented) navigate('/');
		};
		window.addEventListener('keydown', onKey);
		return () => window.removeEventListener('keydown', onKey);
	}, [shown, navigate]);

	return (
		<CharacterProvider>
			<div className='app'>
				<a
					href='#content'
					className='sr-only z-50 rounded-full bg-amber px-4 py-2 font-semibold text-night focus:not-sr-only focus:fixed focus:top-2 focus:left-2'
				>
					Skip to content
				</a>
				<Navbar />
				<main
					id='content'
					ref={stageRef}
					className='stage'
					data-mode={shown === 'home' ? 'home' : 'section'}
					onWheel={(event) => {
						const panel = stageRef.current?.querySelector<HTMLElement>('[data-panel]');
						if (!panel || panel.contains(event.target as Node)) return;
						panel.scrollTop += event.deltaMode === 1 ? event.deltaY * 16 : event.deltaY;
					}}
				>
					<LandingBlob />
					<div className='intro' data-intro>
						<h1>
							<span className='intro-name block uppercase'>
								I am <mark>Brenno</mark>,
							</span>
							<span className='intro-role block uppercase'>{profile.role}</span>
						</h1>
					</div>
					<Character pose={shown} />
					<Orbit />
					<PanelEntryContext value={entryKind}>
						{shown !== 'home' && <Panel key={shown} view={shown} />}
					</PanelEntryContext>
				</main>
				<Outlet />
			</div>
		</CharacterProvider>
	);
}
