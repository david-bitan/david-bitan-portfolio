// V15, S175 + S176: every GamingTech gallery image is served from public/gamingtech/v15/ in several
// widths (WebP q90), so each screen loads only the width it needs (S176). The images that showed the
// 10Bet / Bet Rally site bar have it cut off at the top (S175 a, b), the brand word in a sentence
// removed (S175 c); the old files are in public/gamingtech/old/. w x h = size of the largest file;
// widths = the files <name>-<width>.webp; full = the largest file; sr = the EDSR x2 file (viewer,
// Retina screens from 1024 px), for the banners of the stack.
export interface GtFile { w: number; h: number; widths: number[]; full: string; sr?: string; srW?: number; srH?: number }
export const GT_FILES: Record<string, GtFile> = {
	'casino-01': { w: 1899, h: 382, widths: [480, 768, 1080, 1440, 1899], full: '/gamingtech/v15/casino-01-1899.webp', sr: '/gamingtech/casino-01.webp', srW: 3798, srH: 764 },
	'casino-02': { w: 1904, h: 332, widths: [480, 768, 1080, 1440, 1904], full: '/gamingtech/v15/casino-02-1904.webp', sr: '/gamingtech/v15/casino-02-sr.webp', srW: 3808, srH: 664 },
	'casino-05': { w: 1899, h: 332, widths: [480, 768, 1080, 1440, 1899], full: '/gamingtech/v15/casino-05-1899.webp', sr: '/gamingtech/v15/casino-05-sr.webp', srW: 3798, srH: 664 },
	'casino-06': { w: 1899, h: 332, widths: [480, 768, 1080, 1440, 1899], full: '/gamingtech/v15/casino-06-1899.webp', sr: '/gamingtech/v15/casino-06-sr.webp', srW: 3798, srH: 664 },
	'casino-09': { w: 1899, h: 337, widths: [480, 768, 1080, 1440, 1899], full: '/gamingtech/v15/casino-09-1899.webp', sr: '/gamingtech/v15/casino-09-sr.webp', srW: 3798, srH: 674 },
	'casino-10': { w: 1899, h: 331, widths: [480, 768, 1080, 1440, 1899], full: '/gamingtech/v15/casino-10-1899.webp', sr: '/gamingtech/v15/casino-10-sr.webp', srW: 3798, srH: 662 },
	'casino-12': { w: 1899, h: 332, widths: [480, 768, 1080, 1440, 1899], full: '/gamingtech/v15/casino-12-1899.webp', sr: '/gamingtech/v15/casino-12-sr.webp', srW: 3798, srH: 664 },
	'casino-13': { w: 1899, h: 431, widths: [480, 768, 1080, 1440, 1899], full: '/gamingtech/v15/casino-13-1899.webp', sr: '/gamingtech/v15/casino-13-sr.webp', srW: 3798, srH: 862 },
	'casino-14': { w: 1899, h: 327, widths: [480, 768, 1080, 1440, 1899], full: '/gamingtech/v15/casino-14-1899.webp', sr: '/gamingtech/casino-14.webp', srW: 3798, srH: 654 },
	'casino-15': { w: 1899, h: 332, widths: [480, 768, 1080, 1440, 1899], full: '/gamingtech/v15/casino-15-1899.webp', sr: '/gamingtech/v15/casino-15-sr.webp', srW: 3798, srH: 664 },
	'casino-16': { w: 1904, h: 432, widths: [480, 768, 1080, 1440, 1904], full: '/gamingtech/v15/casino-16-1904.webp', sr: '/gamingtech/casino-16.webp', srW: 3808, srH: 864 },
	'casino-19': { w: 1904, h: 330, widths: [480, 768, 1080, 1440, 1904], full: '/gamingtech/v15/casino-19-1904.webp', sr: '/gamingtech/v15/casino-19-sr.webp', srW: 3808, srH: 660 },
	'casino-20': { w: 1904, h: 329, widths: [480, 768, 1080, 1440, 1904], full: '/gamingtech/v15/casino-20-1904.webp', sr: '/gamingtech/v15/casino-20-sr.webp', srW: 3808, srH: 658 },
	'casino-22': { w: 1899, h: 331, widths: [480, 768, 1080, 1440, 1899], full: '/gamingtech/v15/casino-22-1899.webp', sr: '/gamingtech/v15/casino-22-sr.webp', srW: 3798, srH: 662 },
	'casino-23': { w: 1899, h: 327, widths: [480, 768, 1080, 1440, 1899], full: '/gamingtech/v15/casino-23-1899.webp', sr: '/gamingtech/casino-23.webp', srW: 3798, srH: 654 },
	'casino-24': { w: 1904, h: 330, widths: [480, 768, 1080, 1440, 1904], full: '/gamingtech/v15/casino-24-1904.webp', sr: '/gamingtech/v15/casino-24-sr.webp', srW: 3808, srH: 660 },
	'casino-26': { w: 1899, h: 431, widths: [480, 768, 1080, 1440, 1899], full: '/gamingtech/v15/casino-26-1899.webp', sr: '/gamingtech/v15/casino-26-sr.webp', srW: 3798, srH: 862 },
	'casino-27': { w: 1899, h: 332, widths: [480, 768, 1080, 1440, 1899], full: '/gamingtech/v15/casino-27-1899.webp', sr: '/gamingtech/v15/casino-27-sr.webp', srW: 3798, srH: 664 },
	'casino-29': { w: 1899, h: 317, widths: [480, 768, 1080, 1440, 1899], full: '/gamingtech/v15/casino-29-1899.webp', sr: '/gamingtech/casino-29.webp', srW: 3798, srH: 634 },
	'casino-30': { w: 1899, h: 331, widths: [480, 768, 1080, 1440, 1899], full: '/gamingtech/v15/casino-30-1899.webp', sr: '/gamingtech/v15/casino-30-sr.webp', srW: 3798, srH: 662 },
	'casino-31': { w: 1902, h: 330, widths: [480, 768, 1080, 1440, 1902], full: '/gamingtech/v15/casino-31-1902.webp', sr: '/gamingtech/v15/casino-31-sr.webp', srW: 3804, srH: 660 },
	'casino-32': { w: 1899, h: 431, widths: [480, 768, 1080, 1440, 1899], full: '/gamingtech/v15/casino-32-1899.webp', sr: '/gamingtech/v15/casino-32-sr.webp', srW: 3798, srH: 862 },
	'casino-34': { w: 1899, h: 327, widths: [480, 768, 1080, 1440, 1899], full: '/gamingtech/v15/casino-34-1899.webp', sr: '/gamingtech/casino-34.webp', srW: 3798, srH: 654 },
	'casino-36': { w: 1904, h: 332, widths: [480, 768, 1080, 1440, 1904], full: '/gamingtech/v15/casino-36-1904.webp', sr: '/gamingtech/v15/casino-36-sr.webp', srW: 3808, srH: 664 },
	'sport-betting-02': { w: 1920, h: 1080, widths: [480, 768, 1080, 1440, 1920], full: '/gamingtech/v15/sport-betting-02-1920.webp' },
	'sport-betting-04': { w: 1920, h: 879, widths: [480, 768, 1080, 1440, 1920], full: '/gamingtech/v15/sport-betting-04-1920.webp' },
	'sport-betting-07': { w: 1920, h: 999, widths: [480, 768, 1080, 1440, 1920], full: '/gamingtech/v15/sport-betting-07-1920.webp' },
	'sport-betting-10': { w: 1600, h: 982, widths: [480, 768, 1080, 1440, 1600], full: '/gamingtech/v15/sport-betting-10-1600.webp' },
	'sport-betting-11': { w: 1920, h: 879, widths: [480, 768, 1080, 1440, 1920], full: '/gamingtech/v15/sport-betting-11-1920.webp' },
	'sport-betting-12': { w: 1920, h: 879, widths: [480, 768, 1080, 1440, 1920], full: '/gamingtech/v15/sport-betting-12-1920.webp' },
	'sport-betting-14': { w: 1920, h: 950, widths: [480, 768, 1080, 1440, 1920], full: '/gamingtech/v15/sport-betting-14-1920.webp' },
	'sport-betting-15': { w: 1920, h: 879, widths: [480, 768, 1080, 1440, 1920], full: '/gamingtech/v15/sport-betting-15-1920.webp' },
	'casino-03': { w: 2408, h: 1100, widths: [480, 768, 1080, 1440, 1920, 2408], full: '/gamingtech/casino-03.webp' },
	'casino-04': { w: 2408, h: 1100, widths: [480, 768, 1080, 1440, 1920, 2408], full: '/gamingtech/casino-04.webp' },
	'casino-11': { w: 2408, h: 1100, widths: [480, 768, 1080, 1440, 1920, 2408], full: '/gamingtech/casino-11.webp' },
	'casino-17': { w: 2408, h: 1100, widths: [480, 768, 1080, 1440, 1920, 2408], full: '/gamingtech/casino-17.webp' },
	'casino-25': { w: 1760, h: 1144, widths: [480, 768, 1080, 1440, 1760], full: '/gamingtech/casino-25.webp' },
	'sport-betting-01': { w: 2408, h: 1100, widths: [480, 768, 1080, 1440, 1920, 2408], full: '/gamingtech/sport-betting-01.webp' },
	'sport-betting-03': { w: 2456, h: 944, widths: [480, 768, 1080, 1440, 1920, 2456], full: '/gamingtech/sport-betting-03.webp' },
	'sport-betting-05': { w: 2048, h: 1024, widths: [480, 768, 1080, 1440, 1920, 2048], full: '/gamingtech/sport-betting-05.webp' },
	'sport-betting-06': { w: 2608, h: 1916, widths: [480, 768, 1080, 1440, 1920, 2560, 2608], full: '/gamingtech/sport-betting-06.webp' },
	'sport-betting-08': { w: 2000, h: 800, widths: [480, 768, 1080, 1440, 1920, 2000], full: '/gamingtech/sport-betting-08.webp' },
	'sport-betting-09': { w: 2608, h: 1916, widths: [480, 768, 1080, 1440, 1920, 2560, 2608], full: '/gamingtech/sport-betting-09.webp' },
	'sport-betting-13': { w: 2568, h: 3900, widths: [480, 768, 1080, 1440, 1920, 2560, 2568], full: '/gamingtech/sport-betting-13.webp' },
};
export const gtSrcset = (name: string): string => { const f = GT_FILES[name]; return f.widths.map((w) => `${w === f.w ? f.full : `/gamingtech/v15/${name}-${w}.webp`} ${w}w`).join(', '); };
export const gtSrc = (name: string): string => { const f = GT_FILES[name]; const w = f.widths.find((x) => x >= 1080) ?? f.w; return w === f.w ? f.full : `/gamingtech/v15/${name}-${w}.webp`; };
// V15, S176: the same widths in AVIF (quality 80): about 15 % lighter than the WebP files at the same
// measured quality (SSIM); browsers without AVIF take the WebP files.
export const gtSrcsetAvif = (name: string): string => GT_FILES[name].widths.map((w) => `/gamingtech/v15/${name}-${w}.avif ${w}w`).join(', ');
