// V29 (S334 to S336): texts and files of the Pirate Stash Isles page that are not fields of FullProject
// (allProjects.ts), built on the model of data/floatingIslands.ts: the phone at the top, the alt texts of the 40
// screens and the 2 large images after the gallery. Read by components/FloatingIslandsVideo.astro and
// components/FloatingIslandsExtras.astro (shared by the 2 games, props), and by work/[slug].astro (alt texts).
import { FI_VIDEO } from './floatingIslands';
const D = '/pirate-stash-isles';

// S334: the top visual. The phone frame is the one of Floating Islands (same file, S334 a 4).
// V29 ajout 5, S349: the video of game B (73 s), validated by David on 09/12; new poster (its 1st image, loading 0 %). V29 ajout 8, S358.1 : new video (faster version, BT.709 colours), first customer whole, then a finger swipe
export const PSI_VIDEO = {
	src: `${D}/pirate-stash-isles-video-web.mp4`,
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
// (files 1 368 px wide, also 684 and 1 026 px). V29 ajout 5, S350: credits below (PSI_CREDITS).
export const PSI_IMAGES = [
	{ title: 'Game assets', alt: 'Pirate Stash Isles – Game assets', file: `${D}/pirate-stash-isles-game-assets`, w: 2400, h: 8066, mobileParts: [{ file: `${D}/pirate-stash-isles-assets-bento-mobile-1`, w: 1368, h: 10102 }, { file: `${D}/pirate-stash-isles-assets-bento-mobile-2`, w: 1368, h: 12457 }] },
	{ title: 'Design System Foundation', alt: 'Pirate Stash Isles – Design System Foundation', file: `${D}/pirate-stash-isles-design-system-foundation`, w: 2400, h: 7318, mobileParts: [{ file: `${D}/pirate-stash-isles-design-system-foundation-mobile-1`, w: 1368, h: 10935 }, { file: `${D}/pirate-stash-isles-design-system-foundation-mobile-2`, w: 1368, h: 11161 }] }, // V29 ajout 4, S347: new files (7352 -> 7318; parts 7648 + 14348 -> 10935 + 11161)
];

// V29 ajout 5, S350: credits of the sounds and the music, one line per credit, like FI_CREDITS (same type); the links
// open in a new tab with the ↗ of the site (components/FloatingIslandsExtras.astro).
export const PSI_CREDITS: (string | { text: string; href: string })[][] = [
	['Credits:'],
	['Sound effects: ', { text: 'JC Sounds, Pirate Pack Vol 1 (OpenGameArt)', href: 'https://opengameart.org/node/180582' }, ', ', { text: 'CC BY 4.0', href: 'https://creativecommons.org/licenses/by/4.0/' }],
	['Sound effects by ', { text: 'wobbleboxx (OpenGameArt)', href: 'https://opengameart.org/content/level-up-power-up-coin-get-13-sounds' }, ', CC0'],
	['UI sounds by ', { text: 'Robin Lamb (OpenGameArt)', href: 'https://opengameart.org/content/ui-sound-effects-button-clicks-user-feedback-notifications' }, ', CC0'],
	['Pop sound by ', { text: 'farfadet46 (OpenGameArt)', href: 'https://opengameart.org/content/bubbles-pop' }, ', CC0'],
	['Music: “A Sailor’s Chant” by ', { text: 'Thimras (OpenGameArt)', href: 'https://opengameart.org/content/a-sailors-chant' }, ', CC0'],
	['Voices: “Amazing!” by GFX Sounds and “Oh yeah!” by SmartSound FX, via ', { text: 'Uppbeat', href: 'https://uppbeat.io' }],
	['Pirate laugh by Apple Hill Studios, via ', { text: 'Pixabay', href: 'https://pixabay.com' }],
];
