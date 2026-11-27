// V16 ajout 1 (answer A to question 2, S190 e): desktop captures enlarged x4 with EDSR (bf16), viewer only.
// Sonary Mailer (4 captures, 600 px -> 2,400 px) and Playright (768, 992, 1,200 px -> reduced to 3,000 px).
// Key: imageKey(url). Each entry: [width, file] (heights: comments).
export const LB_UP: Record<string, [number, string][]> = {
	'portfolio/playright/home-page/desktop---1200px---container-1140px.webp': [[1500, "/shots/playright/playright-home-page-desktop-1200px-container-1140px-webp-1500.webp"], [3000, "/shots/playright/playright-home-page-desktop-1200px-container-1140px-webp-3000.webp"]], // heights 6282, 12565
	'portfolio/playright/home-page/laptop---992px---container-944px.webp': [[1500, "/shots/playright/playright-home-page-laptop-992px-container-944px-webp-1500.webp"], [3000, "/shots/playright/playright-home-page-laptop-992px-container-944px-webp-3000.webp"]], // heights 7538, 15076
	'portfolio/playright/home-page/tablet---768px---container-720px.webp': [[1500, "/shots/playright/playright-home-page-tablet-768px-container-720px-webp-1500.webp"], [3000, "/shots/playright/playright-home-page-tablet-768px-container-720px-webp-3000.jpg"]], // heights 12184, 24367
	'portfolio/sonary-mailer/desktop/mailer-1-desktop.webp': [[1500, "/shots/sonary-mailer/sonary-mailer-desktop-mailer-1-desktop-webp-1500.webp"], [2400, "/shots/sonary-mailer/sonary-mailer-desktop-mailer-1-desktop-webp-2400.webp"]], // heights 3670, 5872
	'portfolio/sonary-mailer/desktop/mailer-2-desktop.webp': [[1500, "/shots/sonary-mailer/sonary-mailer-desktop-mailer-2-desktop-webp-1500.webp"], [2400, "/shots/sonary-mailer/sonary-mailer-desktop-mailer-2-desktop-webp-2400.webp"]], // heights 4640, 7424
	'portfolio/sonary-mailer/desktop/mailer-3-desktop.webp': [[1500, "/shots/sonary-mailer/sonary-mailer-desktop-mailer-3-desktop-webp-1500.webp"], [2400, "/shots/sonary-mailer/sonary-mailer-desktop-mailer-3-desktop-webp-2400.webp"]], // heights 2855, 4568
	'portfolio/sonary-mailer/desktop/mailer-4-desktop.webp': [[1500, "/shots/sonary-mailer/sonary-mailer-desktop-mailer-4-desktop-webp-1500.webp"], [2400, "/shots/sonary-mailer/sonary-mailer-desktop-mailer-4-desktop-webp-2400.webp"]], // heights 3850, 6160
};
