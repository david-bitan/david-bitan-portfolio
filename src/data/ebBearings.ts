// V34, point 3 + ajout 1 + ajout 2, point 7: the empty space on each side of the letters of Manrope (side bearings),
// in em, read once in the site's own font file (public/fonts/manrope/manrope-latin-wght-normal.woff2, 2 000 units
// per em, variable weight), at weight 400 and 600 (the 2 weights of the labels that have the round). Checked against
// the letters drawn by Chrome: 0.004 em apart at most. [left, right]: from the start of the letter to its ink, from
// its ink to the end of its advance (letter spacing not included). Used by components/EbDot.astro so the round sits
// at the asked distance from the visible letters, whatever the letters around it. Capitals: 0.72 em high (1 440
// units), lowercase: 0.54 em (1 080 units), the same at both weights.
export const EB_BEARINGS: Record<400 | 600, Record<string, [number, number]>> = {
	400: { "!": [0.12, 0.12], "\"": [0.06, 0.1], "#": [0.06, 0.06], "$": [0.0335, 0.0335], "%": [0.06, 0.06], "&": [0.0495, 0.012], "'": [0.06, 0.08], "(": [0.1395, 0.0435], ")": [0.0435, 0.1395], "*": [0.03, 0.06], "+": [0.06, 0.06], ",": [0.06, 0.12], "-": [0.06, 0.06], ".": [0.084, 0.084], "/": [0.06, 0.06], "0": [0.07, 0.07], "1": [0.06, 0.12], "2": [0.05, 0.05], "3": [0.04, 0.06], "4": [0.05, 0.05], "5": [0.05, 0.05], "6": [0.07, 0.063], "7": [0.04, 0.05], "8": [0.06, 0.06], "9": [0.0635, 0.07], ":": [0.11, 0.103], ";": [0.11, 0.11], "<": [0.14, 0.193], "=": [0.12, 0.12], ">": [0.193, 0.14], "?": [0.05, 0.05], "@": [0.08, 0.077], "A": [0.02, 0.02], "B": [0.07, 0.0295], "C": [0.03, 0.04], "D": [0.07, 0.0435], "E": [0.07, 0.05], "F": [0.07, 0.02], "G": [0.03, 0.03], "H": [0.07, 0.07], "I": [0.08, 0.08], "J": [0.0, 0.0805], "K": [0.07, 0.0], "L": [0.08, 0.015], "M": [0.07, 0.07], "N": [0.07, 0.07], "O": [0.03, 0.03], "P": [0.07, 0.03], "Q": [0.03, 0.03], "R": [0.07, 0.04], "S": [0.0335, 0.0335], "T": [0.01, 0.01], "U": [0.07, 0.07], "V": [0.005, 0.005], "W": [0.0165, 0.0165], "X": [0.01, 0.01], "Y": [0.0, 0.0], "Z": [0.05, 0.05], "[": [0.14, 0.08], "\\": [0.06, 0.06], "]": [0.08, 0.14], "^": [0.1055, 0.0945], "_": [0.0, 0.0], "`": [0.1715, 0.195], "a": [0.04, 0.06], "b": [0.0695, 0.04], "c": [0.04, 0.033], "d": [0.04, 0.07], "e": [0.04, 0.038], "f": [0.03, 0.01], "g": [0.04, 0.07], "h": [0.0695, 0.06], "i": [0.08, 0.08], "j": [-0.01, 0.077], "k": [0.0695, -0.02], "l": [0.08, 0.08], "m": [0.0695, 0.06], "n": [0.0695, 0.06], "o": [0.04, 0.04], "p": [0.0695, 0.04], "q": [0.04, 0.07], "r": [0.07, 0.025], "s": [0.04, 0.0405], "t": [0.01, 0.0365], "u": [0.06, 0.07], "v": [0.02, 0.02], "w": [0.02, 0.02], "x": [0.01, 0.01], "y": [0.0165, 0.017], "z": [0.02, 0.04], "{": [0.14, 0.0435], "|": [0.09, 0.09], "}": [0.0435, 0.1395], "~": [0.111, 0.111] },
	600: { "!": [0.12, 0.12], "\"": [0.06, 0.1], "#": [0.06, 0.06], "$": [0.0365, 0.0365], "%": [0.06, 0.06], "&": [0.05, 0.011], "'": [0.06, 0.08], "(": [0.1385, 0.0415], ")": [0.0415, 0.1385], "*": [0.03, 0.06], "+": [0.06, 0.06], ",": [0.06, 0.12], "-": [0.06, 0.06], ".": [0.088, 0.088], "/": [0.06, 0.06], "0": [0.07, 0.07], "1": [0.06, 0.12], "2": [0.05, 0.05], "3": [0.04, 0.06], "4": [0.05, 0.05], "5": [0.05, 0.05], "6": [0.07, 0.057], "7": [0.04, 0.05], "8": [0.06, 0.06], "9": [0.0565, 0.07], ":": [0.11, 0.107], ";": [0.11, 0.11], "<": [0.14, 0.186], "=": [0.12, 0.12], ">": [0.186, 0.14], "?": [0.05, 0.05], "@": [0.08, 0.0785], "A": [0.02, 0.02], "B": [0.07, 0.0295], "C": [0.03, 0.04], "D": [0.07, 0.0465], "E": [0.07, 0.05], "F": [0.07, 0.02], "G": [0.03, 0.03], "H": [0.07, 0.07], "I": [0.08, 0.08], "J": [0.0, 0.0805], "K": [0.07, 0.0], "L": [0.08, 0.015], "M": [0.07, 0.07], "N": [0.07, 0.07], "O": [0.03, 0.03], "P": [0.07, 0.03], "Q": [0.03, 0.03], "R": [0.07, 0.04], "S": [0.0365, 0.0365], "T": [0.01, 0.01], "U": [0.07, 0.07], "V": [0.005, 0.005], "W": [0.0135, 0.0135], "X": [0.01, 0.01], "Y": [0.0, 0.0], "Z": [0.05, 0.05], "[": [0.14, 0.07], "\\": [0.06, 0.06], "]": [0.07, 0.14], "^": [0.1055, 0.0945], "_": [0.0, 0.0], "`": [0.166, 0.2035], "a": [0.04, 0.06], "b": [0.0695, 0.04], "c": [0.04, 0.032], "d": [0.04, 0.07], "e": [0.04, 0.036], "f": [0.03, 0.01], "g": [0.04, 0.07], "h": [0.0695, 0.06], "i": [0.08, 0.08], "j": [-0.01, 0.073], "k": [0.0695, -0.02], "l": [0.08, 0.08], "m": [0.0695, 0.06], "n": [0.0695, 0.06], "o": [0.04, 0.04], "p": [0.0695, 0.04], "q": [0.04, 0.07], "r": [0.07, 0.025], "s": [0.04, 0.0405], "t": [0.01, 0.0435], "u": [0.06, 0.07], "v": [0.02, 0.02], "w": [0.02, 0.02], "x": [0.01, 0.01], "y": [0.0135, 0.008], "z": [0.02, 0.04], "{": [0.14, 0.0415], "|": [0.09, 0.09], "}": [0.0415, 0.1395], "~": [0.1065, 0.107] },
};

