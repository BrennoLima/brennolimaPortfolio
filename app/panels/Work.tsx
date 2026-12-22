import { experience } from '~/content';

export function Work() {
	return (
		<ol className='space-y-6'>
			{experience.map((role) => (
				<li key={`${role.company}-${role.period}`} className='card'>
					<div className='flex flex-wrap items-center gap-4'>
						<img src={role.logo} alt='' width={120} height={120} className='size-14 rounded-full' />
						<div className='min-w-0 flex-1'>
							<h2 className='text-xl font-semibold text-white'>{role.title}</h2>
							<p className='text-lilac'>
								<a href={role.url} className='font-semibold text-amber hover:underline'>
									{role.company}
								</a>
								{' · '}
								{role.location}
							</p>
						</div>
						<p className='chip'>{role.period}</p>
					</div>
					<ul className='mt-5 list-disc space-y-2 pl-5 leading-relaxed text-lilac marker:text-amber'>
						{role.highlights.map((highlight) => (
							<li key={highlight}>{highlight}</li>
						))}
					</ul>
					<h3 className='eyebrow mt-5'>Tools</h3>
					<ul className='mt-2 flex flex-wrap gap-2'>
						{role.tools.map((tool) => (
							<li key={tool} className='chip'>
								{tool}
							</li>
						))}
					</ul>
				</li>
			))}
		</ol>
	);
}
