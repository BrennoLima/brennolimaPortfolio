import { useGSAP } from '@gsap/react';
import { useRef } from 'react';
import { ContactArt } from '~/art/ContactArt';
import { habits } from '~/scene/habits';
import { useReducedMotion } from '~/ui/useReducedMotion';

/** The Contact icon as the panel's hero. Pressing it sends the character an envelope. */
export function ContactHead({ onSend }: { onSend: () => void }) {
	const ref = useRef<HTMLButtonElement>(null);
	const reduced = useReducedMotion();

	useGSAP(
		() => {
			if (!reduced && ref.current) habits.contact?.(ref.current);
		},
		{ scope: ref, dependencies: [reduced], revertOnUpdate: true },
	);

	return (
		<button ref={ref} type='button' className='mail-send' data-head aria-label='Press send' onClick={onSend}>
			<ContactArt overflow='visible' />
		</button>
	);
}
