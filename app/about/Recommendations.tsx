import { useEffect, useRef, useState } from 'react';
import { recommendations, recommendationsUrl } from '~/content';
import { ArrowUpRightIcon } from '~/ui/icons';
import { prefersReducedMotion } from '~/ui/useReducedMotion';

/**
 * The recommendations as a carousel: one per slide, snapped in a horizontal scroller so it
 * still swipes without JavaScript. With it, buttons and dots move between slides. No autoplay.
 */
export function Recommendations() {
	const track = useRef<HTMLUListElement>(null);
	const [current, setCurrent] = useState(0);
	const [ready, setReady] = useState(false);
	const count = recommendations.length;

	useEffect(() => setReady(true), []);

	useEffect(() => {
		const el = track.current;
		if (!el) return;
		let frame = 0;
		const onScroll = () => {
			cancelAnimationFrame(frame);
			frame = requestAnimationFrame(() => setCurrent(Math.round(el.scrollLeft / el.clientWidth)));
		};
		el.addEventListener('scroll', onScroll, { passive: true });
		return () => {
			cancelAnimationFrame(frame);
			el.removeEventListener('scroll', onScroll);
		};
	}, []);

	// The track takes the shown slide's height, so a short quote doesn't sit in a tall box.
	useEffect(() => {
		const el = track.current;
		const slide = el?.children[current];
		if (!el || !(slide instanceof HTMLElement)) return;
		const fit = () => (el.style.height = `${slide.offsetHeight}px`);
		fit();
		const observer = new ResizeObserver(fit);
		observer.observe(slide);
		return () => observer.disconnect();
	}, [current]);

	const show = (index: number) => {
		const el = track.current;
		if (!el) return;
		const next = (index + count) % count;
		el.scrollTo({ left: next * el.clientWidth, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
		setCurrent(next);
	};

	return (
		<section aria-labelledby='kind-words' aria-roledescription='carousel' data-quotes>
			<div className='mb-4 flex items-center justify-between gap-4'>
				<h2 id='kind-words' className='eyebrow-on-dark'>
					Kind words
				</h2>
				{ready && (
					<div className='flex items-center gap-2'>
						<button type='button' className='carousel-arrow' aria-label='Previous recommendation' onClick={() => show(current - 1)}>
							<span aria-hidden='true'>←</span>
						</button>
						<p className='min-w-12 text-center text-sm font-semibold text-mist' aria-live='polite'>
							{current + 1} of {count}
						</p>
						<button type='button' className='carousel-arrow' aria-label='Next recommendation' onClick={() => show(current + 1)}>
							<span aria-hidden='true'>→</span>
						</button>
					</div>
				)}
			</div>

			<ul
				ref={track}
				className='carousel-track quote-list'
				data-ready={ready || undefined}
				tabIndex={0}
				aria-label='Recommendations'
			>
				{recommendations.map((rec, index) => (
					<li
						key={rec.name}
						className='carousel-slide'
						aria-roledescription='slide'
						aria-label={`${index + 1} of ${count}: ${rec.name}`}
						data-quote
					>
						<figure className='card flex h-full flex-col'>
							<blockquote className='flex-1 space-y-3 leading-relaxed text-ink'>								{rec.quote.map((paragraph) => (
									<p key={paragraph}>{paragraph}</p>
								))}
							</blockquote>
							<figcaption className='mt-5 flex items-center gap-3 border-t-2 border-dashed border-ink-soft pt-4'>
								<span className='letter-badge size-10 text-base' aria-hidden='true'>
									{rec.name.charAt(0)}
								</span>
								<span className='text-sm'>
									<span className='block font-semibold text-ink'>{rec.name}</span>
									<span className='block text-ink-soft'>
										{rec.title} · {rec.relation} · {rec.date}
									</span>
								</span>
							</figcaption>
						</figure>
					</li>
				))}
			</ul>

			<div className='mt-5 flex flex-wrap items-center justify-between gap-4'>
				{ready && (
					<div className='flex gap-1'>
						{recommendations.map((rec, index) => (
							<button
								key={rec.name}
								type='button'
								className='carousel-dot'
								aria-label={`Show ${rec.name}’s recommendation`}
								aria-current={index === current || undefined}
								onClick={() => show(index)}
							/>
						))}
					</div>
				)}
				<a href={recommendationsUrl} className='button-ghost text-sm'>
					See them on LinkedIn
					<ArrowUpRightIcon />
				</a>
			</div>
		</section>
	);
}
