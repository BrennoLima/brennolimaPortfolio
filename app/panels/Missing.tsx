import { Link } from 'react-router';

export function Missing() {
	return (
		<div className='space-y-6'>
			<p className='max-w-lg text-lg leading-relaxed text-lilac'>
				This page wandered off, or never existed. Everything else is one click away.
			</p>
			<Link to='/' className='button-primary'>
				Back to the start
			</Link>
		</div>
	);
}
