import { useEffect, useState } from 'react';
import { profile } from '~/content';
import { CheckIcon, CopyIcon, GitHubIcon, LinkedInIcon, MailIcon, MapPinIcon } from '~/ui/icons';

export function Contact() {
	const [copied, setCopied] = useState(false);

	useEffect(() => {
		if (!copied) return;
		const timer = setTimeout(() => setCopied(false), 2000);
		return () => clearTimeout(timer);
	}, [copied]);

	const copyEmail = async () => {
		try {
			await navigator.clipboard.writeText(profile.email);
			setCopied(true);
		} catch {
			window.location.href = `mailto:${profile.email}`;
		}
	};

	return (
		<div className='space-y-8'>
			<p className='max-w-xl text-2xl leading-snug font-semibold text-white'>
				Got a project, a role or just an idea? I’d love to hear about it.
			</p>

			<div className='flex flex-wrap items-center gap-3'>
				<a href={`mailto:${profile.email}`} className='button-primary'>
					<MailIcon />
					{profile.email}
				</a>
				<button type='button' onClick={copyEmail} className='button-ghost text-sm'>
					{copied ? <CheckIcon className='text-amber' /> : <CopyIcon />}
					<span aria-live='polite'>{copied ? 'Copied' : 'Copy email'}</span>
				</button>
			</div>

			<ul className='grid gap-4 sm:grid-cols-2'>
				<li>
					<a href={profile.linkedin} className='card flex items-center gap-4 transition hover:border-amber/40'>
						<LinkedInIcon className='size-8 text-amber' />
						<span>
							<span className='block font-semibold text-white'>LinkedIn</span>
							<span className='text-sm text-lilac'>/in/brennocesarlima</span>
						</span>
					</a>
				</li>
				<li>
					<a href={profile.github} className='card flex items-center gap-4 transition hover:border-amber/40'>
						<GitHubIcon className='size-8 text-amber' />
						<span>
							<span className='block font-semibold text-white'>GitHub</span>
							<span className='text-sm text-lilac'>@BrennoLima</span>
						</span>
					</a>
				</li>
			</ul>

			<p className='flex items-center gap-1.5 text-sm text-lilac'>
				<MapPinIcon className='text-amber' />
				{profile.location}
			</p>
		</div>
	);
}
