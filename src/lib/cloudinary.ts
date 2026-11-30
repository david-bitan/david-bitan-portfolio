// A gallery URL may carry its own fix-up first (e.g. `c_crop,w_375,g_west/`
// to cut a scrollbar baked into a capture). The preset goes after it, so the
// crop runs first and the original file on Cloudinary is never touched.
//
// V20, S234: the site no longer loads anything from res.cloudinary.com. cldUrl() builds the Cloudinary
// address exactly as before (it stays the name of the image); cld() gives the local copy of the very file
// Cloudinary served for that address (src/data/cldLocal.ts, made by scripts/cloudinary-local.py).
// No local file: the build stops with a clear message, never a quiet fallback to Cloudinary.
import { CLD_LOCAL } from '../data/cldLocal';
export function cldUrl(url: string, transform: string): string {
	return url.replace(/\/upload\/((?:[a-z]{1,3}_[^/]+\/)*)/, (_m, pre) => `/upload/${pre}${transform}/`);
}
function local(address: string, kind: 'file' | 'og' = 'file'): string {
	if (!address.includes('res.cloudinary.com')) return address;
	const f = CLD_LOCAL[address]?.[kind];
	if (!f) {
		throw new Error(
			`[cloudinary-local] No local file for this Cloudinary address (${kind}):\n  ${address}\n` +
			'Run: npm run build, python3 scripts/cloudinary-local.py scan, download, install, then build again.'
		);
	}
	return f;
}
export function cld(url: string, transform: string): string {
	return local(cldUrl(url, transform));
}
// An address already written whole in the data (e.g. a card thumbnail with its own layer): its local copy.
export function cldFile(address: string): string {
	return local(address);
}
// The share image (og:image, twitter:image, JSON-LD): the file Cloudinary serves with "Accept: */*" (as LinkedIn).
export function cldOg(url: string, transform: string): string {
	return local(cldUrl(url, transform), 'og');
}
// The address the Work pages' script used to ask Cloudinary for, to learn an image's true width
// ("probe", c_limit,w_9999): its local copy, read by the script instead (data-probe).
export function cldProbe(url: string, transform: string): string {
	const probe = cldUrl(url, transform).replace(/\/upload\/(c_[^/]+\/)?/, '/upload/c_limit,w_9999,q_100,f_auto/');
	return local(probe);
}

// Detects tall mobile-viewport screenshots (folder/filename contains "mobile")
// mixed into project galleries alongside desktop shots. These are narrow
// source images — forcing them through a 4:3 crop upscales a thin sliver of
// pixels and comes out blurry, so they get a different, non-cropping treatment.
export function isMobileShot(url: string): boolean {
	return /mobile/i.test(url);
}

// g_north (not g_auto) so crops keep the top of the image — the part of a UI
// screenshot that actually identifies it — instead of a "smart" crop that can
// land anywhere.
// "Large" cards (Selected Work grid, Work grid, case-study gallery) get enough
// width to stay sharp at 2x pixel density; "small" thumbnails (Craft grid) get less.
// Quality policy: David’s Cloudinary uploads are already WebP q=90. Passing
// them through Cloudinary’s default `q_auto:best` (~85) re-compresses them,
// noticeably softening UI screenshots (menus, text, thin lines). We force
// `q_100` so Cloudinary re-encodes at the maximum quality — bigger files,
// but the visual fidelity matches what David sees in Figma.
export const PORTRAIT = 'c_fill,ar_3:4,g_north,q_100,f_auto,fl_progressive,w_1200';
export const LANDSCAPE = 'c_fill,ar_4:3,g_north,q_100,f_auto,fl_progressive,w_1200';
export const SQUARE = 'c_fill,ar_1:1,g_north,q_100,f_auto,fl_progressive,w_800';

// For mobile screenshots INSIDE the project-page grid thumbnail (aspect 4/3
// frame, ~280px CSS wide at 4-col): h_800 is enough. c_limit only ever
// downscales — never crops, never upscales past the source — so tall shots
// stay sharp inside the small frame.
// (fl_no_upscale would express the same intent on top of c_fit, but this
// Cloudinary account rejects it with a 400, so c_limit is used instead.)
export const FIT_TALL = 'c_limit,h_800,q_100,f_auto,fl_progressive';

// Lightbox main image, LANDSCAPE. v100: capped w_2400 → w_2000 because @2x
// source uploads (Top5 Article 3896×19972, Lineup 3840×18530) blow past the
// Cloudinary Free tier 25 MP output cap when transformed to w_2400 (~29-32 MP
// output → HTTP 400). w_2000 output on Article = 2000×10252 = 20.5 MP → safe.
// Trade-off: slightly less crisp on 4K displays, but no broken images.
export const FULL = 'c_limit,w_2000,q_100,f_auto,fl_progressive';

