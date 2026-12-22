import { useLookAt } from '~/character/CharacterContext';
import { projects } from '~/content';
import { ArrowUpRightIcon, GitHubIcon } from '~/ui/icons';

export function Projects() {
	const lookAt = useLookAt();

	return (
		<ul className='grid gap-4 sm:grid-cols-2'>
			{projects.map((project) => (
				<li
					key={project.name}
					className='card flex flex-col transition hover:-translate-y-1 hover:border-amber/40'
					onPointerEnter={lookAt.onPointerEnter}
					onPointerLeave={lookAt.onPointerLeave}
					onFocusCapture={lookAt.onFocus}
					onBlurCapture={lookAt.onBlur}
				>
					<div className='flex items-center gap-3'>
						<img src={project.logo} alt='' width={120} height={120} className='size-12 rounded-full' />
						<div>
							<h2 className='text-lg font-semibold text-white'>{project.name}</h2>
							<p className='text-sm text-lilac'>
								{project.kind} · {project.year}
							</p>
						</div>
					</div>
					<p className='mt-4 flex-1 leading-relaxed text-lilac'>{project.summary}</p>
					<ul className='mt-4 flex flex-wrap gap-2'>
						{project.stack.map((tech) => (
							<li key={tech} className='chip'>
								{tech}
							</li>
						))}
					</ul>
					<div className='mt-5 flex flex-wrap gap-2'>
						{project.liveUrl && (
							<a href={project.liveUrl} className='button-primary text-sm'>
								Live demo
								<ArrowUpRightIcon />
								<span className='sr-only'>of {project.name}</span>
							</a>
						)}
						<a href={project.repoUrl} className='button-ghost text-sm'>
							<GitHubIcon />
							Code
							<span className='sr-only'>for {project.name} on GitHub</span>
						</a>
					</div>
				</li>
			))}
		</ul>
	);
}
