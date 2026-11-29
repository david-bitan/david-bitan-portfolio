// V17, S203: 6 images enlarged by CL2 (consignes-CL1\v17\boost, validated by David), converted
// without further enlargement or retouching to the widths the code already uses (640 … file width),
// in WebP and AVIF. Key = Cloudinary image key (imageKey()). The Cloudinary originals are kept in
// the old/ folder next to the files. Used by: Wochat business card (S204), UI/UX ui-ux-09 (S205),
// the 4 Craft pictures (S207, viewer only).
export interface Boost { w: number; h: number; files: [number, string, string][] }
export const BOOST: Record<string, Boost> = {
	'portfolio/old-wix/branding/branding-04.webp': { w: 2400, h: 1600, files: [
		[640, '/branding-old/branding-04-640.webp', '/branding-old/branding-04-640.avif'],
		[960, '/branding-old/branding-04-960.webp', '/branding-old/branding-04-960.avif'],
		[1280, '/branding-old/branding-04-1280.webp', '/branding-old/branding-04-1280.avif'],
		[1600, '/branding-old/branding-04-1600.webp', '/branding-old/branding-04-1600.avif'],
		[2000, '/branding-old/branding-04-2000.webp', '/branding-old/branding-04-2000.avif'],
		[2400, '/branding-old/branding-04-2400.webp', '/branding-old/branding-04-2400.avif'],
	] },
	'portfolio/old-wix/ui-ux/ui-ux-09.webp': { w: 2340, h: 1560, files: [
		[640, '/ui-ux-vintage/ui-ux-09-640.webp', '/ui-ux-vintage/ui-ux-09-640.avif'],
		[960, '/ui-ux-vintage/ui-ux-09-960.webp', '/ui-ux-vintage/ui-ux-09-960.avif'],
		[1280, '/ui-ux-vintage/ui-ux-09-1280.webp', '/ui-ux-vintage/ui-ux-09-1280.avif'],
		[1600, '/ui-ux-vintage/ui-ux-09-1600.webp', '/ui-ux-vintage/ui-ux-09-1600.avif'],
		[2000, '/ui-ux-vintage/ui-ux-09-2000.webp', '/ui-ux-vintage/ui-ux-09-2000.avif'],
		[2340, '/ui-ux-vintage/ui-ux-09-2340.webp', '/ui-ux-vintage/ui-ux-09-2340.avif'],
	] },
	'portfolio/old-wix/3d/3d-08.webp': { w: 1470, h: 1758, files: [
		[640, '/craft/3d-08-640.webp', '/craft/3d-08-640.avif'],
		[960, '/craft/3d-08-960.webp', '/craft/3d-08-960.avif'],
		[1280, '/craft/3d-08-1280.webp', '/craft/3d-08-1280.avif'],
		[1470, '/craft/3d-08-1470.webp', '/craft/3d-08-1470.avif'],
	] },
	'portfolio/old-wix/3d/3d-11.webp': { w: 1244, h: 1758, files: [
		[640, '/craft/3d-11-640.webp', '/craft/3d-11-640.avif'],
		[960, '/craft/3d-11-960.webp', '/craft/3d-11-960.avif'],
		[1244, '/craft/3d-11-1244.webp', '/craft/3d-11-1244.avif'],
	] },
	'portfolio/old-wix/digital-painting/digital-painting-01.webp': { w: 1600, h: 1440, files: [
		[640, '/craft/digital-painting-01-640.webp', '/craft/digital-painting-01-640.avif'],
		[960, '/craft/digital-painting-01-960.webp', '/craft/digital-painting-01-960.avif'],
		[1280, '/craft/digital-painting-01-1280.webp', '/craft/digital-painting-01-1280.avif'],
		[1600, '/craft/digital-painting-01-1600.webp', '/craft/digital-painting-01-1600.avif'],
	] },
	'portfolio/old-wix/digital-painting/digital-painting-02.webp': { w: 1094, h: 1356, files: [
		[640, '/craft/digital-painting-02-640.webp', '/craft/digital-painting-02-640.avif'],
		[960, '/craft/digital-painting-02-960.webp', '/craft/digital-painting-02-960.avif'],
		[1094, '/craft/digital-painting-02-1094.webp', '/craft/digital-painting-02-1094.avif'],
	] },
};

// V17, S205: width of each UI/UX work original (Cloudinary file, no transformation), for the
// viewer's "real size" (width / screen density). ui-ux-09: the original 1 170 px, not the enlarged file.
export const UIUX_ORIG_W: Record<string, number> = {
	'portfolio/old-wix/ui-ux/ui-ux-01.webp': 1920,
	'portfolio/old-wix/ui-ux/ui-ux-02.webp': 2000,
	'portfolio/old-wix/ui-ux/ui-ux-03.webp': 1500,
	'portfolio/old-wix/ui-ux/ui-ux-04.webp': 2475,
	'portfolio/old-wix/ui-ux/ui-ux-05.webp': 1920,
	'portfolio/old-wix/ui-ux/ui-ux-06.webp': 2000,
	'portfolio/old-wix/ui-ux/ui-ux-07.webp': 1920,
	'portfolio/old-wix/ui-ux/ui-ux-08.webp': 2800,
	'portfolio/old-wix/ui-ux/ui-ux-09.webp': 1170,
	'portfolio/old-wix/ui-ux/ui-ux-10.webp': 1741,
	'portfolio/old-wix/ui-ux/ui-ux-11.webp': 1920,
	'portfolio/old-wix/ui-ux/ui-ux-12.webp': 1920,
	'portfolio/old-wix/ui-ux/ui-ux-13.webp': 2475,
	'portfolio/old-wix/ui-ux/ui-ux-14.webp': 1741,
	'portfolio/old-wix/ui-ux/ui-ux-15.webp': 2800,
	'portfolio/old-wix/ui-ux/ui-ux-16.webp': 4000,
	'portfolio/old-wix/ui-ux/ui-ux-17.webp': 1500,
	'portfolio/old-wix/ui-ux/ui-ux-18.webp': 1920,
	'portfolio/old-wix/ui-ux/ui-ux-19.webp': 1920,
	'portfolio/old-wix/ui-ux/ui-ux-20.webp': 1696,
};
