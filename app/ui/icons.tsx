import type { ReactNode, SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement>;

function Icon({ children, ...props }: IconProps & { children: ReactNode }) {
	return (
		<svg
			viewBox='0 0 24 24'
			width='1.25em'
			height='1.25em'
			fill='none'
			stroke='currentColor'
			strokeWidth='2'
			strokeLinecap='round'
			strokeLinejoin='round'
			aria-hidden='true'
			focusable='false'
			{...props}
		>
			{children}
		</svg>
	);
}

export const ArrowLeftIcon = (props: IconProps) => (
	<Icon {...props}>
		<path d='M19 12H5M11 18l-6-6 6-6' />
	</Icon>
);

export const ArrowUpRightIcon = (props: IconProps) => (
	<Icon {...props}>
		<path d='M7 17 17 7M8 7h9v9' />
	</Icon>
);

export const MenuIcon = (props: IconProps) => (
	<Icon {...props}>
		<path d='M4 7h16M4 12h16M4 17h16' />
	</Icon>
);

export const CloseIcon = (props: IconProps) => (
	<Icon {...props}>
		<path d='M6 6l12 12M18 6 6 18' />
	</Icon>
);

export const MailIcon = (props: IconProps) => (
	<Icon {...props}>
		<rect x='3' y='5' width='18' height='14' rx='2' />
		<path d='m3 7 9 6 9-6' />
	</Icon>
);

export const CopyIcon = (props: IconProps) => (
	<Icon {...props}>
		<rect x='9' y='9' width='12' height='12' rx='2' />
		<path d='M5 15V5a2 2 0 0 1 2-2h10' />
	</Icon>
);

export const CheckIcon = (props: IconProps) => (
	<Icon {...props}>
		<path d='m5 12 5 5 9-10' />
	</Icon>
);

export const DownloadIcon = (props: IconProps) => (
	<Icon {...props}>
		<path d='M12 4v11M7 10l5 5 5-5M5 20h14' />
	</Icon>
);

export const MapPinIcon = (props: IconProps) => (
	<Icon {...props}>
		<path d='M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z' />
		<circle cx='12' cy='9' r='2.5' />
	</Icon>
);

export const GitHubIcon = (props: IconProps) => (
	<svg viewBox='0 0 24 24' width='1.25em' height='1.25em' fill='currentColor' aria-hidden='true' focusable='false' {...props}>
		<path d='M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.56-.29-5.25-1.28-5.25-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.7 5.38-5.27 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5z' />
	</svg>
);

export const LinkedInIcon = (props: IconProps) => (
	<svg viewBox='0 0 24 24' width='1.25em' height='1.25em' fill='currentColor' aria-hidden='true' focusable='false' {...props}>
		<path d='M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z' />
	</svg>
);
