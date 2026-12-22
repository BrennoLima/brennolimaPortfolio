import { certifications, education } from '~/content';

export function Education() {
	return (
		<div className='space-y-10'>
			<ol className='space-y-4'>
				{education.map((school) => (
					<li key={school.school} className='card flex flex-wrap items-center gap-4'>
						<img src={school.logo} alt='' width={120} height={120} className='size-14 rounded-full' />
						<div className='min-w-0 flex-1'>
							<h2 className='text-xl font-semibold text-white'>{school.program}</h2>
							<p className='text-lilac'>
								<a href={school.url} className='font-semibold text-amber hover:underline'>
									{school.school}
								</a>
								{' · '}
								{school.location}
							</p>
							{school.notes.length > 0 && (
								<p className='mt-1 text-sm text-lilac'>{school.notes.join(' · ')}</p>
							)}
						</div>
						<p className='chip'>{school.period}</p>
					</li>
				))}
			</ol>

			<div>
				<h2 className='eyebrow mb-4'>Licences and certifications</h2>
				<ul className='grid gap-4 sm:grid-cols-2'>
					{certifications.map((group) => (
						<li key={group.provider} className='card'>
							<div className='flex items-center gap-3'>
								<img src={group.logo} alt='' width={120} height={120} className='size-10 rounded-full' />
								<h3 className='font-semibold text-white'>
									<a href={group.url} className='hover:underline'>
										{group.provider}
									</a>
								</h3>
							</div>
							<ul className='mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-lilac marker:text-amber'>
								{group.items.map((item) => (
									<li key={item}>{item}</li>
								))}
							</ul>
						</li>
					))}
				</ul>
			</div>
		</div>
	);
}
