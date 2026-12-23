import { useEffect, useImperativeHandle, useRef } from 'react';
import { BrennoArt } from '~/art/BrennoArt';
import type { View } from '~/scene/view';
import { useCharacterApiRef } from './CharacterContext';
import { createCharacterControls, type CharacterControls } from './controls';

export function Character({ pose }: { pose: View }) {
	const rootRef = useRef<HTMLDivElement>(null);
	const controls = useRef<CharacterControls | null>(null);

	useImperativeHandle(
		useCharacterApiRef(),
		() => ({
			lookAt: (element) => controls.current?.lookAt(element),
			track: () => controls.current?.track(),
			say: (key) => controls.current?.say(key),
		}),
		[]
	);

	useEffect(() => {
		const created = createCharacterControls(rootRef.current!);
		controls.current = created;
		return () => {
			created.destroy();
			controls.current = null;
		};
	}, []);

	useEffect(() => {
		controls.current?.setPose(pose);
	}, [pose]);

	return (
		<div ref={rootRef} className='character' data-character>
			<button
				type='button'
				className='character-button'
				aria-label='Say hi to Brenno'
				onClick={() => controls.current?.poke()}
			>
				<BrennoArt className='character-art' />
			</button>
			<div className='bubble' aria-hidden='true'>
				<p className='bubble-body' data-bubble>
					<span data-bubble-text />
				</p>
			</div>
		</div>
	);
}
