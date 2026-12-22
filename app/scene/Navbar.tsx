import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router';
import { LogoArt } from '~/art/LogoArt';
import { sections } from '~/sections';
import { CloseIcon, MenuIcon } from '~/ui/icons';

const linkClass = ({ isActive }: { isActive: boolean }) =>
	`block rounded-full px-3 py-1.5 text-sm font-semibold transition ${
		isActive ? 'bg-white/10 text-white' : 'text-lilac hover:text-white'
	}`;

export function Navbar() {
	const { pathname } = useLocation();
	const [open, setOpen] = useState(false);

	useEffect(() => setOpen(false), [pathname]);

	useEffect(() => {
		if (!open) return;
		const onKey = (event: KeyboardEvent) => {
			if (event.key !== 'Escape') return;
			event.preventDefault();
			setOpen(false);
		};
		window.addEventListener('keydown', onKey);
		return () => window.removeEventListener('keydown', onKey);
	}, [open]);

	const links = sections.map(({ id, label }) => (
		<li key={id}>
			<NavLink to={`/${id}`} className={linkClass}>
				{label}
			</NavLink>
		</li>
	));

	return (
		<header className='sticky top-0 z-40 h-(--nav-h) bg-white/[0.05] shadow-[0_2px_3px_rgba(0,0,0,0.3)] backdrop-blur-md'>
			<div className='mx-auto flex h-full max-w-7xl items-center justify-between px-4 lg:px-8'>
				<Link to='/' aria-label='Brenno Lima, home' className='rounded-lg'>
					<LogoArt className='h-9 w-auto' />
				</Link>
				<nav aria-label='Main' className='hidden md:block'>
					<ul className='flex gap-1'>{links}</ul>
				</nav>
				<button
					type='button'
					className='rounded-full p-2 text-mist md:hidden'
					aria-expanded={open}
					aria-controls='mobile-menu'
					aria-label={open ? 'Close menu' : 'Open menu'}
					onClick={() => setOpen((value) => !value)}
				>
					{open ? <CloseIcon /> : <MenuIcon />}
				</button>
			</div>
			{open && (
				<nav
					id='mobile-menu'
					aria-label='Main'
					className='border-t border-white/10 bg-plum px-4 py-3 shadow-[0_12px_24px_-8px_rgba(0,0,0,0.5)] md:hidden'
				>
					<ul className='grid grid-cols-2 gap-1'>{links}</ul>
				</nav>
			)}
		</header>
	);
}
