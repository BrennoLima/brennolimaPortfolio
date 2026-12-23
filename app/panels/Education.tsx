import { useRef } from 'react';
import { certifications, education } from '~/content';
import { EducationHead } from '~/education/EducationHead';
import { useEducationOpening } from '~/education/useEducationOpening';
import { PanelHeader } from '~/scene/PanelHeader';
import { CheckIcon } from '~/ui/icons';

/** Schools unroll like diplomas while the graduate throws his cap; clicking him throws it again. */
export function Education({ title }: { title: string }) {
	const root = useRef<HTMLDivElement>(null);
	const opening = useRef<gsap.core.Timeline | null>(null);
	useEducationOpening(root, opening);

	return (
		<div ref={root}>
			<PanelHeader icon={<EducationHead opening={opening} />} title={title} hero />
			<div className='space-y-10' data-panel-fade>
				<ol className='space-y-4'>
					{education.map((school) => (
						<li key={school.school} className='card flex flex-wrap items-center gap-4' data-school>
							<img src={school.logo} alt='' width={120} height={120} className='size-14 rounded-full' data-logo />
							<div className='min-w-0 flex-1 basis-52'>
								<h2 className='text-xl font-semibold text-ink'>{school.program}</h2>
								<p className='text-ink-soft'>
									<a href={school.url} className='link-ink'>
										{school.school}
									</a>
									{' · '}
									{school.location}
								</p>
								{school.notes.length > 0 && <p className='mt-1 text-sm text-ink-soft'>{school.notes.join(' · ')}</p>}
							</div>
							<p className='chip seal' data-period>
								{school.period}
							</p>
						</li>
					))}
				</ol>

				<div>
					<h2 className='eyebrow-on-dark mb-4' data-certs-title>
						Licences and certifications
					</h2>
					<ul className='grid gap-4 sm:grid-cols-2'>
						{certifications.map((group) => (
							<li key={group.provider} className='card' data-cert>
								<div className='flex items-center gap-3'>
									{group.logo ? (
										<img src={group.logo} alt='' width={120} height={120} className='size-10 rounded-full' />
									) : (
										<span className='letter-badge size-10 text-base' aria-hidden='true'>
											{group.provider.charAt(0)}
										</span>
									)}
									<h3 className='font-semibold text-ink'>
										<a href={group.url} className='link-ink'>
											{group.provider}
										</a>
									</h3>
								</div>
								<ul className='mt-4 space-y-2 text-sm leading-relaxed text-ink-soft'>
									{group.items.map((item) => (
										<li key={item} className='flex gap-2'>
											<span className='tick' data-tick>
												<CheckIcon />
											</span>
											{item}
										</li>
									))}
								</ul>
							</li>
						))}
					</ul>
				</div>
			</div>
		</div>
	);
}
