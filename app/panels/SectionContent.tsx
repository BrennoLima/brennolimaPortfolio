import type { View } from '~/scene/view';
import { About } from './About';
import { Contact } from './Contact';
import { Education } from './Education';
import { Missing } from './Missing';
import { Projects } from './Projects';
import { Skills } from './Skills';
import { Work } from './Work';

export function SectionContent({ view }: { view: Exclude<View, 'home'> }) {
	switch (view) {
		case 'about':
			return <About />;
		case 'education':
			return <Education />;
		case 'skills':
			return <Skills />;
		case 'work':
			return <Work />;
		case 'projects':
			return <Projects />;
		case 'contact':
			return <Contact />;
		case 'missing':
			return <Missing />;
	}
}
