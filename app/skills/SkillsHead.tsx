import { useGSAP } from '@gsap/react';
import { useRef } from 'react';
import { SkillsArt } from '~/art/SkillsArt';
import { habits } from '~/scene/habits';
import { useReducedMotion } from '~/ui/useReducedMotion';

/** The Skills icon as the panel's hero. Scene moves the outer icon span; `[data-head]` squashes and shakes. */
export function SkillsHead() {
	const ref = useRef<HTMLSpanElement>(null);
	const reduced = useReducedMotion();

	useGSAP(
		() => {
			if (!reduced && ref.current) habits.skills?.(ref.current);
		},
		{ scope: ref, dependencies: [reduced], revertOnUpdate: true }
	);

	return (
		<span ref={ref} className='block' data-head>
			<SkillsArt />
		</span>
	);
}
