import { useRef } from 'react';
import { projects } from '~/content';
import { ProjectsHead } from '~/projects/ProjectsHead';
import { ProjectWindow } from '~/projects/ProjectWindow';
import { useProjectsOpening } from '~/projects/useProjectsOpening';
import { PanelHeader } from '~/scene/PanelHeader';

/** Each project is a browser window that opens out of the icon. Its title-bar buttons work. */
export function Projects({ title }: { title: string }) {
	const root = useRef<HTMLDivElement>(null);
	useProjectsOpening(root);

	return (
		<div ref={root}>
			<PanelHeader icon={<ProjectsHead />} title={title} hero>
				<p className='mt-3 text-sm text-mist' data-panel-fade>
					The window buttons work. Try them.
				</p>
			</PanelHeader>
			<ul className='grid gap-4 sm:grid-cols-2' data-panel-fade>
				{projects.map((project, index) => (
					<ProjectWindow key={project.name} project={project} first={index === 0} />
				))}
			</ul>
		</div>
	);
}
