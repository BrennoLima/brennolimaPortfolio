import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { useRef, type RefObject } from 'react';
import { EducationArt } from '~/art/EducationArt';
import { useCharacterApiRef } from '~/character/CharacterContext';
import { habits } from '~/scene/habits';
import { prefersReducedMotion, useReducedMotion } from '~/ui/useReducedMotion';
import { toss } from './motion';

const CONFETTI = [
	'amber',
	'mist',
	'paper',
	'amber',
	'mist',
	'paper',
	'amber',
	'mist',
	'paper',
	'amber',
	'mist',
	'paper',
];

/** The Education icon as the panel's hero. Clicking the graduate throws his cap. */
export function EducationHead({ opening }: { opening: RefObject<gsap.core.Timeline | null> }) {
	const ref = useRef<HTMLButtonElement>(null);
	const throwing = useRef<gsap.core.Timeline | null>(null);
	const reduced = useReducedMotion();
	const character = useCharacterApiRef();

	useGSAP(
		() => {
			if (!reduced && ref.current) habits.education?.(ref.current);
		},
		{ scope: ref, dependencies: [reduced], revertOnUpdate: true },
	);

	const { contextSafe } = useGSAP({ scope: ref });

	const onClick = contextSafe(() => {
		if (!ref.current || throwing.current?.isActive()) return;
		opening.current?.progress(1);
		character.current?.say('toss');
		if (prefersReducedMotion()) return;
		throwing.current = gsap.timeline();
		toss(throwing.current, ref.current, 0);
	});

	return (
		<button ref={ref} type='button' className='grad' data-head aria-label='Throw the graduation cap' onClick={onClick}>
			<EducationArt overflow='visible' />
			<span className='grad-confetti' data-confetti aria-hidden='true'>
				{CONFETTI.map((tone, i) => (
					<i key={i} data-tone={tone} />
				))}
			</span>
		</button>
	);
}
