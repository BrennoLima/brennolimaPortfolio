import { skills } from '~/content';

export function Skills() {
	return (
		<ul className='grid gap-4 sm:grid-cols-2'>
			{skills.map(({ group, items }) => (
				<li key={group} className='card'>
					<h2 className='eyebrow'>{group}</h2>
					<ul className='mt-3 flex flex-wrap gap-2'>
						{items.map((item) => (
							<li key={item} className='chip'>
								{item}
							</li>
						))}
					</ul>
				</li>
			))}
		</ul>
	);
}
