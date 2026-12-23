import { useEffect, useRef, useState } from 'react';
import { ContactHead } from '~/contact/ContactHead';
import { useContactMail } from '~/contact/useContactMail';
import { profile } from '~/content';
import { PanelHeader } from '~/scene/PanelHeader';
import { CheckIcon, CopyIcon, GitHubIcon, LinkedInIcon, MailIcon, MapPinIcon } from '~/ui/icons';

/** The message arrives as a letter out of the icon's envelope; the links stamp on like postage. */
export function Contact({ title }: { title: string }) {
	const root = useRef<HTMLDivElement>(null);
	const mail = useContactMail(root);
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
		<div ref={root}>
			<PanelHeader icon={<ContactHead onSend={mail.send} />} title={title} hero />
			<div className='space-y-8' data-panel-fade>
				<div className='card letter space-y-5' data-letter>
					<p className='max-w-xl text-2xl leading-snug font-semibold text-ink'>
						Got a project, a role or just an idea? I’d love to hear about it.
					</p>
					<div className='flex flex-wrap items-center gap-3'>
						<a href={`mailto:${profile.email}`} className='button-primary'>
							<MailIcon />
							{profile.email}
						</a>
						<button type='button' onClick={copyEmail} className='button-ghost text-sm'>
							{copied ? <CheckIcon className='text-ink' /> : <CopyIcon />}
							<span aria-live='polite'>{copied ? 'Copied' : 'Copy email'}</span>
						</button>
					</div>
				</div>

				<ul className='grid gap-4 sm:grid-cols-2'>
					<li data-stamp>
						<a href={profile.linkedin} className='card card-link flex items-center gap-4'>
							<LinkedInIcon className='size-8 text-ink' />
							<span>
								<span className='block font-semibold text-ink'>LinkedIn</span>
								<span className='text-sm text-ink-soft'>/in/brennocesarlima</span>
							</span>
						</a>
					</li>
					<li data-stamp>
						<a href={profile.github} className='card card-link flex items-center gap-4'>
							<GitHubIcon className='size-8 text-ink' />
							<span>
								<span className='block font-semibold text-ink'>GitHub</span>
								<span className='text-sm text-ink-soft'>@BrennoLima</span>
							</span>
						</a>
					</li>
				</ul>

				<p className='w-fit' data-postmark>
					<span className='postmark'>
						<MapPinIcon className='text-amber' />
						{profile.location}
					</span>
				</p>
			</div>
		</div>
	);
}
