// V29 (S334 to S336): texts and files of the Pirate Stash Isles page that are not fields of FullProject
// (allProjects.ts), built on the model of data/floatingIslands.ts: the phone at the top, the alt texts of the 40
// screens and the 2 large images after the gallery. Read by components/FloatingIslandsVideo.astro and
// components/FloatingIslandsExtras.astro (shared by the 2 games, props), and by work/[slug].astro (alt texts).
import { FI_VIDEO } from './floatingIslands';
const D = '/pirate-stash-isles';

// S334: the top visual. The phone frame is the one of Floating Islands (same file, S334 a 4).
// S334 d: THE VIDEO ARRIVES WITH A LATER CONSIGNE (v29-ajout-2 or later; V29 ajout 1). To show it, put its path in `src` (one line), e.g.
//   src: `${D}/pirate-stash-isles-video-web.mp4`,
// While `src` is empty, the phone shows only the poster: no Play, no sound line, no "Watch bigger".
export const PSI_VIDEO = {
	src: '',
	poster: `${D}/pirate-stash-isles-video-poster.webp`,
	frame: FI_VIDEO.frame,
	label: 'Pirate Stash Isles gameplay video, with sound',
	play: FI_VIDEO.play,
	pause: FI_VIDEO.pause,
	sound: FI_VIDEO.sound,
	watch: FI_VIDEO.watch,
};

// S334 b: David's decor around the phone, ONE transparent image that covers the whole zone (1 800 x 1 320 = the
// 600 x 440 zone x 3), under the phone; nothing over the phone. WebP quality 90 with transparency.
export const PSI_COMPOSITION = {
	back: `${D}/pirate-stash-isles-composition-back.webp`,
};

// S335 c: alt text of each screen, from its file name, without the number and its letter
// ("17c-haggle-dagger-throw" -> "Pirate Stash Isles – Haggle dagger throw screen").
export function psiScreenAlt(url: string): string {
	const name = url.split('/').pop()!.replace(/^pirate-stash-isles-screen-\d+[a-z]?-/, '').replace(/\.\w+$/, '').replace(/-/g, ' ');
	return `Pirate Stash Isles – ${name.charAt(0).toUpperCase()}${name.slice(1)} screen`;
}

// V29 ajout 1, S341: the Design System files have transparent corners now (WebP with transparency).
// S336: the 2 large images after the gallery (desktop files 2 400 px wide, also 1 200 and 1 800 px). Their MOBILE
// version is in 2 parts (taller than the WebP limit as one file), shown one under the other with no space
// (files 1 368 px wide, also 684 and 1 026 px). No credits on this page yet (S336 d).
export const PSI_IMAGES = [
	{ title: 'Game assets', alt: 'Pirate Stash Isles – Game assets', file: `${D}/pirate-stash-isles-game-assets`, w: 2400, h: 8066, mobileParts: [{ file: `${D}/pirate-stash-isles-assets-bento-mobile-1`, w: 1368, h: 10102 }, { file: `${D}/pirate-stash-isles-assets-bento-mobile-2`, w: 1368, h: 12457 }] },
	{ title: 'Design System Foundation', alt: 'Pirate Stash Isles – Design System Foundation', file: `${D}/pirate-stash-isles-design-system-foundation`, w: 2400, h: 7318, mobileParts: [{ file: `${D}/pirate-stash-isles-design-system-foundation-mobile-1`, w: 1368, h: 10935 }, { file: `${D}/pirate-stash-isles-design-system-foundation-mobile-2`, w: 1368, h: 11161 }] }, // V29 ajout 4, S347: new files (7352 -> 7318; parts 7648 + 14348 -> 10935 + 11161)
];