// Lightbox main image, TALL (mobile screenshots up to 16000px high).
// Was `c_limit,h_2400`, but that capped HEIGHT — a 375x16000 source came out
// 56x2400px (a squished sliver). Switched to `c_scale,w_1200` which caps
// WIDTH (upscales narrow mobile sources to a legible ~1200px wide) and lets
// HEIGHT grow proportionally — the lightbox scrolls the tall image vertically
// like a real phone screen.
// c_limit (never upscale) instead of c_scale — David’s rule: no upscale ever.
// A tall mobile source narrower than 1200px is served at its true native
// width; the browser handles fit-to-viewport in the (now unused) lightbox.
export const FULL_TALL = 'c_limit,w_1200,q_100,f_auto,fl_progressive';

// Mobile screenshot preset for the project-page grid. Rendered at 375px CSS
// (the true native width of the source designs). c_limit (never upscale) is
// non-negotiable per David — we accept that on retina the browser stretches
// the 375 source to 750 device pixels rather than serving an interpolated
// 750-wide file, because interpolated upscales look worse than a straight
// browser stretch on UI mockups (soft type, halos on borders).
export const MOBILE = 'c_limit,w_800,q_100,f_auto,fl_progressive';

// srcset only proposes widths ≤ source width — c_limit never upscales.
// v093 bump: added 1125 (mobile design @3x) so if David re-exports mobile
// screens at Figma 2x/3x, the retina browsers can actually fetch a matching
// variant. Sources currently at 375 native (1x export) will still return 375
// for all three requests — no gain in that case, no regression either.
export function mobileSrcset(url: string): string {
	return [375, 750, 1125]
		.map((w) => `${cld(url, `c_limit,w_${w},q_100,f_auto,fl_progressive`)} ${w}w`)
		.join(', ');
}

// Build a srcset spanning 1200 → 3200 CSS px, so the browser picks the
// right density for the current viewport / DPR instead of the biggest one
// every time. Landscape only — tall mobile screenshots have a fixed narrow
// width so a single high-res version is simpler.
//
// Widths chosen to stay under Cloudinary Free tier’s 25 MP output cap when
// applied to very tall @2x screenshots. v100 update: after David bulk-uploaded
// Top5 at @2x (Article 3896×19972 = 77.8 MP source, Lineup 3840×18530 = 71.2
// MP source), the w_2400 and w_3200 variants blew past 25 MP output cap and
// returned HTTP 400 → broken images live. New cap: [1200, 1600, 2000]. On
// Article source: w_2000 output = 2000×10252 = 20.5 MP → safe. Loses a bit
// of crispness on 4K screens (no >2000w variant) but no broken images.
export function landscapeSrcset(url: string): string {
	return [1200, 1600, 2000]
		.map((w) => `${cld(url, `c_limit,w_${w},q_100,f_auto,fl_progressive`)} ${w}w`)
		.join(', ');
}

