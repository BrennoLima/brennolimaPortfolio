import { Link } from 'react-router';
import { SectionContent } from '~/panels/SectionContent';
import { getSection } from '~/sections';
import { ArrowLeftIcon } from '~/ui/icons';
import type { View } from './view';

export function Panel({ view }: { view: Exclude<View, 'home'> }) {
	const section = view === 'missing' ? null : getSection(view);
	const Art = section?.Art;

	return (
		<section className='panel' data-panel aria-labelledby='panel-title'>
			<div className='panel-inner'>
				<Link to='/' className='button-ghost mb-6 text-sm' data-panel-fade>
					<ArrowLeftIcon />
					Back
				</Link>
				<header className='mb-8 flex items-center gap-4'>
					{Art && (
						<span className='panel-icon shrink-0' data-panel-icon>
							<Art />
						</span>
					)}
					<h1
						id='panel-title'
						tabIndex={-1}
						data-panel-title
						data-panel-fade
						className='text-3xl font-bold tracking-[0.2em] text-white uppercase outline-none md:text-4xl'
					>
						{section?.title ?? 'Lost in space'}
					</h1>
				</header>
				<div data-panel-fade>
					<SectionContent view={view} />
				</div>
			</div>
		</section>
	);
}