// The 4 sizes of the round (ajout 1, point 2: round about 0.27 x the text size, space about 0.73 x, rounded to the
// whole pixel; ajout 2, point 7). fs: text size (px); d: round (px); gap: space to the visible letters (px); ls: letter
// spacing (em, tracking-widest on the capitals); upper: the line is in capitals; wL / wR: weight before / after.
export type EbSize = 'card' | 'lab' | 'craft' | 'about';
export const EB_SPEC: Record<EbSize, { fs: number; d: number; gap: number; ls: number; upper: boolean; wL: 400 | 600; wR: 400 | 600 }> = {
	card: { fs: 11, d: 3, gap: 8, ls: 0.1, upper: true, wL: 600, wR: 600 },
	lab: { fs: 14, d: 4, gap: 10, ls: 0.1, upper: true, wL: 600, wR: 600 },
	craft: { fs: 14, d: 4, gap: 10, ls: 0, upper: false, wL: 400, wR: 400 },
	about: { fs: 18, d: 5, gap: 13, ls: 0, upper: false, wL: 600, wR: 400 },
};
// V34 ajout 3 v2, point 2.1 (method 1): the Game UI card labels go down to 10.5 px when the card is too narrow for
// « HYBRID-CASUAL · PUZZLE RPG » on one line (4 % smaller). At 10.5 px the round stays 3 px (0.27 x 10.5 = 2.8) and the
// space 8 px (0.73 x 10.5 = 7.7); only the empty sides of the letters, in px, change.
export const EB_CARD_SMALL_FS = 10.5;

// Margins of the round so the space is measured on the VISIBLE letters: the empty side of the last letter before it
// and of the first letter after it (EB_BEARINGS), and the letter spacing the browser adds after the last letter.
export function ebMargins(size: EbSize, prev: string, next: string, fs = EB_SPEC[size].fs) {
	const S = EB_SPEC[size];
	const tx = (s: string) => (S.upper ? s.toUpperCase() : s);
	const last = tx(prev.trimEnd()).slice(-1);
	const first = tx(next.trimStart()).slice(0, 1);
	const rsb = EB_BEARINGS[S.wL][last]?.[1] ?? 0.03; // 0.03 em: the usual side of the letters, for a sign not in the table
	const lsb = EB_BEARINGS[S.wR][first]?.[0] ?? 0.03;
	const r3 = (v: number) => +v.toFixed(3);
	return { ml: r3(S.gap - S.ls * fs - rsb * fs), mr: r3(S.gap - lsb * fs), d: S.d };
}
