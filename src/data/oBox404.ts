// V34 ajout 5: texts and files of the O-Box 404 page that are not fields of FullProject (allProjects.ts), built on
// the model of data/pirateStashIsles.ts: the phone at the top, the alt texts of the 80 screens, the 2 large images
// after the gallery and the credits. Read by components/FloatingIslandsVideo.astro and
// components/FloatingIslandsExtras.astro (shared by the 3 games, props), and by work/[slug].astro (alt texts).
import { FI_VIDEO } from './floatingIslands';
import type { GameCredit } from './floatingIslands';
const D = '/o-box-404';

// Points 4.3, 5 and 6.2: the gameplay video (2 min 53 s) and its poster (its 1st image, loading 0 %). The phone frame
// and the short texts are the ones of Floating Islands. The video is served in pieces by functions/o-box-404/.
export const OBX_VIDEO = {
	src: `${D}/o-box-404-video-web.mp4`,
	poster: `${D}/o-box-404-video-poster.webp`,
	frame: FI_VIDEO.frame,
	label: 'O-Box 404 gameplay video, with sound',
	play: FI_VIDEO.play,
	pause: FI_VIDEO.pause,
	sound: FI_VIDEO.sound,
	watch: FI_VIDEO.watch,
};

// Point 4.2: David's decor around the phone, ONE transparent image that covers the whole zone (1 800 x 1 320 = the
// 600 x 440 zone x 3), under the phone; nothing over the phone. WebP quality 90 with transparency. No animation.
export const OBX_COMPOSITION = {
	back: `${D}/o-box-404-composition-back.webp`,
};

// Point 7.4: alt text of each screen, from its file name, without the number and its letter
// ("65b-mega-box-odds" -> "O-Box 404 – Mega box odds screen").
export function obxScreenAlt(url: string): string {
	const name = url.split('/').pop()!.replace(/^o-box-404-screen-\d+[a-z]?-/, '').replace(/\.\w+$/, '').replace(/-/g, ' ');
	return `O-Box 404 – ${name.charAt(0).toUpperCase()}${name.slice(1)} screen`;
}

// Point 8: the 2 large images after the gallery (desktop files 2 400 px wide, also 1 200 and 1 800 px). Their MOBILE
// version is in 2 parts (taller than the WebP limit as one file), shown one under the other with no space (files
// 1 368 px wide, also 684 and 1 026 px). The Design System files have transparent corners (WebP with transparency).
export const OBX_IMAGES = [
	{ title: 'Game assets', alt: 'O-Box 404 – Game assets', file: `${D}/o-box-404-game-assets`, w: 2400, h: 8960, mobileParts: [{ file: `${D}/o-box-404-assets-bento-mobile-1`, w: 1368, h: 11787 }, { file: `${D}/o-box-404-assets-bento-mobile-2`, w: 1368, h: 12787 }] },
	{ title: 'Design System Foundation', alt: 'O-Box 404 – Design System Foundation', file: `${D}/o-box-404-design-system-foundation`, w: 2400, h: 8499, mobileParts: [{ file: `${D}/o-box-404-design-system-foundation-mobile-1`, w: 1368, h: 14941 }, { file: `${D}/o-box-404-design-system-foundation-mobile-2`, w: 1368, h: 15692 }] },
];

// Point 9: the credits, all CC0 (tag without a link), music first (components/GameCredits.astro).
export const OBX_CREDITS: GameCredit[] = [
	{ title: 'Music', tag: { text: 'CC0' }, text: '“Funky Disco Beats to Boogie/Woogie to”', wrap: true, link: { text: 'Fupi', href: 'https://opengameart.org/content/funky-disco-beats-to-boogiewoogie-to' } }, // 9.4: the only text that may wrap
	{ title: 'Sound effects', tag: { text: 'CC0' }, text: '100 CC0 SFX', link: { text: 'rubberduck', href: 'https://opengameart.org/content/100-cc0-sfx' } },
	{ title: 'Sound effects', tag: { text: 'CC0' }, text: '100 CC0 SFX #2', link: { text: 'rubberduck', href: 'https://opengameart.org/content/100-cc0-sfx-2' } },
	{ title: 'Retro sounds', tag: { text: 'CC0' }, text: '50 CC0 retro / synth SFX', link: { text: 'rubberduck', href: 'https://opengameart.org/content/50-cc0-retro-synth-sfx' } },
	{ title: 'Pop sounds', tag: { text: 'CC0' }, text: '3 Pop Sounds', link: { text: 'wubitog', href: 'https://opengameart.org/content/3-pop-sounds' } },
];
