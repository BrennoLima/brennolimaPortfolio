import { useGSAP } from '@gsap/react';
import { useRef } from 'react';
import { Link } from 'react-router';
import { useLookAt } from '~/character/CharacterContext';
import { sections } from '~/sections';
import { useReducedMotion } from '~/ui/useReducedMotion';
import { habits } from './habits';

export function Orbit() {
	const lookAt = useLookAt();
	const ref = useRef<HTMLElement>(null);
	const reduced = useReducedMotion();

	useGSAP(
		() => {
			if (reduced) return;
			for (const [id, habit] of Object.entries(habits)) {
				const item = ref.current?.querySelector(`[data-orbit-item="${id}"]`);
				if (item) habit(item);
			}
		},
		{ scope: ref, dependencies: [reduced], revertOnUpdate: true }
	);

	return (
		<nav className='orbit' aria-label='Sections' ref={ref}>
			<ul className='orbit-list'>
				{sections.map(({ id, label, Art, orbit }) => (
					<li key={id} className='orbit-item' style={orbit} data-orbit-item={id}>
						<Link to={`/${id}`} className='orbit-link' aria-label={label} {...lookAt}>
							<span className='block' data-bob={id in habits ? undefined : true}>
								<Art className='orbit-art' />
							</span>
						</Link>
					</li>
				))}
			</ul>
		</nav>
	);
}
