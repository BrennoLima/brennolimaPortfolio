import { Link } from 'react-router';
import { useLookAt } from '~/character/CharacterContext';
import { sections } from '~/sections';

export function Orbit() {
	const lookAt = useLookAt();

	return (
		<nav className='orbit' aria-label='Sections'>
			<ul className='orbit-list'>
				{sections.map(({ id, label, Art, orbit }) => (
					<li key={id} className='orbit-item' style={orbit} data-orbit-item={id}>
						<Link to={`/${id}`} className='orbit-link' aria-label={label} {...lookAt}>
							<span className='block' data-bob>
								<Art className='orbit-art' />
							</span>
						</Link>
					</li>
				))}
			</ul>
		</nav>
	);
}
