import type { SectionId } from './section-ids';
import photo from './assets/brenno.webp';
import cognizantLogo from './assets/cognizant.webp';
import senecaLogo from './assets/seneca.webp';
import unbLogo from './assets/unb.webp';
import courseraLogo from './assets/coursera.webp';
import udemyLogo from './assets/udemy.webp';
import sparkLogo from './assets/spark.webp';
import advrLogo from './assets/advr.webp';
import devconnectorLogo from './assets/devconnector.webp';

/**
 * Everything the site says lives in this file.
 * Restored from the 2020 version of the portfolio. Lines marked UPDATE are known to be out of date.
 */

export const siteUrl = 'https://brennolima.com';

export const profile = {
	name: 'Brenno',
	fullName: 'Brenno Cesar Ferreira Lima',
	role: 'Creative UI/UX Developer',
	location: 'Greater Toronto Area, Ontario',
	photo,
	email: 'brennocesar@live.com',
	linkedin: 'https://www.linkedin.com/in/brennocesarlima/',
	github: 'https://github.com/BrennoLima',
	// UPDATE: drop a current résumé into public/ (for example public/resume.pdf) and set its path here.
	resumeUrl: null as string | null,
	// UPDATE: written in 2020 ("2 years of experience").
	bio: [
		"Hi! Thanks for visiting my personal page. I'm Brenno, a developer with 2 years of experience creating awesome websites.",
		"I've been passionate about technology since I was a kid (especially games, back then). I joined a Computer Science program in 2014 to pursue a career in IT, and I've been gathering knowledge ever since.",
		"I'm a fast, adaptive learner and an organized, committed professional with good communication skills and a positive, can-do attitude.",
	],
	summary:
		'Creative UI/UX developer in the Greater Toronto Area who builds playful, animated, accessible web experiences with React.',
};

export interface Role {
	title: string;
	company: string;
	location: string;
	period: string;
	logo: string;
	url: string;
	highlights: string[];
	tools: string[];
}

// UPDATE: ends in March 2020. Add newer roles at the top.
export const experience: Role[] = [
	{
		title: 'Programmer Analyst',
		company: 'Cognizant',
		location: 'Toronto, ON',
		period: 'Aug 2019 – Mar 2020',
		logo: cognizantLogo,
		url: 'https://www.cognizant.com/ca/en',
		highlights: [
			'Reviewed code for accuracy and ran tests for quality assurance.',
			'Performed regression and integration testing to verify software quality.',
			'Analyzed customer needs to design and implement the right solutions.',
			'Worked with developers to find and fix root-cause bugs.',
			'Troubleshot, debugged and upgraded existing software to meet client needs.',
			'Planned and ran manual and automated test cases to protect essential features.',
		],
		tools: ['Java', 'Python', 'Selenium', 'Cucumber', 'Robot Framework', 'Jira', 'Git'],
	},
];

export interface Project {
	name: string;
	kind: string;
	year: string;
	summary: string;
	logo: string;
	stack: string[];
	liveUrl?: string;
	repoUrl: string;
}

// UPDATE: projects from 2020. The Spark Learning and DevConnector demos were on Heroku's free tier, which no longer exists.
export const projects: Project[] = [
	{
		name: 'Spark Learning',
		kind: 'E-learning platform',
		year: '2020',
		summary: 'A full-stack learning platform with a REST API, accounts and course content.',
		logo: sparkLogo,
		stack: ['MongoDB', 'Node.js', 'Express', 'React', 'Redux'],
		repoUrl: 'https://github.com/BrennoLima/Spark',
	},
	{
		name: 'ADVR',
		kind: 'Travel blog',
		year: '2020',
		summary: 'Front-end design and build for a travel blog. I was fully responsible for the design and code.',
		logo: advrLogo,
		stack: ['React', 'Redux'],
		liveUrl: 'https://master.d2c26cs6suk604.amplifyapp.com/',
		repoUrl: 'https://github.com/BrennoLima/ADVR',
	},
	{
		name: 'DevConnector',
		kind: 'Social network for developers',
		year: '2020',
		summary: 'A social network where developers share profiles, experience and posts, backed by a REST API.',
		logo: devconnectorLogo,
		stack: ['MongoDB', 'Node.js', 'Express', 'React', 'Redux'],
		repoUrl: 'https://github.com/BrennoLima/DevConnector',
	},
];

export interface School {
	program: string;
	school: string;
	location: string;
	period: string;
	logo: string;
	url: string;
	notes: string[];
}

export const education: School[] = [
	{
		program: 'Computer Programmer',
		school: 'Seneca College',
		location: 'Toronto, ON',
		period: '2017 – 2019',
		logo: senecaLogo,
		url: 'https://www.senecapolytechnic.ca/',
		notes: ['College diploma', 'Graduated with honours'],
	},
	{
		program: 'Computer Science',
		school: 'Universidade de Brasília',
		location: 'Brasília, Brazil',
		period: '2014 – 2017',
		logo: unbLogo,
		url: 'https://www.unb.br/',
		notes: [],
	},
];

export interface CertificationGroup {
	provider: string;
	logo: string;
	url: string;
	items: string[];
}

// UPDATE: certifications from 2020.
export const certifications: CertificationGroup[] = [
	{
		provider: 'Coursera',
		logo: courseraLogo,
		url: 'https://www.coursera.org/',
		items: [
			'Full-Stack Web Development with React Specialization (2020)',
			'Front-End Web Development with React (2020)',
			'Front-End Web UI Frameworks and Tools: Bootstrap 4 (2020)',
			'IBM Data Science Professional Certificate (2020)',
		],
	},
	{
		provider: 'Udemy',
		logo: udemyLogo,
		url: 'https://www.udemy.com/',
		items: [
			'MERN Stack Front To Back: Full Stack React, Redux and Node.js (2020)',
			'Modern React with Redux (2020)',
		],
	},
];

// UPDATE: skill list from 2020.
export const skills: { group: string; items: string[] }[] = [
	{ group: 'Languages', items: ['JavaScript', 'Java', 'Python'] },
	{ group: 'Front end', items: ['React', 'Redux', 'HTML', 'CSS', 'Bootstrap', 'Apollo'] },
	{ group: 'Back end', items: ['Node.js', 'Express', 'GraphQL'] },
	{ group: 'Databases', items: ['MongoDB', 'SQL', 'Oracle'] },
	{ group: 'Quality assurance', items: ['Automated testing', 'Manual testing', 'Selenium'] },
	{ group: 'Tools and practices', items: ['Git', 'Unix', 'Jira', 'Sketch', 'Agile'] },
];

/** What the character says. One line is picked at random each time. */
export const lines: Record<SectionId | 'home' | 'missing' | 'poke' | 'wake', string[]> = {
	home: ["Hey, I'm Brenno! Pick anything that floats.", 'Go on, click something. They don’t bite.'],
	about: ['That’s me. Well, the real me.', 'Nice to meet you!'],
	skills: ['Compiling my skill tree…', 'Let me show you what I work with.'],
	work: ['Busy typing. Have a look around.', 'Where I’ve been putting in the hours.'],
	projects: ['Point at one and I’ll look at it too.', 'Some things I’ve built.'],
	education: ['Hmm, where did I study again…', 'Ah yes, the school years.'],
	contact: ['Say hi! I reply fast.', 'My inbox is open.'],
	missing: ['Hmm, that page wandered off.'],
	poke: ['Hey, that tickles!', 'Yes? Need something?', 'I’m working here!', 'Boop.'],
	wake: ['Oh! I’m awake, I’m awake.', 'Wasn’t sleeping. Just resting my eyes.'],
};
