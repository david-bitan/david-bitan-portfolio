// V12 ajout 1, S144.6: GamingTech, the images under the banners, layout B chosen by
// David (planches-v12\s143\agencements-1440.jpg and -390.jpg): large images on the
// full width of the block, small images of the same kind side by side, at the same
// height. Exception: the portrait (sport-betting-13) is alone on its row and takes
// the same full width as the other large images, on desktop and on phones.
// Phones and tablets (< 1024 px): one image per row, full width, in this order.
// `name` = the file name of the gallery image (allProjects.ts, GamingTech);
// w × h = the pixel size of the file shown; `local`: the enlarged file prepared for
// S143 (EDSR ×2 or ×4), in public/gamingtech/ (<name>.webp, and <name>-1200.webp).
export interface GtImg { name: string; w: number; h: number; local?: boolean }

export const GT_ROWS: GtImg[][] = [
	[{ name: 'sport-betting-02', w: 1920, h: 1080 }],
	[{ name: 'sport-betting-04', w: 1920, h: 879 }],
	[{ name: 'sport-betting-05', w: 2048, h: 1024, local: true }, { name: 'sport-betting-08', w: 2000, h: 800, local: true }],
	[{ name: 'sport-betting-07', w: 1920, h: 999 }],
	[{ name: 'sport-betting-10', w: 1600, h: 982 }],
	[{ name: 'sport-betting-13', w: 2568, h: 3900, local: true }],
	[{ name: 'sport-betting-11', w: 1920, h: 879 }],
	[{ name: 'sport-betting-12', w: 1920, h: 879 }],
	[{ name: 'sport-betting-14', w: 1920, h: 950 }],
	[{ name: 'sport-betting-15', w: 1920, h: 879 }],
	[{ name: 'sport-betting-06', w: 2608, h: 1916, local: true }, { name: 'sport-betting-09', w: 2608, h: 1916, local: true }, { name: 'casino-25', w: 1760, h: 1144, local: true }],
	[{ name: 'sport-betting-01', w: 2408, h: 1100, local: true }, { name: 'casino-04', w: 2408, h: 1100, local: true }],
	[{ name: 'casino-03', w: 2408, h: 1100, local: true }, { name: 'casino-11', w: 2408, h: 1100, local: true }],
	[{ name: 'casino-17', w: 2408, h: 1100, local: true }, { name: 'sport-betting-03', w: 2456, h: 944, local: true }],
];

// V12 ajout 2, S144.10: the portrait (sport-betting-13) is now the enlarged file (EDSR ×2), like the others.

// V12 ajout 2, S144.11: "Easter Gift" (casino-18), in the banners, shown on the full width of
// the block with its enlarged file (EDSR ×4, public/gamingtech/casino-18.webp and -1200.webp).
export const GT_ENLARGED: Record<string, { w: number; h: number }> = {
	'casino-18': { w: 4976, h: 996 },
};

// V12 ajout 2, S144.12: pixel size of the largest file of each GamingTech banner of the stack
// (the Cloudinary originals; the images in rows have theirs in GT_ROWS, the enlarged
// "Easter Gift" in GT_ENLARGED), so the viewer opens each image at its real size.
// V15, S175: banners with the site bar cut off: new heights (GT_FILES, gamingtechFiles.ts).
export const GT_SIZES: Record<string, [number, number]> = {
	'casino-01': [1899, 382],
	'casino-02': [1904, 332],
	'casino-05': [1899, 332],
	'casino-06': [1899, 332],
	'casino-09': [1899, 337],
	'casino-10': [1899, 331],
	'casino-12': [1899, 332],
	'casino-13': [1899, 431],
	'casino-14': [1899, 327],
	'casino-15': [1899, 332],
	'casino-16': [1904, 432],
	'casino-18': [1244, 249],
	'casino-19': [1904, 330],
	'casino-20': [1904, 329],
	'casino-22': [1899, 331],
	'casino-23': [1899, 327],
	'casino-24': [1904, 330],
	'casino-26': [1899, 431],
	'casino-27': [1899, 332],
	'casino-29': [1899, 317],
	'casino-30': [1899, 331],
	'casino-31': [1902, 330],
	'casino-32': [1899, 431],
	'casino-34': [1899, 327],
	'casino-36': [1904, 332],
};

// V13, S149: the banners of the stack above (GT_SIZES, "Easter Gift" aside), improved in resolution
// with EDSR x2 (from the file shown in the page, Cloudinary e_improve + e_sharpen, 2,000 px max),
// in public/gamingtech/<name>.webp. Used by the viewer only (real size, S144.12), so on a Retina
// screen they open as wide as "Easter Gift"; the page keeps its own files. Pixel size of each file.
export const GT_BANNERS_SR: Record<string, [number, number]> = Object.fromEntries(
	Object.entries(GT_SIZES)
		.filter(([name]) => !(name in GT_ENLARGED))
		.map(([name, [w, h]]) => [name, [w * 2, h * 2]]),
);
