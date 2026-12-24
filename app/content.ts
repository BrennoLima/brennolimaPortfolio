import type { SectionId } from './section-ids';
import photo from './assets/brenno.webp';
import senecaLogo from './assets/seneca.webp';
import unbLogo from './assets/unb.webp';
import courseraLogo from './assets/coursera.webp';
import udemyLogo from './assets/udemy.webp';
import metafitShot from './assets/projects/metafit.webp';
import peakPrintShot from './assets/projects/peak-print.webp';
import pressmateShot from './assets/projects/pressmate.webp';
import lucieShot from './assets/projects/luciehoca.webp';

/** Everything the site says lives in this file. */

export const siteUrl = 'https://brennolima.com';

export const profile = {
	name: 'Brenno',
	fullName: 'Brenno Lima',
	role: 'Software Engineer',
	location: 'Calgary, Alberta, Canada',
	photo,
	email: 'brennocesar@live.com',
	linkedin: 'https://www.linkedin.com/in/brennocesarlima/',
	github: 'https://github.com/BrennoLima',
	// A file in public/, or null to hide the download button.
	resumeUrl: '/brenno-lima-resume.pdf' as string | null,
	bio: [
		"Hi! I'm Brenno, a software engineer with 7+ years building React and TypeScript products for enterprise customers, including production AI features and full-stack delivery across UI, APIs, database, and deployment.",
		'I ship accessible SaaS interfaces, own features through release, and use Claude, Cursor, and GitHub Copilot to build and review production code.',
	],
	summary:
		'Software engineer in Calgary with 7+ years building React and TypeScript products for enterprise customers, including production AI features and accessible SaaS interfaces.',
};

export interface Role {
	title: string;
	company: string;
	location: string;
	period: string;
	url?: string;
	highlights: string[];
	tools: string[];
}

export const experience: Role[] = [
	{
		title: 'Frontend Developer',
		company: 'Appspace',
		location: 'Canada',
		period: '2025 – Present',
		url: 'https://www.appspace.com/',
		highlights: [
			'Owned frontend delivery for an enterprise SaaS console in React, TypeScript, and AngularJS, including accessible UI carried from Figma into production.',
			'Implemented AI product features for Appspace, including a chatbot, AI auto-translation, image generation, text-to-image, and image-to-text. Owned the path into production across the UI, API integration, and release.',
			'Built and maintain a Slack and Jira bot used daily by the team. The bot reads the bug-report channel, which includes 200+ members, checks for duplicate reports, creates a Jira ticket when the report is new, and notifies the product manager responsible for that ticket.',
			'Partnered with design and product to deliver features end to end, and introduced AI-assisted practices for coding, testing, debugging, and code review with Claude, Cursor, and GitHub Copilot.',
		],
		tools: ['React', 'TypeScript', 'AngularJS', 'Figma', 'Slack', 'Jira', 'Claude', 'Cursor', 'GitHub Copilot'],
	},
	{
		title: 'Frontend Developer',
		company: 'Igloo Software',
		location: 'Canada',
		period: '2022 – 2025',
		url: 'https://www.igloosoftware.com/',
		highlights: [
			'Built and maintained customer-facing applications in React, TypeScript, and Remix, with server-side rendering, responsive UI, and WCAG accessibility work.',
			'Implemented the first version of the product AI features, including a chatbot, AI auto-translation, image generation, text-to-image, and image-to-text. Owned the path into production across the UI, API integration, and release.',
			'Resolved 400+ Jira tickets and supported adoption by 20+ high-value customers.',
			'Wrote Jest tests, used Claude, Cursor, and GitHub Copilot to speed up implementation and review, and kept generated code aligned with product and quality standards.',
			'Created and maintained transactional email templates in SendGrid, and debugged production issues with Chrome DevTools.',
		],
		tools: ['React', 'TypeScript', 'Remix', 'Jest', 'SendGrid', 'Chrome DevTools', 'Claude', 'Cursor', 'GitHub Copilot'],
	},
	{
		title: 'Frontend Developer',
		company: 'RecruitForMe Inc',
		location: 'Toronto, ON',
		period: '2020 – 2022',
		highlights: [
			'Built responsive web interfaces in React, JavaScript, HTML, and CSS, and delivered reusable frontend components from Figma flows.',
			'Mentored frontend co-ops through code reviews, task assignment, and technical guidance.',
			'Worked with backend engineers and product stakeholders to ship features on schedule.',
		],
		tools: ['React', 'JavaScript', 'HTML', 'CSS', 'Figma'],
	},
	{
		title: 'Programmer Analyst',
		company: 'Cognizant',
		location: 'Toronto, ON',
		period: '2019 – 2020',
		url: 'https://www.cognizant.com/ca/en',
		highlights: [
			'Ran regression, manual, and integration testing, and maintained test plans and test cases for core system functionality.',
			'Tracked defects and test progress in Jira and worked with developers on release quality.',
		],
		tools: ['Regression testing', 'Integration testing', 'Manual testing', 'Jira'],
	},
];

