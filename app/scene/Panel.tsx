import { Link } from 'react-router';
import { About } from '~/panels/About';
import { Contact } from '~/panels/Contact';
import { Education } from '~/panels/Education';
import { Missing } from '~/panels/Missing';
import { Projects } from '~/panels/Projects';
import { Skills } from '~/panels/Skills';
import { Work } from '~/panels/Work';
import { getSection } from '~/sections';
import { ArrowLeftIcon } from '~/ui/icons';
import { PanelHeader } from './PanelHeader';
import type { View } from './view';

/** Every section has its own opening and draws its own hero header. */
const sections = {
	about: About,
	contact: Contact,
	education: Education,
	projects: Projects,
	skills: Skills,
	work: Work,
};

function SectionPanel({ id }: { id: keyof typeof sections }) {
	const Section = sections[id];
	return <Section title={getSection(id).title} />;
}

export function Panel({ view }: { view: Exclude<View, 'home'> }) {
	return (
		<section className='panel' data-panel data-view={view} aria-labelledby='panel-title'>
			<div className='panel-inner'>
				<Link to='/' className='panel-back button-ghost mb-6 text-sm' data-panel-fade>
					<ArrowLeftIcon />
					Back
				</Link>
				{view === 'missing' ? (
					<>
						<PanelHeader title='Lost in space' />
						<div data-panel-fade>
							<Missing />
						</div>
					</>
				) : (
					<SectionPanel id={view} />
				)}
			</div>
		</section>
	);
}
