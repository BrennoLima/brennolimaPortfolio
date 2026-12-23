import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { Flip } from 'gsap/Flip';
import { useId, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { useCharacterApiRef, useLookAt } from '~/character/CharacterContext';
import type { Project } from '~/content';
import { ArrowUpRightIcon, GitHubIcon } from '~/ui/icons';
import { useFold } from '~/ui/useFold';
import { prefersReducedMotion } from '~/ui/useReducedMotion';
import { WindowDots } from '~/ui/WindowDots';
import { addressOf, closeIntoIcon } from './motion';

gsap.registerPlugin(Flip, useGSAP);

/**
 * A project as a little browser window. Its three buttons work: red closes it back into the
 * icon (it reopens straight away), amber minimises it to its title bar, green makes it full width.
 */
export function ProjectWindow({ project, first = false }: { project: Project; first?: boolean }) {
	const ref = useRef<HTMLLIElement>(null);
	const closing = useRef<gsap.core.Timeline | null>(null);
	const [minimised, setMinimised] = useState(false);
	const [maximised, setMaximised] = useState(false);
	const fold = useFold(minimised);
	const bodyId = useId();
	const lookAt = useLookAt();
	const character = useCharacterApiRef();
	const { contextSafe } = useGSAP({ scope: ref });
	const { name } = project;

	const close = contextSafe((event: React.MouseEvent<HTMLButtonElement>) => {
		const item = ref.current;
		const button = event.currentTarget;
		if (!item || closing.current?.isActive()) return;
		character.current?.say('close');
		if (prefersReducedMotion()) return;
		closing.current = closeIntoIcon(item, () => button.focus({ preventScroll: true }));
	});

	const maximise = contextSafe(() => {
		const item = ref.current;
		const siblings = item?.parentElement?.children;
		if (!item || !siblings) return;
		if (!maximised) character.current?.say('maximise');
		const state = Flip.getState(siblings);
		flushSync(() => setMaximised(!maximised));
		if (!prefersReducedMotion()) Flip.from(state, { duration: 0.5, ease: 'power2.inOut' });
	});

	return (
		<li
			ref={ref}
			className={`min-w-0 ${maximised ? 'sm:col-span-2' : ''}`}
			data-project
			onPointerEnter={lookAt.onPointerEnter}
			onPointerLeave={lookAt.onPointerLeave}
			onFocusCapture={lookAt.onFocus}
			onBlurCapture={lookAt.onBlur}
		>
			<article className={`card browser ${fold.hidden ? '' : 'h-full'}`}>
				<div className='browser-bar'>
					<WindowDots
						name={name}
						bodyId={bodyId}
						minimised={minimised}
						maximised={maximised}
						maximiseLabel={`Show ${name} full width`}
						onClose={close}
						onMinimise={() => setMinimised(!minimised)}
						onMaximise={maximise}
					/>
					<p className='browser-url'>{addressOf(project.url)}</p>
					<span className='browser-load' data-load aria-hidden='true' />
				</div>

				<div ref={fold.ref} id={bodyId} className='browser-body' hidden={fold.hidden}>
					<div className='browser-skeleton' data-skeleton aria-hidden='true'>
						<span />
						<span />
						<span />
						<span />
					</div>
					<div className='flex h-full flex-col' data-content>
						{project.shot && (
							<img
								className='project-shot'
								src={project.shot.src}
								alt={project.shot.alt}
								width={800}
								height={500}
								loading={first ? 'eager' : 'lazy'}
								fetchPriority={first ? 'high' : 'auto'}
								decoding='async'
							/>
						)}
						<div className='flex items-center gap-3'>
							<span className='letter-badge size-12 text-xl' aria-hidden='true'>
								{name.charAt(0)}
							</span>
							<div className='min-w-0'>
								<h2 className='text-lg font-semibold text-ink'>{name}</h2>
								<p className='text-sm text-ink-soft'>
									{project.kind}
									{project.year && ` · ${project.year}`}
								</p>
							</div>
						</div>
						<p className='mt-4 leading-relaxed text-ink-soft'>{project.summary}</p>
						{project.underTheHood && (
							<p className='mt-3 text-sm leading-relaxed text-ink-soft'>
								<span className='font-semibold text-ink'>Under the hood: </span>
								{project.underTheHood}
							</p>
						)}
						<span className='flex-1' />
						<ul className='mt-4 flex flex-wrap gap-2'>
							{project.stack.map((tech) => (
								<li key={tech} className='chip'>
									{tech}
								</li>
							))}
						</ul>
						<div className='mt-5 flex flex-wrap gap-2'>
							<a href={project.url} className='button-primary text-sm'>
								{project.urlLabel}
								<ArrowUpRightIcon />
								<span className='sr-only'> for {name}</span>
							</a>
							{project.repoUrl && (
								<a href={project.repoUrl} className='button-ghost text-sm'>
									<GitHubIcon />
									Code
									<span className='sr-only'> for {name} on GitHub</span>
								</a>
							)}
						</div>
					</div>
				</div>
			</article>
		</li>
	);
}