export interface Project {
	name: string;
	kind: string;
	year?: string;
	summary: string;
	/** The interesting engineering problem, in a sentence. */
	underTheHood?: string;
	shot?: { src: string; alt: string };
	stack: string[];
	/** The main link, shown in the window's address bar. */
	url: string;
	urlLabel: string;
	repoUrl?: string;
}

export const projects: Project[] = [
	{
		name: 'MetaFit',
		kind: 'Full-stack app with AI coaching',
		summary:
			'An AI fitness coach. People enter their goals, age, weight, and activity level, get AI-generated diet and workout plans, and log meals, weight, and training.',
		underTheHood:
			'Every log is stored, and that history feeds the next AI plan, so recommendations adapt to real progress instead of starting from scratch.',
		shot: {
			src: metafitShot,
			alt: 'MetaFit on three phones: a fitness-goal question, a muscle-gain day with calories, macros, and logged meals, and diet plans with a weekly summary.',
		},
		stack: ['React', 'Express', 'PostgreSQL', 'OpenAI'],
		url: 'https://main.d7rmihgpaup8j.amplifyapp.com/',
		urlLabel: 'Open the live app',
	},
	{
		name: 'Peak Print',
		kind: '3D-printable mountains',
		summary:
			'Turns a real mountain into a model you can 3D print. Pick a peak, preview its terrain in 3D, and download it as an STL or a multi-colour 3MF.',
		underTheHood:
			'Real elevation data becomes a printable model at a real map scale, such as 1:100,000, with the print size, vertical exaggeration, smoothing, and detail all adjustable before download.',
		shot: {
			src: peakPrintShot,
			alt: 'A 3D model of Mount Fuji in Peak Print, built from real elevation data and ready to print.',
		},
		stack: ['Next.js', 'Three.js', 'STL', '3MF'],
		url: 'https://main.drl6otozmck75.amplifyapp.com/?name=Mount+Fuji&lat=35.36284&lon=138.73077&km=12',
		urlLabel: 'Print Mount Fuji',
	},
	{
		name: 'Pressmate',
		kind: 'Print-ready file checker',
		summary:
			'Checks print artwork before it goes to the printer. Upload a JPEG, PNG, PDF, EPS, or AI file, and it checks the finished size, bleed, and resolution, then prepares a print-ready PDF.',
		underTheHood:
			'Resolution is measured at the finished print size, not from the file’s pixels, and each problem comes with a plain-language note you can copy to the client.',
		shot: {
			src: pressmateShot,
			alt: 'Pressmate’s result for a poster: not ready, one fix, effective resolution 120 ppi where 300 is required, and a note that RGB colours may shift.',
		},
		stack: ['Next.js', 'PDF', 'Print production'],
		url: 'https://main.d1bkd3dcewd1nd.amplifyapp.com/',
		urlLabel: 'Open the live app',
	},
	{
		name: 'Illustration portfolio',
		kind: 'luciehoca.art',
		summary:
			'A React site for an illustrator, with a responsive layout, custom visual design, and animation.',
		underTheHood:
			'The logo and visual identity were designed around her favourite colours and typography, then built as reusable React components.',
		shot: {
			src: lucieShot,
			alt: 'Lucie Hoca’s home page: her mushroom-and-book logo, the title Illustrator and Visual Storyteller, and a painted wizard illustration.',
		},
		stack: ['React', 'Responsive design', 'Animation', 'Logo design'],
		url: 'https://luciehoca.art/',
		urlLabel: 'Visit the site',
		repoUrl: 'https://github.com/BrennoLima/LucieHoca',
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

export interface Recommendation {
	name: string;
	title: string;
	relation: string;
	date: string;
	/** Paragraphs, as written on LinkedIn. */
	quote: string[];
}

export const recommendationsUrl = 'https://www.linkedin.com/in/brennocesarlima/details/recommendations/';

export const recommendations: Recommendation[] = [
	{
		name: 'David Jimenez',
		title: 'Software Engineer',
		relation: 'Worked with Brenno on the same team',
		date: 'February 2026',
		quote: [
			'I had the opportunity to work with Brenno as a frontend colleague. As a backend developer, I relied on clear communication from the frontend side, and he consistently delivered it. He has deep knowledge in Typescript and was always there to clarify any doubt on how our systems connected.',
			'He’s very detailed oriented, professional and genuinely cares about the quality of what is being delivered. Working with him was easy and productive, and I’m confident he would be a great addition to any engineering team.',
		],
	},
	{
		name: 'Kati Romashyna',
		title: 'Senior Software Test Specialist',
		relation: 'Worked with Brenno on the same team',
		date: 'May 2025',
		quote: [
			'As a Software Tester, I collaborated with Brenno for over 2 years, during this time he consistently demonstrated great technical skills, professionalism, and a deep commitment to delivering high-quality software.',
			'Brenno was instrumental in developing and maintaining key frontend features of our product. He approached coding tasks with efficiency.',
			'One of the things I appreciated most was Brenno’s responsiveness to feedback. Any issues I raised were not only addressed quickly, but also often led to broader improvements in code quality. Brenno also proactively engaged in cross-functional discussions to ensure a shared understanding between product, developers and QA, which greatly enhanced our team’s velocity and cohesion.',
		],
	},
	{
		name: 'Tracy Hek',
		title: 'Product Manager',
		relation: 'Managed Brenno directly',
		date: 'April 2025',
		quote: [
			'I have had the pleasure of working with Brenno, and I can confidently say he is an exceptional developer and a valuable team member. He consistently demonstrates a deep understanding of both product requirements and the technical intricacies of the systems he works on. Brenno quickly grasps the ask from product and is able to navigate complex dependencies with ease.',
			'What sets Brenno apart is his unique combination of strong technical skills and a sharp eye for user experience. He brings thoughtful UX design into his development work, resulting in solutions that are not only functional but also intuitive and user-friendly.',
			'Brenno is a proactive, collaborative, and reliable professional and I would not hesitate to recommend him.',
		],
	},
	{
		name: 'Aaron Alfred',
		title: 'Senior Product Designer',
		relation: 'Managed Brenno directly',
		date: 'April 2025',
		quote: [
			'I worked with Brenno at Igloo Software and always appreciated how seamlessly he could bring design work to life in code. He has a strong eye for UI and a deep understanding of how to translate design intent into clean, accessible, and responsive interfaces.',
			'Brenno was one of those developers who made collaboration easy—he cared about the details, asked the right questions, and consistently sought ways to improve the overall experience. If you’re looking for someone who can bridge the gap between design and front-end development, I’d recommend Brenno.',
		],
	},
	{
		name: 'Viktor Salanki',
		title: 'Reliability Engineer at Dataseat (Verve Group)',
		relation: 'Worked with Brenno on the same team',
		date: 'October 2019',
		quote: [
			'I have worked with Brenno for several months at Cognizant. Brenno has a positive and dynamic personality that makes him a valuable and energizing member of any team. His extensive knowledge of software development, testing, machine learning, and his can-do attitude always help moving forward any project.',
		],
	},
];

export const education: School[] = [
	{
		program: 'Computer Programmer',
		school: 'Seneca Polytechnic',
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
	logo?: string;
	url: string;
	items: string[];
}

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
			'Machine Learning A-Z™: Hands-On Python & R In Data Science (2019)',
			'Machine Learning Practical: 6 Real-World Applications (2019)',
		],
	},
	{
		provider: 'LinkedIn Learning',
		url: 'https://www.linkedin.com/learning/',
		items: [
			'Oracle Database 12c: Advanced SQL (2019)',
			'Robot Framework Test Automation: Level 1 (Selenium) (2019)',
			'Cucumber Essential Training (2019)',
			'Java 8 Essential Training (2019)',
			'Learning JUnit 5 (2019)',
			'Test Automation Foundations (2019)',
			'Selenium Essential Training, on Lynda.com (2019)',
		],
	},
];

