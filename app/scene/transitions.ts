import gsap from 'gsap';

const random = gsap.utils.random;

const orbitItems = (stage: HTMLElement) =>
	gsap.utils.toArray<HTMLElement>(stage.querySelectorAll('[data-orbit-item]'));

/** Where an orbit icon flies to when the scene clears: straight out from the stage centre. */
function scatterOffset(stage: HTMLElement, item: HTMLElement) {
	const stageBox = stage.getBoundingClientRect();
	const box = item.getBoundingClientRect();
	const dx = box.left + box.width / 2 - Number(gsap.getProperty(item, 'x')) - (stageBox.left + stageBox.width / 2);
	const dy = box.top + box.height / 2 - Number(gsap.getProperty(item, 'y')) - (stageBox.top + stageBox.height / 2);
	const length = Math.hypot(dx, dy) || 1;
	const distance = Math.max(window.innerWidth, window.innerHeight) * 0.75;
	return { x: (dx / length) * distance, y: (dy / length) * distance };
}

export function scatterOrbit(stage: HTMLElement, reduce: boolean) {
	orbitItems(stage).forEach((item) => {
		gsap.to(item, {
			...(reduce ? { x: 0, y: 0 } : scatterOffset(stage, item)),
			scale: reduce ? 1 : 0.6,
			rotation: reduce ? 0 : random(-25, 25),
			autoAlpha: 0,
			duration: reduce ? 0.25 : 0.7,
			ease: 'power2.in',
			overwrite: 'auto',
		});
	});
}

/** Hide one orbit icon on the spot, parked where it would have scattered to. */
export function parkOrbitItem(stage: HTMLElement, id: string) {
	const item = stage.querySelector<HTMLElement>(`[data-orbit-item="${id}"]`);
	if (!item) return;
	gsap.killTweensOf(item);
	gsap.set(item, { ...scatterOffset(stage, item), scale: 0.6, autoAlpha: 0 });
}

export function gatherOrbit(stage: HTMLElement, reduce: boolean, delay = 0.15) {
	gsap.to(orbitItems(stage), {
		x: 0,
		y: 0,
		scale: 1,
		rotation: 0,
		autoAlpha: 1,
		duration: reduce ? 0.3 : 1,
		ease: 'power3.out',
		stagger: reduce ? 0 : 0.07,
		delay,
		overwrite: 'auto',
	});
}

export function placeOrbit(stage: HTMLElement, mode: 'home' | 'section') {
	orbitItems(stage).forEach((item) => {
		gsap.killTweensOf(item);
		if (mode === 'home') gsap.set(item, { x: 0, y: 0, scale: 1, rotation: 0, autoAlpha: 1 });
		else gsap.set(item, { ...scatterOffset(stage, item), scale: 0.6, autoAlpha: 0 });
	});
}

export function fadeIntro(stage: HTMLElement, visible: boolean, reduce: boolean, delay = 0) {
	const intro = stage.querySelector('[data-intro]');
	if (!intro) return;
	gsap.to(intro, {
		autoAlpha: visible ? 1 : 0,
		y: visible || reduce ? 0 : -16,
		duration: visible ? 0.6 : 0.3,
		delay,
		overwrite: 'auto',
	});
}

export function startBobbing(stage: HTMLElement) {
	return gsap.utils.toArray<HTMLElement>(stage.querySelectorAll('[data-bob]')).map((bob, i) =>
		gsap.fromTo(
			bob,
			{ y: -6 },
			{ y: 6, duration: 2.6, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: i * 0.3 }
		)
	);
}
