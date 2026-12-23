import { useGSAP } from '@gsap/react';
import { useRef } from 'react';
import { WorkArt } from '~/art/WorkArt';
import { habits } from '~/scene/habits';
import { useReducedMotion } from '~/ui/useReducedMotion';

/** The Work icon as the panel's hero. The role editors grow out of its `</>` window. */
export function WorkHead() {
	const ref = useRef<HTMLSpanElement>(null);
	const reduced = useReducedMotion();

	useGSAP(
		() => {
			if (!reduced && ref.current) habits.work?.(ref.current);
		},
		{ scope: ref, dependencies: [reduced], revertOnUpdate: true }
	);

	return (
		<span ref={ref} className='block' data-head>
			<WorkArt />
		</span>
	);
}
