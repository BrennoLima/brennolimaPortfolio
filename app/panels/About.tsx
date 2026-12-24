import { useRef } from 'react';
import { AboutHead } from '~/about/AboutHead';
import { Recommendations } from '~/about/Recommendations';
import { useAboutOpening } from '~/about/useAboutOpening';
import { CalgaryArt } from '~/art/CalgaryArt';
import { profile } from '~/content';
import { PanelHeader } from '~/scene/PanelHeader';
import { DownloadIcon, MapPinIcon } from '~/ui/icons';

export function About({ title }: { title: string }) {
	const root = useRef<HTMLDivElement>(null);
	const opening = useRef<gsap.core.Timeline | null>(null);
	useAboutOpening(root, opening);

	return (
		<div ref={root}>
			<PanelHeader icon={<AboutHead opening={opening} />} title={title} hero>
				<p className='mt-3 text-sm text-mist' data-panel-fade>
					Tap the sheet to see the real me.
				</p>
			</PanelHeader>
			<div className='space-y-10' data-panel-fade>
				<div className='card space-y-4 leading-relaxed text-ink' data-bio>
					{profile.bio.map((paragraph) => (
						<p key={paragraph}>{paragraph}</p>
					))}
				</div>

				<div className='card flex flex-wrap items-center justify-between gap-6' data-facts>
					<dl className='grid gap-4 text-sm'>
						<div data-fact>
							<dt className='eyebrow'>Name</dt>
							<dd className='mt-1 text-base text-ink'>{profile.fullName}</dd>
						</div>
						<div data-fact>
							<dt className='eyebrow'>Based in</dt>
							<dd className='mt-1 flex items-center gap-1.5 text-base text-ink'>
								<span className='inline-flex' data-pin>
									<MapPinIcon className='text-ink' />
								</span>
								{profile.location}
							</dd>
						</div>
						{profile.resumeUrl && (
							<div data-fact>
								<dt className='eyebrow'>Résumé</dt>
								<dd className='mt-2'>
									<a href={profile.resumeUrl} download className='button-primary text-sm'>
										<DownloadIcon />
										Download résumé
									</a>
								</dd>
							</div>
						)}
					</dl>
					<span className='inline-flex' data-skyline>
						<CalgaryArt className='h-36 w-auto' />
					</span>
				</div>

				<Recommendations />
			</div>
		</div>
	);
}
