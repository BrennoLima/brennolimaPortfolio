import { useGSAP } from '@gsap/react';
import { useId, useRef, useState, type ReactNode } from 'react';
import { useCharacterApiRef } from '~/character/CharacterContext';
import { experience, type Role } from '~/content';
import { closeIntoIcon } from '~/projects/motion';
import { PanelHeader } from '~/scene/PanelHeader';
import { useFold } from '~/ui/useFold';
import { prefersReducedMotion } from '~/ui/useReducedMotion';
import { WindowDots } from '~/ui/WindowDots';
import { useWorkEditor } from '~/work/useWorkEditor';
import { WorkHead } from '~/work/WorkHead';

const fileName = (company: string) => `${company.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.ts`;

/** One typed run of text. Each must hold a single text node; useWorkEditor types into it. */
function Tok({ kind, children }: { kind: 'kw' | 'key' | 'str' | 'punct'; children: string }) {
	return (
		<span className={`tok-${kind}`} data-tok>
			{children}
		</span>
	);
}

function Line({ children }: { children: ReactNode }) {
	return <span className='editor-line'>{children}</span>;
}

function Field({ name, children }: { name: string; children: ReactNode }) {
	return (
		<Line>
			<Tok kind='punct'>{'  '}</Tok>
			<Tok kind='key'>{name}</Tok>
			<Tok kind='punct'>{': '}</Tok>
			{children}
			<Tok kind='punct'>,</Tok>
		</Line>
	);
}

/**
 * A role as a code editor. Red closes it into the icon's `</>` window (it opens again straight
 * away), amber folds it to its title bar, green focuses it by folding every other role.
 */
function RoleEditor({
	role,
	focused,
	folded,
	onMinimise,
	onFocus,
}: {
	role: Role;
	focused: boolean;
	folded: boolean;
	onMinimise: () => void;
	onFocus: () => void;
}) {
	const ref = useRef<HTMLLIElement>(null);
	const closing = useRef<gsap.core.Timeline | null>(null);
	const fold = useFold(folded);
	const bodyId = useId();
	const character = useCharacterApiRef();
	const { contextSafe } = useGSAP({ scope: ref });
	const name = `${role.title} at ${role.company}`;

	const close = contextSafe((event: React.MouseEvent<HTMLButtonElement>) => {
		const item = ref.current;
		const button = event.currentTarget;
		if (!item || closing.current?.isActive()) return;
		character.current?.say('close');
		if (prefersReducedMotion()) return;
		closing.current = closeIntoIcon(item, () => button.focus({ preventScroll: true }));
	});

	return (
		<li ref={ref} className='card editor' data-editor>
			<div className='editor-bar'>
				<WindowDots
					name={name}
					bodyId={bodyId}
					minimised={folded}
					maximised={focused}
					maximiseLabel={`Focus on ${name}`}
					onClose={close}
					onMinimise={onMinimise}
					onMaximise={onFocus}
				/>
				<span className='editor-tab' aria-hidden='true'>
					{fileName(role.company)}
				</span>
			</div>
			<h2 className='sr-only'>{name}</h2>
			<div ref={fold.ref} id={bodyId} className='editor-body' hidden={fold.hidden}>
				<pre className='editor-code'>
					<code>
						<Line>
							<Tok kind='kw'>const</Tok>
							<Tok kind='punct'>{' role = {'}</Tok>
						</Line>
						<Field name='title'>
							<Tok kind='str'>{`'${role.title}'`}</Tok>
						</Field>
						<Field name='company'>
							{role.url ? (
								<a href={role.url} className='tok-str link-ink' aria-label={role.company} data-tok>
									{`'${role.company}'`}
								</a>
							) : (
								<Tok kind='str'>{`'${role.company}'`}</Tok>
							)}
						</Field>
						<Field name='location'>
							<Tok kind='str'>{`'${role.location}'`}</Tok>
						</Field>
						<Field name='period'>
							<Tok kind='str'>{`'${role.period}'`}</Tok>
						</Field>
						<Line>
							<Tok kind='punct'>{'};'}</Tok>
						</Line>
					</code>
				</pre>
				<div data-editor-rest>
					<div className='editor-rest'>
						<ul className='list-disc space-y-2 pl-5 leading-relaxed text-ink-soft marker:text-ink'>
							{role.highlights.map((highlight) => (
								<li key={highlight}>{highlight}</li>
							))}
						</ul>
						<h3 className='eyebrow mt-5'>Tools</h3>
						<ul className='mt-2 flex flex-wrap gap-2'>
							{role.tools.map((tool) => (
								<li key={tool} className='chip'>
									{tool}
								</li>
							))}
						</ul>
					</div>
				</div>
			</div>
		</li>
	);
}

/** Each role is a code editor that types itself out of the icon's `</>` window. */
export function Work({ title }: { title: string }) {
	const root = useRef<HTMLDivElement>(null);
	const editor = useWorkEditor(root);
	const character = useCharacterApiRef();
	const [minimised, setMinimised] = useState<ReadonlySet<number>>(new Set());
	const [focused, setFocused] = useState<number | null>(null);

	const toggleMinimised = (index: number, folded: boolean) => {
		if (folded && focused !== null && focused !== index) {
			// Restoring a role folded by another's focus ends the focus instead.
			setFocused(null);
			return;
		}
		setMinimised((current) => {
			const next = new Set(current);
			if (folded) next.delete(index);
			else next.add(index);
			return next;
		});
	};

	const toggleFocus = (index: number) => {
		if (focused === index) {
			setFocused(null);
			return;
		}
		character.current?.say('focus');
		setFocused(index);
		setMinimised((current) => {
			const next = new Set(current);
			next.delete(index);
			return next;
		});
	};

	return (
		<div ref={root}>
			<PanelHeader icon={<WorkHead />} title={title} hero>
				<div data-panel-fade>
					{editor.canReplay && (
						<div className='mt-4'>
							<button type='button' className='button-primary text-sm' onClick={editor.replay}>
								Type it again
							</button>
						</div>
					)}
				</div>
			</PanelHeader>
			<div data-panel-fade>
				<ol className='space-y-6'>
					{experience.map((role, index) => {
						const folded = minimised.has(index) || (focused !== null && focused !== index);
						return (
							<RoleEditor
								key={`${role.company}-${role.period}`}
								role={role}
								focused={focused === index}
								folded={folded}
								onMinimise={() => toggleMinimised(index, folded)}
								onFocus={() => toggleFocus(index)}
							/>
						);
					})}
				</ol>
			</div>
		</div>
	);
}
