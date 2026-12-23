import type { ComponentType, CSSProperties, SVGProps } from 'react';
import { AboutArt } from './art/AboutArt';
import { ContactArt } from './art/ContactArt';
import { EducationArt } from './art/EducationArt';
import { ProjectsArt } from './art/ProjectsArt';
import { SkillsArt } from './art/SkillsArt';
import { WorkArt } from './art/WorkArt';
import { sectionIds, type SectionId } from './section-ids';

export interface Section {
	id: SectionId;
	label: string;
	title: string;
	description: string;
	Art: ComponentType<SVGProps<SVGSVGElement>>;
	/** Where the icon floats on wide screens. Read by `.orbit-item` in app.css. */
	orbit: CSSProperties;
}

const orbit = (position: Record<string, string>): CSSProperties =>
	Object.fromEntries(Object.entries(position).map(([k, v]) => [`--orbit-${k}`, v])) as CSSProperties;

const byId: Record<SectionId, Section> = {
	about: {
		id: 'about',
		label: 'About',
		title: 'About me',
		description: 'Who Brenno is, where he is based and what the people he has worked with say about him.',
		Art: AboutArt,
		orbit: orbit({ bottom: '6%', right: '0%' }),
	},
	education: {
		id: 'education',
		label: 'Education',
		title: 'Education',
		description: 'Brenno’s studies at Seneca and Universidade de Brasília, plus certifications.',
		Art: EducationArt,
		orbit: orbit({ bottom: '40%', right: '2%' }),
	},
	skills: {
		id: 'skills',
		label: 'Skills',
		title: 'Skills',
		description: 'The languages, frameworks and tools Brenno works with.',
		Art: SkillsArt,
		orbit: orbit({ bottom: '6%', left: '0%' }),
	},
	work: {
		id: 'work',
		label: 'Work',
		title: 'Work',
		description: 'Where Brenno has worked and what he did there.',
		Art: WorkArt,
		orbit: orbit({ bottom: '40%', left: '2%' }),
	},
	projects: {
		id: 'projects',
		label: 'Projects',
		title: 'Projects',
		description: 'Things Brenno has designed and built.',
		Art: ProjectsArt,
		orbit: orbit({ top: '6%', right: '18%' }),
	},
	contact: {
		id: 'contact',
		label: 'Contact',
		title: 'Contact',
		description: 'How to reach Brenno by email, LinkedIn or GitHub.',
		Art: ContactArt,
		orbit: orbit({ top: '10%', left: '20%', size: 'min(15vh, 150px)' }),
	},
};

export const sections: Section[] = sectionIds.map((id) => byId[id]);

export function getSection(id: SectionId): Section {
	return byId[id];
}
