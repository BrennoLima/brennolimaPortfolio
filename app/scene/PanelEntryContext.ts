import { createContext, useContext, type RefObject } from 'react';

/**
 * How the current panel arrived: its icon flew in from the orbit, it replaced another
 * panel, or it was simply there (direct link, refresh, reduced motion).
 */
export type PanelEntry = 'static' | 'flight' | 'swap';

export const PanelEntryContext = createContext<RefObject<PanelEntry> | null>(null);

export function usePanelEntry() {
	const ref = useContext(PanelEntryContext);
	if (!ref) throw new Error('usePanelEntry must be used inside PanelEntryContext');
	return ref;
}
