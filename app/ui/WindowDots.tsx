import type { MouseEvent } from 'react';

/** The red, amber and green title-bar buttons shared by the Projects and Work windows. */
export function WindowDots({
	name,
	bodyId,
	minimised,
	maximised,
	maximiseLabel,
	onClose,
	onMinimise,
	onMaximise,
}: {
	name: string;
	bodyId: string;
	minimised: boolean;
	maximised: boolean;
	maximiseLabel: string;
	onClose: (event: MouseEvent<HTMLButtonElement>) => void;
	onMinimise: () => void;
	onMaximise: () => void;
}) {
	return (
		<div className='browser-dots'>
			<button type='button' className='browser-dot' data-dot='close' aria-label={`Close ${name}`} onClick={onClose} />
			<button
				type='button'
				className='browser-dot'
				data-dot='minimise'
				aria-label={`${minimised ? 'Restore' : 'Minimise'} ${name}`}
				aria-expanded={!minimised}
				aria-controls={bodyId}
				onClick={onMinimise}
			/>
			<button
				type='button'
				className='browser-dot'
				data-dot='maximise'
				aria-label={maximiseLabel}
				aria-pressed={maximised}
				onClick={onMaximise}
			/>
		</div>
	);
}