// ---- Masonry galleries (MasonryGallery.astro, CL2 13/11) ----
// Key of an image in src/data/imageSizes.ts: the Cloudinary public id with its
// folder (no version, no transform), or the path of a file in public/.
export function imageKey(url: string): string {
	const i = url.indexOf('/upload/');
	if (i < 0) return url;
	return url.slice(i + 8).replace(/^(?:[a-z]{1,3}_[^/]+\/)*/, '').replace(/^v\d+\//, '');
}

// Pixel size of a gallery image as served, crop included. A crop in the URL
// must give both w_ and h_: with one side only, Cloudinary shrinks the other
// side too and cuts the top and bottom of the capture.
export function sizeOf(url: string, table: Record<string, [number, number]>): [number, number] | undefined {
	const s = table[imageKey(url)];
	if (!s) return undefined;
	let [w, h] = s;
	const i = url.indexOf('/upload/');
	const pre = url.slice(i + 8).match(/^(?:[a-z]{1,3}_[^/]+\/)*/)![0].split('/').filter(Boolean);
	// Crops and pads change the size; a layer (l_…) and its fl_layer_apply do not.
	for (const seg of pre) {
		if (seg.startsWith('l_') || seg.startsWith('fl_')) continue;
		const p = Object.fromEntries(seg.split(',').map((t) => [t.slice(0, t.indexOf('_')), t.slice(t.indexOf('_') + 1)]));
		if (p.c === 'crop') [w, h] = [p.w ? Math.min(+p.w, w) : w, p.h ? Math.min(+p.h, h) : h];
		if (p.c === 'pad') [w, h] = [p.w ? +p.w : w, p.h ? +p.h : h];
	}
	return [w, h];
}

// Source and srcset for a masonry card: every width offered is a real width
// of the served file (never above the source), so the browser picks a sharp
// 1x or 2x file and never shows the image wider than its own pixels.
const SHOT = 'q_100,f_auto,fl_progressive';
export function shotSrc(url: string, size?: [number, number]): string {
	if (!url.includes('/upload/')) return url;
	return cld(url, `c_limit,w_${Math.min(size ? size[0] : 750, 750)},${SHOT}`);
}
export function shotSrcset(url: string, size?: [number, number]): string | undefined {
	if (!url.includes('/upload/') || !size) return undefined;
	const max = Math.min(size[0], 2000);
	const widths = [282, 375, 564, 750, 1125, 1500].filter((w) => w < max).concat(max);
	return widths.map((w) => `${cld(url, `c_limit,w_${w},${SHOT}`)} ${w}w`).join(', ');
}

// Étape 8, E: every width the screen may need, up to the original file
// (Top5 originals are 3,840 px wide, Sonary 1,920), never past it. Used in the
// pages (sizes picks the right one) and in the image viewer. Width unknown:
// up to 3,840; c_limit never enlarges, so a smaller original simply comes back
// at its own size (the viewer then reads it and caps the display).
const FULL_WIDTHS = [640, 960, 1280, 1600, 2000, 2560, 3200, 3840];
// V16, S198: Cloudinary answers "400" when a resized file would be over 25 million pixels (measured on
// the Top5 captures, 3,840 px wide and 9,000 to 20,000 px high: w_2560 and w_3200 failed). When the height
// is known, those widths are left out and the largest safe width is offered instead; the original width
// itself (no resize) still comes back, except for the Top5 article capture (76 MP), which has its own
// file on the site (LOCAL_FULL) for the widths Cloudinary cannot give.
const MAX_PX = 25e6;
const LOCAL_FULL: Record<string, [string, number]> = {
	'portfolio/top5/article/article-side-bar-1920.webp': ['/shots/top5/top5-article-side-bar-1920-3000.jpg', 3000],
};
// V16 ajout 1, answer A to question 2 (S190 e): the 4 desktop captures of Sonary Mailer and 3 of
// Playright (768, 992, 1,200 px) enlarged x4 with EDSR, served from public/shots/ in the viewer only
// (the page keeps its files). Key: imageKey(url). Each entry: [width, file].
import { LB_UP } from '../data/upscaledDesktop';
export function lbUp(url: string): { src: string; srcset: string } | undefined {
	const l = LB_UP[imageKey(url)];
	if (!l) return undefined;
	return { src: l[l.length - 1][1], srcset: l.map(([w, f]) => `${f} ${w}w`).join(', ') };
}
export function fullSrcset(url: string, origW?: number, origH?: number): string | undefined {
	if (!url.includes('/upload/')) return undefined;
	const max = Math.min(origW || 3840, 3840);
	let widths = FULL_WIDTHS.filter((w) => w < max).concat(max);
	const local = LOCAL_FULL[imageKey(url)];
	if (origW && origH) {
		const safe = Math.floor(Math.sqrt((MAX_PX * origW) / origH));
		widths = widths.filter((w) => (w * w * origH) / origW <= MAX_PX || (w === origW && !local));
		if (safe < max && !widths.includes(safe)) widths.push(safe);
		widths.sort((a, b) => a - b);
	}
	const out = widths.map((w) => `${cld(url, `c_limit,w_${w},q_100,f_auto,fl_progressive`)} ${w}w`);
	if (local) out.push(`${local[0]} ${local[1]}w`);
	return out.join(', ');
}

// V17, S203: the enlarged local files (src/data/boostImages.ts) in place of the Cloudinary image.
import { BOOST } from '../data/boostImages';
export function boost(url: string): { src: string; srcset: string; avif: string; w: number; h: number } | undefined {
	const b = BOOST[imageKey(url)];
	if (!b) return undefined;
	return {
		src: b.files[b.files.length - 1][1],
		srcset: b.files.map(([w, f]) => `${f} ${w}w`).join(', '),
		avif: b.files.map(([w, , a]) => `${a} ${w}w`).join(', '),
		w: b.w,
		h: b.h,
	};
}
