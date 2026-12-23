import { useRef } from 'react';
import { skills } from '~/content';
import { PanelHeader } from '~/scene/PanelHeader';
import { SkillsHead } from '~/skills/SkillsHead';
import { useSkillsOpening } from '~/skills/useSkillsOpening';
import { useSkillsPlay } from '~/skills/useSkillsPlay';

/** Sticker colours cycle by position, so renaming a group never drops its colour. */
const tones = ['amber', 'mist', 'paper'] as const;

/** The stickers are the content: they burst out of the head and can be thrown or fed back to it. */
export function Skills({ title }: { title: string }) {
	const root = useRef<HTMLDivElement>(null);
	const opening = useRef<gsap.core.Timeline | null>(null);
	useSkillsOpening(root, opening);
	const play = useSkillsPlay(root, opening);

	return (
		<div ref={root}>
			<PanelHeader icon={<SkillsHead />} title={title} hero>
				<div data-panel-fade>
					{play.mode !== 'off' && (
						<div className='mt-4 flex flex-wrap items-center gap-x-4 gap-y-2'>
							<button
								type='button'
								className='button-primary text-sm'
								onClick={play.messy ? play.tidy : play.shake}
							>
								{play.messy ? 'Tidy up' : 'Shake it up'}
							</button>
							<p className='text-sm text-mist'>
								{play.mode === 'throw' ? 'Throw them. Or feed the head.' : 'Tap one to feed the head.'}
							</p>
						</div>
					)}
				</div>
			</PanelHeader>
			<div data-panel-fade>
				<ul className='grid gap-4 sm:grid-cols-2'>
					{skills.map(({ group, items }, index) => (
						<li key={group} className='card' data-tone={tones[index % tones.length]}>
							<h2 className='eyebrow'>{group}</h2>
							<ul className='mt-3 flex flex-wrap gap-2'>
								{items.map((item) => (
									<li key={item} className='sticker-slot' data-slot>
										<span className='sticker-mover' data-chip>
											<span className='sticker'>{item}</span>
										</span>
									</li>
								))}
							</ul>
						</li>
					))}
				</ul>
			</div>
		</div>
	);
}