export const skills: { group: string; items: string[] }[] = [
	{
		group: 'Product engineering',
		items: ['React', 'TypeScript', 'Next.js', 'JavaScript', 'Remix', 'HTML', 'CSS', 'Redux', 'Material UI', 'Accessibility (WCAG)', 'Figma'],
	},
	{
		group: 'AI in the product',
		items: ['Chatbot experiences', 'AI translation', 'Image generation', 'Text-to-image', 'Image-to-text', 'Production release of AI features'],
	},
	{
		group: 'Tools and delivery',
		items: ['Claude', 'Cursor', 'GitHub Copilot', 'Slack and Jira integrations', 'Grok bots', 'Jest', 'Git', 'Chrome DevTools'],
	},
	{
		group: 'Full stack',
		items: ['Node.js', 'Express', 'REST', 'GraphQL', 'PostgreSQL', 'Prisma', 'SQL', 'AWS Amplify', 'Fly.io', 'Production deployment'],
	},
];

/** What the character says. One line is picked at random each time. */
export const lines: Record<SectionId | 'home' | 'missing' | 'poke' | 'wake' | 'feed' | 'flip' | 'toss' | 'close' | 'maximise' | 'focus' | 'mail', string[]> = {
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
	feed: ['Crunchy.', 'Brain food!', 'He does that.'],
	flip: ['Yep, that’s actually me.', 'Honestly, both are flattering.', 'I still prefer the drawing.'],
	toss: ['Class dismissed!', 'Hats off to that.', 'Careful, that cap was expensive.'],
	close: ['Hey, I worked hard on that!', 'Closing it won’t make it go away.', 'And… it’s back.'],
	maximise: ['Ooh, the big-screen version.', 'Now that’s a project.', 'Full width, full pride.'],
	focus: ['Just that one, then.', 'Good pick. I learned a lot there.', 'Zooming in on that chapter.'],
	mail: ['You’ve got mail!', 'Ooh, is that for me?', 'I’ll read it later. Promise.'],
};
