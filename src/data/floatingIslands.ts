// V25 (S283 to S285): texts and files of the Floating Islands page that are not fields of FullProject
// (allProjects.ts): the video in a phone at the top, the alt texts of the 14 screens, the 2 large
// images after the gallery and the credits. Read by components/FloatingIslandsVideo.astro and
// components/FloatingIslandsExtras.astro, and by work/[slug].astro (alt texts of the screens).
const D = '/floating-islands';

// S284: the video (file of David, not re-encoded), its first image (poster) and the phone frame.
export const FI_VIDEO = {
	src: `${D}/floating-islands-video-30s-v11-web.mp4`,
	poster: `${D}/floating-islands-video-poster.webp`,
	frame: `${D}/floating-islands-phone-frame.webp`,
	label: 'Floating Islands gameplay video, 30 seconds, with sound',
	play: 'Play video', // V26 ajout 6, S323 f: the label follows the state (was 'Play video with sound')
	pause: 'Pause video',
	sound: 'Turn on your speakers or headphones.', // V26, S314 (was "Sound on: turn on your speakers or put on headphones.")
	watch: 'Watch bigger', // V25 ajout 4, S298 a; V25 ajout 6, S306 (was "Watch full screen")
};

// S290 (V25 ajout 1; replaces the empty composition layer and FI_COMPOSITION_BACKGROUND of the V25): David's
// composition around the phone, 3 transparent images made for the zone x 2 (left and right 400 x 880, over 24 x 880),
// lossless WebP. Shown from 640 px only (S289 c). Places: components/FloatingIslandsVideo.astro.
// V25 ajout 4, S297 d: the same 3 images re-exported at x 3 by CL2 (left and right 600 x 1 320, over 36 x 1 320),
// WebP quality 90 with transparency, same names (the zone is 750 x 550 on desktop now).
export const FI_COMPOSITION = {
	left: `${D}/floating-islands-composition-left.webp`,
	right: `${D}/floating-islands-composition-right.webp`,
	over: `${D}/floating-islands-composition-over-phone.webp`,
};

// S283 c 4: alt text of each screen, from its file name ("02-lucky-wheel" -> "Floating Islands – Lucky wheel screen").
export function fiScreenAlt(url: string): string {
	const name = url.split('/').pop()!.replace(/^floating-islands-screen-\d+-/, '').replace(/\.\w+$/, '').replace(/-/g, ' ');
	return `Floating Islands – ${name.charAt(0).toUpperCase()}${name.slice(1)} screen`;
}

// S283 d: the 2 large images after the gallery (files 2 400 px wide, also in 1 200 and 1 800 px).
// V25 ajout 2, S292 + S293: each one also has a MOBILE version (one column for Design System, 2 columns for the
// bento; files 1 368 px wide = 342 x 4, also in 684 and 1 026 px), shown under 1 024 px, 600 px wide at most.
export const FI_IMAGES = [
	{ title: 'Game assets', alt: 'Floating Islands – Game assets', file: `${D}/floating-islands-game-assets`, w: 2400, h: 7160, mobile: { file: `${D}/floating-islands-assets-bento-mobile`, w: 1368, h: 16168 } },
	{ title: 'Design System Foundation', alt: 'Floating Islands – Design System Foundation', file: `${D}/floating-islands-design-system-foundation`, w: 2400, h: 5373, mobile: { file: `${D}/floating-islands-design-system-foundation-mobile`, w: 1368, h: 14680 } }, // V29 ajout 4, S346: new files (mobile 15430 -> 14680)
];

// S285: credits of the sound and the music, word for word ("Market on the Sea" in curly quotes, S285 c);
// the links open in a new tab with the ↗ of the site (2 px after the text).
// V26, S312: one line per credit (5 lines, no more "·"); the links do not change.
// V31, S353: the credits are a folding block (components/GameCredits.astro), one entry per credit: a title, a
// licence tag (with a link only when the licence asks for it: CC BY), an optional text, the author link.
// Order (rule for every game): CC BY first, then CC0 (music first), then the other licences. Texts word for word
// (v31.md version 2, 1.6). V32, S363 (question 2, answer B of David, 10/12 19:10): "StarNinjas" alone (was
// "StarNinjas (OpenGameArt)", too wide with its ↗ in a 320 px card).
// V31 ajout 1: no more "by" / "via" in the texts, "and" -> "&"; tag.short = the shorter tag text shown from 390 to
// 767 px only ("Pixabay licence" -> "Pixabay").
export type GameCredit = { title: string; tag: { text: string; href?: string; short?: string }; text?: string; wrap?: boolean; link: { text: string; href: string } }; // V34 ajout 5, 9.4: wrap = this text may wrap at every width (a title too long for a card)
export const FI_CREDITS: GameCredit[] = [
	{ title: 'Music', tag: { text: 'CC BY 3.0', href: 'https://creativecommons.org/licenses/by/3.0/' }, text: '“Market on the Sea” (edited)', link: { text: 'Jonathan Shaw', href: 'https://jshaw.co.uk' } },
	{ title: 'Sound effects', tag: { text: 'CC0' }, link: { text: 'Kenney', href: 'https://kenney.nl' } },
	{ title: 'Coin sounds', tag: { text: 'CC0' }, link: { text: 'StarNinjas', href: 'https://opengameart.org/users/starninjas' } },
];
