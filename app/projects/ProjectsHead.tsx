import { useGSAP } from '@gsap/react';
import { useRef } from 'react';
import { ProjectsArt } from '~/art/ProjectsArt';
import { habits } from '~/scene/habits';
import { useReducedMotion } from '~/ui/useReducedMotion';

/** The Projects icon as the panel's hero. The project windows open out of its window and close back into it. */
export function ProjectsHead() {
	const ref = useRef<HTMLSpanElement>(null);
	const reduced = useReducedMotion();

	useGSAP(
		() => {
			if (!reduced && ref.current) habits.projects?.(ref.current);
		},
		{ scope: ref, dependencies: [reduced], revertOnUpdate: true },
	);

	return (
		<span ref={ref} className='block' data-head>
			<ProjectsArt />
		</span>
	);
}
