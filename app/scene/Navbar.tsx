import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router';
import { LogoArt } from '~/art/LogoArt';
import { sections } from '~/sections';
import { CloseIcon, MenuIcon } from '~/ui/icons';

const linkClass = ({ isActive }: { isActive: boolean }) =>
	`block rounded-full border-2 px-3 py-1 text-sm font-semibold transition ${
		isActive
			? 'border-ink bg-amber text-ink shadow-[2px_2px_0_var(--color-ink)]'
			: 'border-transparent text-mist hover:text-white'
	}`;

export function Navbar() {
	const { pathname } = useLocation();
	const [open, setOpen] = useState(false);
	const toggle = useRef<HTMLButtonElement>(null);

	useEffect(() => setOpen(false), [pathname]);

	useEffect(() => {
		if (!open) return;
		const onKey = (event: KeyboardEvent) => {
			if (event.key !== 'Escape') return;
			event.preventDefault();
			setOpen(false);
			toggle.current?.focus();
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
		<header className='sticky top-0 z-40 h-(--nav-h) border-b-[2.5px] border-ink bg-night'>
			<div className='mx-auto flex h-full max-w-7xl items-center justify-between px-4 lg:px-8'>
				<Link to='/' aria-label='Brenno Lima, home' className='rounded-lg'>
					<LogoArt className='h-9 w-auto' />
				</Link>
				<nav aria-label='Main' className='hidden md:block'>
					<ul className='flex gap-1'>{links}</ul>
				</nav>
				<button
					ref={toggle}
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
					className='border-b-[2.5px] border-ink bg-night px-4 py-3 md:hidden'
				>
					<ul className='grid grid-cols-2 gap-1'>{links}</ul>
				</nav>
			)}
		</header>
	);
}
