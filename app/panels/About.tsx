import { useRef } from 'react';
import { AboutHead } from '~/about/AboutHead';
import { useAboutOpening } from '~/about/useAboutOpening';
import { CalgaryArt } from '~/art/CalgaryArt';
import { profile, recommendations, recommendationsUrl } from '~/content';
import { PanelHeader } from '~/scene/PanelHeader';
import { ArrowUpRightIcon, DownloadIcon, MapPinIcon } from '~/ui/icons';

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

				<section aria-labelledby='kind-words' data-quotes>
					<h2 id='kind-words' className='eyebrow-on-dark mb-4'>
						Kind words
					</h2>
					<ul className='quote-list space-y-6'>
						{recommendations.map((rec) => (
							<li key={rec.name} data-quote>
								<figure className='card'>
									<blockquote className='space-y-3 leading-relaxed text-ink'>
										{rec.quote.map((paragraph) => (
											<p key={paragraph}>{paragraph}</p>
										))}
									</blockquote>
									<figcaption className='mt-5 flex items-center gap-3 border-t-2 border-dashed border-ink-soft pt-4'>
										<span className='letter-badge size-10 text-base' aria-hidden='true'>
											{rec.name.charAt(0)}
										</span>
										<span className='text-sm'>
											<span className='block font-semibold text-ink'>{rec.name}</span>
											<span className='block text-ink-soft'>
												{rec.title} · {rec.relation} · {rec.date}
											</span>
										</span>
									</figcaption>
								</figure>
							</li>
						))}
					</ul>
					<a href={recommendationsUrl} className='button-ghost mt-6 text-sm'>
						See them on LinkedIn
						<ArrowUpRightIcon />
					</a>
				</section>
			</div>
		</div>
	);
}
