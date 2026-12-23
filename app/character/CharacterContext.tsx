import { createContext, useContext, useMemo, useRef, type ReactNode, type RefObject } from 'react';
import type { lines } from '~/content';

export interface CharacterApi {
	/** Point the character's gaze at an element, or pass null to go back to following the pointer. */
	lookAt(element: Element | null): void;
	/** Call while the lookAt target moves so his eyes keep up. */
	track(): void;
	say(key: keyof typeof lines): void;
}

const CharacterContext = createContext<RefObject<CharacterApi | null> | null>(null);

export function CharacterProvider({ children }: { children: ReactNode }) {
	const api = useRef<CharacterApi | null>(null);
	return <CharacterContext value={api}>{children}</CharacterContext>;
}

export function useCharacterApiRef() {
	const ref = useContext(CharacterContext);
	if (!ref) throw new Error('useCharacterApiRef must be used inside CharacterProvider');
	return ref;
}

/** Event handlers that make the character look at the element while it is hovered or focused. */
export function useLookAt() {
	const ref = useCharacterApiRef();
	return useMemo(() => {
		const look = (event: { currentTarget: Element }) => ref.current?.lookAt(event.currentTarget);
		const release = () => ref.current?.lookAt(null);
		return {
			onPointerEnter: look,
			onPointerLeave: release,
			onFocus: look,
			onBlur: release,
		};
	}, [ref]);
}
