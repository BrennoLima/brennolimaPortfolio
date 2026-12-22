import { TorontoArt } from '~/art/TorontoArt';
import { profile } from '~/content';
import { DownloadIcon, MapPinIcon } from '~/ui/icons';

export function About() {
	return (
		<div className='space-y-10'>
			<div className='grid items-start gap-8 sm:grid-cols-[auto_1fr]'>
				<img
					src={profile.photo}
					alt='Brenno smiling in a blue blazer'
					width={639}
					height={640}
					className='size-36 rounded-full object-cover ring-4 ring-amber/70 sm:size-44'
				/>
				<div className='space-y-4 leading-relaxed text-lilac'>
					{profile.bio.map((paragraph) => (
						<p key={paragraph}>{paragraph}</p>
					))}
				</div>
			</div>

			<div className='card flex flex-wrap items-end justify-between gap-6'>
				<dl className='grid gap-4 text-sm'>
					<div>
						<dt className='eyebrow'>Name</dt>
						<dd className='mt-1 text-base text-white'>{profile.fullName}</dd>
					</div>
					<div>
						<dt className='eyebrow'>Based in</dt>
						<dd className='mt-1 flex items-center gap-1.5 text-base text-white'>
							<MapPinIcon className='text-amber' />
							{profile.location}
						</dd>
					</div>
					{profile.resumeUrl && (
						<div>
							<dt className='eyebrow'>Résumé</dt>
							<dd className='mt-2'>
								<a href={profile.resumeUrl} download className='button-primary text-sm'>
									<DownloadIcon />
									Download résumé
								</a>
							</dd>
						</div>
					)}
				</dl>
				<TorontoArt className='h-36 w-auto' />
			</div>
		</div>
	);
}
