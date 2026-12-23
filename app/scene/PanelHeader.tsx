import type { ReactNode } from 'react';

export function PanelHeader({
	icon,
	title,
	hero = false,
	children,
}: {
	icon?: ReactNode;
	title: string;
	hero?: boolean;
	children?: ReactNode;
}) {
	return (
		<header className='mb-8 flex items-center gap-4'>
			{icon && (
				<span className={`panel-icon shrink-0 ${hero ? 'panel-icon--hero' : ''}`} data-panel-icon>
					{icon}
				</span>
			)}
			<div className='min-w-0'>
				<h1
					id='panel-title'
					tabIndex={-1}
					data-panel-title
					data-panel-fade
					className='text-2xl font-bold tracking-[0.12em] text-white uppercase outline-none sm:text-3xl sm:tracking-[0.2em] md:text-4xl'
				>
					{title}
				</h1>
				{children}
			</div>
		</header>
	);
}
