import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { useRef, useState, type RefObject } from 'react';
import { AboutArt } from '~/art/AboutArt';
import { useCharacterApiRef } from '~/character/CharacterContext';
import { profile } from '~/content';
import { habits } from '~/scene/habits';
import { prefersReducedMotion, useReducedMotion } from '~/ui/useReducedMotion';

/** The About icon as the panel's hero. Clicking the sheet flips it over to the real photo. */
export function AboutHead({ opening }: { opening: RefObject<gsap.core.Timeline | null> }) {
	const ref = useRef<HTMLButtonElement>(null);
	const [flipped, setFlipped] = useState(false);
	const reduced = useReducedMotion();
	const character = useCharacterApiRef();

	useGSAP(
		() => {
			if (!reduced && ref.current) habits.about?.(ref.current);
		},
		{ scope: ref, dependencies: [reduced], revertOnUpdate: true },
	);

	const { contextSafe } = useGSAP({ scope: ref });

	const flip = contextSafe(() => {
		opening.current?.progress(1);
		const next = !flipped;
		setFlipped(next);
		gsap.to('[data-about-card]', {
			rotationY: next ? 180 : 0,
			duration: prefersReducedMotion() ? 0 : 0.7,
			ease: 'back.out(1.4)',
			overwrite: true,
		});
		if (next) character.current?.say('flip');
	});

	return (
		<button ref={ref} type='button' className='about-flip' data-head onClick={flip}>
			<span className='about-card' data-about-card>
				<span className='about-face' aria-hidden={flipped}>
					<AboutArt />
					<span className='sr-only'>The drawing of Brenno</span>
				</span>
				<span className='about-face about-photo' aria-hidden={!flipped} data-about-photo>
					<img src={profile.photo} alt='Brenno smiling in a blue blazer' width={400} height={400} />
					<span className='polaroid-caption'>the real one</span>
				</span>
			</span>
			<span className='sr-only'>{flipped ? ', flip back to the drawing' : ', flip to see the photo'}</span>
		</button>
	);
}
