/** One section of a rich case study — heading + free-form body (paragraphs
 * separated by blank lines). Rendered by the /work/[slug] template. */
export interface Section {
	heading: string;
	body: string;
}

export interface FullProject {
	slug: string;
	title: string;
	client: string;
	year: string;
	/** Primary category — used for the tag shown on the project page header. */
	category: string;
	/**
	 * Filter categories — used by the home pill filter (SelectedWork).
	 * A project can belong to multiple pills (e.g. a SaaS project also
	 * counts as UI/UX). If omitted, falls back to `[category]`.
	 */
	categories?: string[];
	shortDesc: string;
	/** Étape 14, ajout 1 (S33): text under the title on the project page only
	 *  (shortDesc stays for the home cards and the search description). */
	pageIntro?: string;
	/** Legacy plain-text case study. Used as a fallback when `sections` is
	 * absent. New/rewritten projects use `sections` instead for structured
	 * rendering (h2 + paragraphs). */
	fullDesc?: string;
	/** Structured case study — preferred over `fullDesc` when present. */
	sections?: Section[];
	/** "Scope & outcome": short, verifiable facts on size and delivery
	 * (surfaces, breakpoints, timelines, migrations). No business KPIs: that
	 * data is confidential, and nothing here may be invented (2026-11-12
	 * brief). Shown open, above the collapsed case study. */
	scope?: string[];
	/** V35, point 2: the tools of a game page, shown as "Tools: …" on the first line of the grey box (game-box), above
	 *  the lines of `scope`, full width. Only the 3 games have it. */
	tools?: string;
	/** Optional CTA to the live product. Rendered as a button after the
	 * case study body. */
	liveUrl?: string;
	/** Optional short note rendered above the "Visit live site" button.
	 * Use it when the visitor needs extra context to actually reach the
	 * live experience (e.g. geo-restrictions, sign-up flow, VPN needed). */
	liveUrlNote?: string;
	/** Optional per-URL device hint. Used when a gallery file lacks the usual
	 * `-desktop` / `-mobile` token (legacy uploads, single-name files). Key =
	 * substring matched against the image URL; first match wins. Consumed by
	 * `groupImagesByZone` in src/lib/zones.ts. */
	imageDeviceOverrides?: Record<string, 'desktop' | 'mobile'>;
	thumbnail: string;
	/** Optional ready-made card cover (full Cloudinary URL with its own
	 * transforms, e.g. a desktop shot with the mobile view overlaid). Used
	 * as-is by ProjectCard instead of the cropped `thumbnail`. */
	cardThumb?: string;
	/** V26 ajout 4, S319 c 5: alt text of the card image (default: the title). */
	thumbAlt?: string;
	gallery: string[];
	tags: string[];
	featured: boolean;
	orientation: 'portrait' | 'landscape';
	/** V34, point 1 (ajout 2, 2.5): genre label above the title of a Game UI card, written like the AI Lab
	 *  eyebrows (normal case, the style sets the capitals; the parts are split on " · "). Shown only if present. */
	eyebrow?: string;
	/** V34, point 4.3 (ajout 2, point 3): the card keeps its 4:3 picture area but shows no image (no <img>, no
	 *  loading effect): an empty area in the card colour. The image comes later in an ajout. */
	noCardImage?: boolean;
}

// Sourced from ../portfolio-cms-v2.xlsx (Projects sheet). full_desc entries
// marked PLACEHOLDER in the sheet are early scaffolding text, not final copy.
export const allProjects: FullProject[] = [

	{
		slug: 'sonary-dashboard',
		title: `Sonary Software Stack Manager`,
		client: `Ryze Beyond`,
		year: '2026',
		category: 'SaaS',
		categories: ['SaaS', 'UI/UX'],
		shortDesc: `A SaaS to track software subscriptions: dark and light design system, AI chat for natural-language queries, 96 shipped screens from a 2,000+ frame Figma project.`,
		fullDesc: `Designed a SaaS to track software subscriptions: full dark/light design system, 96 shipped screens from a 2,000+ frame Figma project, AI chat bot for natural-language queries. See structured case study below.`,
		liveUrl: 'https://sonary.com',
		liveUrlNote: `Note: to reach the actual dashboard, click “Login/Sign up” at the top right. Alternatively, “Get started” leads to a landing page with a Sign up button.`,
		scope: [
			`6 core surfaces, including an AI chat for natural-language queries`,
			`96 shipped screens, from a 2,000+ frame Figma project`,
			`5 breakpoints`,
			`Full visual redesign`,
			`Light and dark modes`,
		],
		sections: [
			{
				heading: 'Context',
				body: `Software subscriptions are messy: teams sign up for SaaS across departments, individual receipts sit in different inboxes, and nobody has a clean picture of what’s actually being spent, used, or duplicated.

Sonary was Ryze Beyond’s answer: a single dashboard that gives users a full view of their subscription stack (spend per month, potential savings, unused tools) while surfacing personalized alternatives: recommendations funded through Sonary’s affiliate model, which keeps the product free for end users.`,
			},
			{
				heading: 'Role',
				body: `Product designer on Sonary Dashboard, within a cross-functional team of product managers, content managers and engineers. From research to shipped design system, and through design QA post-implementation.`,
			},
			{
				heading: 'Approach',
				body: `Research phase: user interviews, competitive benchmarking, curated inspiration from Dribbble, Pinterest and comparable market products, then accelerated exploration with AI tools (Midjourney, Firefly, Figma AI) to rapidly generate visual directions before narrowing down.

Then: information architecture, wireframes, high-fidelity design, iteration on stakeholder feedback, developer hand-off, and design QA after implementation to verify conformance screen by screen.

Design system extended from the Sonary Website foundation (already almost 7 years mature at that point), then expanded with dashboard-heavy components (data grids, filters, complex flows, multi-state modals), all responsive across 5 breakpoints (Desktop 1920, Laptop 1280, Tablet landscape, Tablet portrait, Mobile 375), with all component states (empty, loading, filter, multi-select, modals) documented. Separate motion design system documented in Figma for developers, complemented by SVGator animations delivered when needed. An AI chat bot was designed as a dedicated flow so users could query their stack in natural language.`,
			},
			{
				heading: 'Key challenge',
				body: `The first visual direction was judged too close to what competitors were shipping.

I proposed an alternative; once validated, it required a full redesign: new palette, new iconography, addition of a dark mode (only one mode existed at first), applied across a project of 2,000+ frames. Delivered on time.`,
			},
			{
				heading: 'What I shipped', // V13, S165.1
				body: `6 core surfaces (Software Stack, Calculators, User Settings, Login, Dashboard, AI Chat Bot). Design system with variants, auto-layout, nested and interactive components. The full project runs over 2,000 frames: the screens shown here are a representative sample.`,
			},
			{
				heading: 'What I took from it',
				body: `Consolidating both sides of the value equation into one product (help users spend less, help the business recommend more) is a UX balancing act that only works in a team.

Building on top of the Sonary Website design system, itself mature after almost 7 years, meant the Dashboard could ship complex flows quickly while contributing new patterns (data grids, dashboard widgets, chat bot flows) back to the shared library.`,
			},
		],
		// Homepage thumb switched to the real Dashboard screen (the 4 gradient
		// stat cards + donut + spend timeline) — more recognizable than the
		// software-stack table for a first impression.
		thumbnail: 'https://res.cloudinary.com/akael/image/upload/v1785342119/portfolio/sonary-dashboard/07---dashboard/desktop/dark-mode/dashboard.webp',
		gallery: [
			// Featured first (David preference 2026-08-06): the 4-stat-cards
			// dashboard opens Desktop·Dark, the team-member-board opens
			// Desktop·Light — most recognizable frames for the case study.
			'https://res.cloudinary.com/akael/image/upload/v1785342119/portfolio/sonary-dashboard/07---dashboard/desktop/dark-mode/dashboard.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785342098/portfolio/sonary-dashboard/05---user-setting/desktop/light-mode/team-member-board.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785342017/portfolio/sonary-dashboard/01---software-stack-page/desktop/dark-mode/dashboard---grid-with-all-columns-1.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785342019/portfolio/sonary-dashboard/01---software-stack-page/desktop/dark-mode/dashboard---grid-with-all-columns.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785342020/portfolio/sonary-dashboard/01---software-stack-page/desktop/dark-mode/dashboard---list---bulk-selection-button-delete.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785342022/portfolio/sonary-dashboard/01---software-stack-page/desktop/dark-mode/dashboard---list---categories-dropdown-open.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785342023/portfolio/sonary-dashboard/01---software-stack-page/desktop/dark-mode/dashboard---list---popup-delete-software.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785342024/portfolio/sonary-dashboard/01---software-stack-page/desktop/dark-mode/dashboard---list---status-dropdown-open.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785342026/portfolio/sonary-dashboard/01---software-stack-page/desktop/dark-mode/dashboard---list-with-all-columns.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785342028/portfolio/sonary-dashboard/01---software-stack-page/desktop/dark-mode/popups-set-1.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785342029/portfolio/sonary-dashboard/01---software-stack-page/desktop/dark-mode/popups-set-2.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785342031/portfolio/sonary-dashboard/01---software-stack-page/desktop/light-mode/dashboard---grid-with-all-columns.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785342032/portfolio/sonary-dashboard/01---software-stack-page/desktop/light-mode/dashboard---list---categories-dropdown-open.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785342034/portfolio/sonary-dashboard/01---software-stack-page/desktop/light-mode/dashboard---list---status-dropdown-open.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785342035/portfolio/sonary-dashboard/01---software-stack-page/desktop/light-mode/dashboard---list-with-all-columns.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785342036/portfolio/sonary-dashboard/01---software-stack-page/mobile/dark-mode/dashboard---empty---mobile.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785342038/portfolio/sonary-dashboard/01---software-stack-page/mobile/dark-mode/dashboard---grid---colapsed.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785342039/portfolio/sonary-dashboard/01---software-stack-page/mobile/dark-mode/dashboard---grid---mobile---bottom-menu.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785342040/portfolio/sonary-dashboard/01---software-stack-page/mobile/dark-mode/dashboard---grid---mobile.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785342042/portfolio/sonary-dashboard/01---software-stack-page/mobile/dark-mode/dashboard---grid---open-filter.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785342043/portfolio/sonary-dashboard/01---software-stack-page/mobile/dark-mode/dashboard---list---mobile---bottom-menu.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785342044/portfolio/sonary-dashboard/01---software-stack-page/mobile/dark-mode/dashboard---list---mobile.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785342046/portfolio/sonary-dashboard/01---software-stack-page/mobile/dark-mode/dashboard---list--open-filter.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785342047/portfolio/sonary-dashboard/01---software-stack-page/mobile/dark-mode/lightbox-375.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785342048/portfolio/sonary-dashboard/01---software-stack-page/mobile/dark-mode/question-in-2-steps.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785342050/portfolio/sonary-dashboard/01---software-stack-page/mobile/light-mode/3-steps.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785342051/portfolio/sonary-dashboard/01---software-stack-page/mobile/light-mode/dashboard---grid---mobile---bottom-menu.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785342053/portfolio/sonary-dashboard/01---software-stack-page/mobile/light-mode/dashboard---grid---mobile-1.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785342054/portfolio/sonary-dashboard/01---software-stack-page/mobile/light-mode/dashboard---grid---mobile-2.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785342055/portfolio/sonary-dashboard/01---software-stack-page/mobile/light-mode/dashboard---grid---mobile-3.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785342056/portfolio/sonary-dashboard/01---software-stack-page/mobile/light-mode/dashboard---grid---mobile.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785342057/portfolio/sonary-dashboard/01---software-stack-page/mobile/light-mode/dashboard---list---mobile---bottom-menu.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785342059/portfolio/sonary-dashboard/01---software-stack-page/mobile/light-mode/dashboard---list---mobile-1.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785342060/portfolio/sonary-dashboard/01---software-stack-page/mobile/light-mode/dashboard---list---mobile.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785342062/portfolio/sonary-dashboard/01---software-stack-page/mobile/light-mode/dropdown-375.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785342063/portfolio/sonary-dashboard/01---software-stack-page/mobile/light-mode/edit-software-992.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785342064/portfolio/sonary-dashboard/01---software-stack-page/mobile/light-mode/lightbox-375.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785342066/portfolio/sonary-dashboard/01---software-stack-page/mobile/light-mode/popup-375.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785342067/portfolio/sonary-dashboard/01---software-stack-page/mobile/light-mode/question-in-2-steps.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785342068/portfolio/sonary-dashboard/03---calculators-main-page/desktop/dark-mode/dashboard---forms.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785342070/portfolio/sonary-dashboard/03---calculators-main-page/desktop/light-mode/dashboard---forms.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785342074/portfolio/sonary-dashboard/03---calculators-main-page/mobile/dark-mode/dashboard---forms.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785342075/portfolio/sonary-dashboard/03---calculators-main-page/mobile/light-mode/dashboard---forms.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785342078/portfolio/sonary-dashboard/05---user-setting/desktop/dark-mode/dashboard---list-with-all-columns.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785342080/portfolio/sonary-dashboard/05---user-setting/desktop/dark-mode/profile-settings-1.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785342081/portfolio/sonary-dashboard/05---user-setting/desktop/dark-mode/profile-settings.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785342082/portfolio/sonary-dashboard/05---user-setting/desktop/dark-mode/reset-password---google---facebook---linkedin.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785342083/portfolio/sonary-dashboard/05---user-setting/desktop/dark-mode/reset-password.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785342085/portfolio/sonary-dashboard/05---user-setting/desktop/dark-mode/team-member-dropdown-menu---edit---resend---remove.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785342086/portfolio/sonary-dashboard/05---user-setting/desktop/dark-mode/team-member-board-1.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785342087/portfolio/sonary-dashboard/05---user-setting/desktop/dark-mode/team-member-board.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785342089/portfolio/sonary-dashboard/05---user-setting/desktop/light-mode/dashboard---list-with-all-columns.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785342090/portfolio/sonary-dashboard/05---user-setting/desktop/light-mode/profile-settings-1.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785342091/portfolio/sonary-dashboard/05---user-setting/desktop/light-mode/profile-settings.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785342093/portfolio/sonary-dashboard/05---user-setting/desktop/light-mode/reset-password---google---facebook---linkedin.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785342094/portfolio/sonary-dashboard/05---user-setting/desktop/light-mode/reset-password.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785342096/portfolio/sonary-dashboard/05---user-setting/desktop/light-mode/team-member-dropdown-menu---edit---resend---remove.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785342097/portfolio/sonary-dashboard/05---user-setting/desktop/light-mode/team-member-board-1.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785342099/portfolio/sonary-dashboard/05---user-setting/mobile/dark-mode/dashboard---list---mobile-1.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785342101/portfolio/sonary-dashboard/05---user-setting/mobile/dark-mode/dashboard---list---mobile-2.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785342102/portfolio/sonary-dashboard/05---user-setting/mobile/dark-mode/dashboard---list---mobile-3.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785342103/portfolio/sonary-dashboard/05---user-setting/mobile/dark-mode/dashboard---list---mobile-4.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785342104/portfolio/sonary-dashboard/05---user-setting/mobile/dark-mode/dashboard---list---mobile-5.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785342106/portfolio/sonary-dashboard/05---user-setting/mobile/dark-mode/dashboard---list---mobile.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785342107/portfolio/sonary-dashboard/05---user-setting/mobile/dark-mode/reset-password.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785342108/portfolio/sonary-dashboard/05---user-setting/mobile/light-mode/dashboard---list---mobile-1.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785342109/portfolio/sonary-dashboard/05---user-setting/mobile/light-mode/dashboard---list---mobile-2.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785342111/portfolio/sonary-dashboard/05---user-setting/mobile/light-mode/dashboard---list---mobile-3.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785342112/portfolio/sonary-dashboard/05---user-setting/mobile/light-mode/dashboard---list---mobile-4.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785342113/portfolio/sonary-dashboard/05---user-setting/mobile/light-mode/dashboard---list---mobile-5.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785342114/portfolio/sonary-dashboard/05---user-setting/mobile/light-mode/dashboard---list---mobile.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785342116/portfolio/sonary-dashboard/05---user-setting/mobile/light-mode/reset-password.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785342117/portfolio/sonary-dashboard/07---dashboard/desktop/dark-mode/dashboard-1.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785342121/portfolio/sonary-dashboard/07---dashboard/mobile/dark-mode/dashboard.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785342123/portfolio/sonary-dashboard/16---chat-bot/desktop/dark-mode/01.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785342124/portfolio/sonary-dashboard/16---chat-bot/desktop/dark-mode/02.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785342126/portfolio/sonary-dashboard/16---chat-bot/desktop/dark-mode/03.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785342127/portfolio/sonary-dashboard/16---chat-bot/desktop/dark-mode/04.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785342129/portfolio/sonary-dashboard/16---chat-bot/desktop/dark-mode/05.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785342130/portfolio/sonary-dashboard/16---chat-bot/desktop/dark-mode/06.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785342132/portfolio/sonary-dashboard/16---chat-bot/desktop/light-mode/01.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785342133/portfolio/sonary-dashboard/16---chat-bot/desktop/light-mode/02.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785342135/portfolio/sonary-dashboard/16---chat-bot/desktop/light-mode/03.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785342136/portfolio/sonary-dashboard/16---chat-bot/desktop/light-mode/04.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785342137/portfolio/sonary-dashboard/16---chat-bot/desktop/light-mode/05.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785342139/portfolio/sonary-dashboard/16---chat-bot/desktop/light-mode/collapse.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785342140/portfolio/sonary-dashboard/16---chat-bot/mobile/dark-mode/mobile---01.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785342142/portfolio/sonary-dashboard/16---chat-bot/mobile/dark-mode/mobile---02.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785342144/portfolio/sonary-dashboard/16---chat-bot/mobile/dark-mode/mobile---04.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785342145/portfolio/sonary-dashboard/16---chat-bot/mobile/dark-mode/mobile---07.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785342146/portfolio/sonary-dashboard/16---chat-bot/mobile/light-mode/mobile---10.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785342147/portfolio/sonary-dashboard/16---chat-bot/mobile/light-mode/mobile---11.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785342149/portfolio/sonary-dashboard/16---chat-bot/mobile/light-mode/mobile---14.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785342150/portfolio/sonary-dashboard/16---chat-bot/mobile/light-mode/mobile---8.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785342151/portfolio/sonary-dashboard/16---chat-bot/mobile/light-mode/mobile---9.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785342473/portfolio/sonary-dashboard/16-chat-bot/mobile/dark-mode/mobile-03.webp',
		],
		tags: ['SaaS', 'Dashboard', 'Design System', 'Dark Mode', 'AI-UX', 'Responsive'],
		featured: true,
		orientation: 'landscape',
	},
	{
		slug: 'sonary-website',
		title: `Sonary Marketing website`,
		client: `Ryze Beyond`,
		year: '2019 – 2026',
		category: 'SaaS',
		categories: ['SaaS', 'UI/UX'],
		shortDesc: `Three major redesigns of Sonary’s SaaS comparison platform since 2019: 1,400+ indexed pages across 37 software categories, WordPress to Webflow migration.`,
		fullDesc: `Product designer on Sonary’s SaaS comparison and review platform since 2019. Design system that later seeded the Sonary Dashboard product. See structured case study below.`,
		liveUrl: 'https://sonary.com',
		scope: [
			`3 major redesigns since 2019`,
			`1,400+ indexed pages across 37 software categories`,
			`5 breakpoints`,
			`WordPress to Webflow migration on the latest redesign`,
		],
		sections: [
			{
				heading: 'Context',
				body: `Sonary is a SaaS software comparison and review platform for SMBs, published by Ryze Beyond. The site covers 37 software categories (AI, E-commerce, Design, Development, Finance, HR, IT, Productivity, Sales & Marketing, and more) through buying guides, side-by-side comparisons, editorial reviews, and category lineups. It complements Sonary Dashboard: the software subscription tracker from the same publisher, shipped in 2026.`,
			},
			{
				heading: 'Role',
				body: `Product designer on the site since 2019. Three major redesigns spaced roughly two years apart, each running from research through post-implementation design QA. Between redesigns, continuous iteration: new pages, new features, incremental improvements.`,
			},
			{
				heading: 'Approach',
				body: `Constant benchmarking of domain references (G2, Capterra, Software Advice) cross-referenced with Dribbble and Pinterest to avoid the “directory” look. On the latest redesign, the research phase was accelerated with Midjourney, Firefly and Figma AI for moodboards and concept exploration.

The design system was built for the site starting in 2019 (color tokens, Inter typography, radius, light and dark modes), later extended to the Sonary Dashboard product shipped in 2026. Components were designed from day one as editable templates so the content team could add reviews without design intervention.`,
			},
			{
				heading: 'Key challenge',
				body: `Designing a system that could absorb the site’s growth: 37 very different software categories (finance, AI, HR, e-commerce…) and 1,400+ indexed, CMS-generated pages, without losing consistency or editorial tone. Every template needed to feel warm and inviting despite the functional density (comparison tables, review cards, scoring, lineups).

Addressed through a strict smart-component hierarchy and a library of editorial patterns (illustrated headers, quote blocks, category chips) that break up the dense sections.`,
			},
			{
				heading: 'What I shipped', // V13, S165.1
				body: `Templates covering homepage, article hub, article, review, comparison, alternative/lineup, about and category pages: 1,400+ indexed pages generated through the CMS across 37 software categories.

Notable components: homepage, 37-category mega menu, review card, comparison table, interactive lineup: all built as smart components reused across templates.

Five breakpoints designed systematically (Desktop 1920, Laptop 1280, Tablet landscape, Tablet portrait, Mobile 375). WordPress to Webflow migration on the latest redesign, with a handoff to the content team. Cross-functional work with PM, front-end and back-end developers, content writers, marketing and SEO.`,
			},
			{
				heading: 'What I took from it',
				body: `Almost 7 years on the same site taught me that a design system lasts when it makes the team autonomous (content, marketing, developers), not when it piles on rules.`,
			},
		],
		// article-hub/ files were uploaded before the -desktop / -mobile naming
		// convention was locked in. Match by unique substring so the URL patch
		// stays scoped to these two files. Ordering matters: the "-1" suffix
		// key must come before the bare key so a startsWith-style substring
		// match hits the mobile variant first.
		imageDeviceOverrides: {
			'article-hub/article-hub-1': 'mobile',
			'article-hub/article-hub.webp': 'desktop',
		},
		thumbnail: 'https://res.cloudinary.com/akael/image/upload/v1785342185/portfolio/sonary-website/homepage/home-page-desktop.webp',
		gallery: [
			'https://res.cloudinary.com/akael/image/upload/v1785342185/portfolio/sonary-website/homepage/home-page-desktop.webp',
			'https://res.cloudinary.com/akael/image/upload/c_crop,w_375,h_9963,x_24,y_0/v1785342187/portfolio/sonary-website/homepage/home-page-mobile.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785342169/portfolio/sonary-website/alternative-prod-info/alternative---desktop.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785342172/portfolio/sonary-website/alternative-prod-info/mobile.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785342174/portfolio/sonary-website/article-hub/article-hub-1.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785342177/portfolio/sonary-website/article-hub/article-hub.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785342180/portfolio/sonary-website/articles/article---desktop.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785342193/portfolio/sonary-website/lineup/lineup---desktop.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785342199/portfolio/sonary-website/review-hub/desktop.webp',
			'https://res.cloudinary.com/akael/image/upload/c_crop,w_375,h_4707,x_14,y_0/v1785342201/portfolio/sonary-website/review-hub/mobile.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785342204/portfolio/sonary-website/review-page/review-page---desktop-side-table-of-content.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785342207/portfolio/sonary-website/review-page/review-page---with-table-of-content-open---mobile.webp',
			'https://res.cloudinary.com/akael/image/upload/c_crop,w_343,h_2485,x_2,y_0/v1785342210/portfolio/sonary-website/write-a-review/write-review-step-2---mobile.webp',
		],
		tags: ['Marketing Site', 'Content', 'SEO'],
		featured: true,
		orientation: 'portrait',
	},
	{
		slug: 'top5',
		title: `Top5`,
		client: `Ryze Beyond`,
		year: '2020 – 2026',
		category: 'SaaS',
		categories: ['SaaS', 'B2B', 'UI/UX'],
		shortDesc: `One parametric Figma design system behind 40+ verticals, from mattresses and POS providers to dating.`,
		pageIntro: "One parametric Figma design system behind 40+ verticals, from mattresses and POS providers to dating. I set each site’s brand colors and button shapes in the system, across 5 screen formats, so I design a new element once for every vertical. I built it from atomic components with auto-layout, and the other designers started from it. For the developers, I made a reference page with every component variant in numbered tables, and a clickable index inside Figma.",
		fullDesc: `Product designer on Top5 since 2020: a family of comparison sites, 40+ verticals all powered by one parametric Figma design system (smart components that inherit color tokens from their parent frame). See structured case study below.`,
		liveUrl: 'https://top5-mattresses.com',
		scope: [
			`40+ verticals on one parametric Figma design system`,
			`Shared templates from homepage to review and lineup pages`,
			`5 breakpoints`,
			`WordPress to Webflow migration on the latest redesign`,
		],
		sections: [
			{
				heading: 'Context',
				body: `Top5 is a family of comparison sites for products and services aimed at SMBs, published by Ryze Beyond. The family currently spans 40+ verticals (mattresses, POS providers, merchant services, dating sites, website builders, and more), each on its own domain (top5-mattresses.com, top-posproviders.com, top-merchantservices.com, top5-datingsites.com…) but all powered by a shared parametric design system.`,
			},
			{
				heading: 'Role',
				body: `Product designer on Top5 since 2020. Three major redesigns and continuous iteration between them: new smart components, incremental improvements. From research through post-implementation design QA.`,
			},
			{
				heading: 'Approach',
				body: `Benchmarking of premium comparison sites (G2, Capterra, NerdWallet, Wirecutter) cross-referenced with Dribbble and Pinterest. On the latest redesign (2023, visible in the shared POS Figma video), the research phase was accelerated with Midjourney, Firefly and Figma AI for moodboards and concepts. Components were designed from day one as editable smart components so the content team could add reviews and lineups without design intervention.`,
			},
			{
				heading: 'Key challenge',
				body: `Designing a system that could serve 40+ distinct verticals (entirely different content, its own color identity per site), without duplicating components manually. Every site needed its own accent (from four base themes, extensible to more) while sharing the same UI architecture and behavior.

Addressed through a parametric design system in Figma: each smart component reads its color tokens from its parent frame via Figma variables. Result: a drag-and-drop into a pre-themed section re-skins all colored elements automatically (buttons, chips, cards, accents): a single asset serving all 40+ verticals, just by changing the parent container.`,
			},
			{
				heading: 'What I shipped', // V13, S165.1
				body: `Parametric design system covering homepage, article, comparison, lineup, review, about and category pages, deployed across 40+ verticals. Five breakpoints designed systematically (Desktop 1920, Laptop 1280, Tablet landscape, Tablet portrait, Mobile 375). WordPress to Webflow migration on the latest redesign, with a handoff to the content team. Cross-functional work with PM, front-end and back-end developers, content writers, marketing and SEO.`,
			},
			{
				heading: 'What I took from it',
				body: `A well-architected smart component system (one that inherits tokens from its container rather than binding manually) multiplies production velocity. What could have cost 40+ verticals × N components becomes one design system × 40+ parametric variants. The discipline required upfront (structured Figma variables, container-first thinking) pays off across the entire lifespan of the project.`,
			},
		],
		thumbnail: 'https://res.cloudinary.com/akael/image/upload/portfolio/top5/homepage/mattresses-desktop-1920.webp',
		gallery: [
			'https://res.cloudinary.com/akael/image/upload/portfolio/top5/homepage/mattresses-desktop-1920.webp',
			'https://res.cloudinary.com/akael/image/upload/portfolio/top5/homepage/voip-desktop-1920.webp',
			'https://res.cloudinary.com/akael/image/upload/portfolio/top5/homepage/mattresses-mobile-375.webp',
			'https://res.cloudinary.com/akael/image/upload/portfolio/top5/article/article-side-bar-1920.webp',
			'https://res.cloudinary.com/akael/image/upload/portfolio/top5/article/article-375.webp',
			'https://res.cloudinary.com/akael/image/upload/portfolio/top5/comparison/comparison-page---desktop-1920.webp',
			'https://res.cloudinary.com/akael/image/upload/portfolio/top5/comparison/mobile---375---inner-343.webp',
			'https://res.cloudinary.com/akael/image/upload/portfolio/top5/lineup/website-width-1920---container-1140---lineup-950.webp',
			'https://res.cloudinary.com/akael/image/upload/portfolio/top5/lineup/website-width-375---container-343---lineup-344.webp',
			'https://res.cloudinary.com/akael/image/upload/portfolio/top5/about-us/about-us-page-desktop-1920.webp',
			'https://res.cloudinary.com/akael/image/upload/portfolio/top5/about-us/about-us-page-mobile-375.webp',
			'https://res.cloudinary.com/akael/image/upload/portfolio/top5/review-page/review-page---desktop-1920.webp',
			'https://res.cloudinary.com/akael/image/upload/portfolio/top5/review-page/review-page---mobile-375.webp',
		],
		tags: ['Editorial', 'Comparison'],
		featured: false,
		orientation: 'portrait',
	},
	{
		slug: 'ryze-brand',
		title: `Ryze Beyond`,
		client: `Ryze Beyond`,
		year: '2026',
		category: 'Branding',
		categories: ['Branding', 'UI/UX'],
		shortDesc: `The third full redesign of Ryze Beyond’s marketing website, delivered in 2026, with an abstract-illustration design system built from scratch.`,
		pageIntro: "The third full redesign of Ryze Beyond’s marketing website, delivered in 2026, with an abstract-illustration design system built from scratch. The site presents the company’s mission, products, team and open jobs. I benchmarked tech sites such as Linear, Vercel and Stripe, and kept the signature brand colors for continuity.",
		fullDesc: `Product designer on the 2026 redesign of ryzebeyond.com: the marketing website for the company behind Sonary Dashboard, Sonary Website, Top5, Playright and other products. Third full redesign of the site, with an abstract-illustration design system built from scratch. See structured case study below.`,
		liveUrl: 'https://ryzebeyond.com/',
		scope: [
			`Full marketing website, delivered in 2026`,
			`Design system and illustration system built for the project`,
			`5 breakpoints, light and dark modes`,
		],
		sections: [
			{
				heading: 'Context',
				body: `Ryze Brand is the marketing website for Ryze Beyond, the company behind Sonary Dashboard, Sonary Website, Top5, Playright and other products. The site presents the mission, products, team, and hiring opportunities. Third full redesign of the site since its creation: the first by a previous designer (~2019), the second by an external agency (~2023), this one in 2026.`,
			},
			{
				heading: 'Role',
				body: `Product designer on the 2026 redesign. From research through post-implementation design QA.`,
			},
			{
				heading: 'Approach',
				body: `Benchmarking of tech corporate sites (Linear, Vercel, Stripe, Notion, Figma) and the marketing sites of the domain’s main comparison platforms (G2, Capterra, Top10), cross-referenced with Dribbble, Pinterest and Behance to avoid the “generic corporate” look. Research phase accelerated with Midjourney, Firefly, Figma AI, ChatGPT and Leonardo AI for moodboards, illustrative concepts and exploratory tests. Design system built from scratch for this project, drawing on elements inherited from the previous version (signature brand colors, a few graphic elements kept for visual continuity).`,
			},
			{
				heading: 'Key challenge',
				body: `Several visual directions were explored collaboratively before landing on the final line. One of the challenges was finding the right balance between a tech-forward identity (positioning Ryze as a modern SaaS publisher) and a warm personality that could speak equally to hiring talent and to business partners.

The solution: a system of abstract illustrations (colored geometric shapes, textured patterns) used as a visual thread across the entire site. More narrative explorations (illustrated characters) were carried out during the process: a few remain visible in the selection presented here.`,
			},
			{
				heading: 'What I shipped', // V13, S165.1
				body: `Full marketing website: homepage, product showcases (Sonary Dashboard, Website, Top5, Playright), about, team, careers, legal. Design system built for this project (typography, palette derived from the existing brand, radius, illustration system, light and dark modes). Five breakpoints (Desktop 1920, Laptop 1280, Tablet landscape, Tablet portrait, Mobile 375). Cross-functional work with PM, front-end and back-end developers, content writers, marketing and SEO.`,
			},
			{
				heading: 'What I took from it',
				body: `A corporate site has multiple simultaneous audiences (customers, investors, hiring talent), and each reads a visual through its own filter. Designing a system that lets the same page speak to these different audiences takes more iteration rounds than a product site aimed at a single audience. The final compromise (abstract illustrations as the visual thread) illustrates that tension well.`,
			},
		],
		// Full site captures organised by David into 10 numbered folders (01-09
		// + Other). Every filename with -desktop / -mobile tokens is auto-
		// classified. "All Field" is a wide form-field spec board and David
		// wants it rendered full-width (1200px) alongside the other desktop
		// captures, so we override it to desktop — the Other zone disappears.
		imageDeviceOverrides: {
			'other/all-field': 'desktop',
		},
		thumbnail: 'https://res.cloudinary.com/akael/image/upload/portfolio/ryze/01---homepage/ryze-website---homepage---example-of-lines-per-section---desktop-2.png',
		gallery: [
			// 01 — Homepage (2 desktop variants + 2 mobile variants)
			'https://res.cloudinary.com/akael/image/upload/portfolio/ryze/01---homepage/ryze-website---homepage---example-of-lines-per-section---desktop-2.png',
			'https://res.cloudinary.com/akael/image/upload/portfolio/ryze/01---homepage/ryze-website---homepage---mobile-2-v2.webp',
			// 02 — About us
			'https://res.cloudinary.com/akael/image/upload/portfolio/ryze/02---about-us/ryze-website---about-us---desktop.png',
			'https://res.cloudinary.com/akael/image/upload/portfolio/ryze/02---about-us/ryze-website---about-us---mobile.png',
			// 03 — What we do
			'https://res.cloudinary.com/akael/image/upload/portfolio/ryze/03---what-we-do/ryze-website---what-we-do---desktop.png',
			'https://res.cloudinary.com/akael/image/upload/portfolio/ryze/03---what-we-do/ryze-website---what-we-do---mobile-v2.png',
			// 04 — Careers
			'https://res.cloudinary.com/akael/image/upload/portfolio/ryze/04---careers/carreer-desktop.png',
			'https://res.cloudinary.com/akael/image/upload/portfolio/ryze/04---careers/carreer-mobile.png',
			// 05 — Inner Careers
			'https://res.cloudinary.com/akael/image/upload/portfolio/ryze/05---inner-carerrs/inner-carreer---desktop.png',
			'https://res.cloudinary.com/akael/image/upload/portfolio/ryze/05---inner-carerrs/inner-carreer---mobile.png',
			// 06 — Case Study (mobile only)
			'https://res.cloudinary.com/akael/image/upload/portfolio/ryze/06---case-study/case-study---mobile.png',
			// 07 — Partner with Us
			'https://res.cloudinary.com/akael/image/upload/portfolio/ryze/07---partner-with-us/partner-with-us---desktop---1.png',
			'https://res.cloudinary.com/akael/image/upload/portfolio/ryze/07---partner-with-us/partner-with-us---mobile---1.png',
			// 08 — Error 404
			'https://res.cloudinary.com/akael/image/upload/portfolio/ryze/08---error-404/error-404---desktop.png',
			'https://res.cloudinary.com/akael/image/upload/portfolio/ryze/08---error-404/error-404---mobile.png',
			// 09 — Legal (mobile only)
			'https://res.cloudinary.com/akael/image/upload/portfolio/ryze/09---legal/legal-page-mobile---1.png',
			// Other — All Field (misc, no dev/mobile split)
			'https://res.cloudinary.com/akael/image/upload/portfolio/ryze/other/all-field.png',
		],
		tags: ['Branding', 'Identity'],
		featured: false,
		orientation: 'portrait',
	},
	{
		slug: 'sonary-mailer',
		title: `Sonary Email templates`,
		client: `Ryze Beyond`,
		year: '2025',
		category: 'SaaS',
		categories: ['SaaS', 'UI/UX'],
		shortDesc: `A modular master email template for the Sonary ecosystem: 600 and 375 px breakpoints, dark-mode aware, on brand.`,
		fullDesc: `Product designer on the Sonary email marketing and newsletter template system (2025). Built on the existing Sonary design system tokens; a master template spinning off into multiple campaign variants. See structured case study below.`,
		scope: [
			`One master template for newsletters, campaigns, alerts and digests`,
			`2 breakpoints (600 and 375 px)`,
			`Light and dark modes`,
			`Developer handoff`,
		],
		sections: [
			{
				heading: 'Context',
				body: `Sonary Mailer is an email marketing and newsletter template system built for Ryze Beyond in 2025. It complements the Sonary ecosystem (Dashboard product + Website comparison platform) by enabling marketing campaigns, editorial digests, and communications in a visual style consistent with the rest of the brand.`,
			},
			{
				heading: 'Role',
				body: `Product designer on the mailer, owning art direction end-to-end. Collaborated with the content writer on editorial structure. Delivered from research through design, template specs, dev handoff, and QA.`,
			},
			{
				heading: 'Approach',
				body: `Benchmarking of email marketing references (Mailchimp, HubSpot, Substack) cross-referenced with Dribbble and Pinterest. Research phase accelerated with Midjourney, Firefly and Figma AI for moodboards and concepts. No new design system: templates built on the existing Sonary design system tokens (Inter typography, palette, radius, light and dark modes) for immediate brand consistency. A master template designed to spin off into multiple variants depending on the campaign type.`,
			},
			{
				heading: 'Key challenge',
				body: `Email app technical constraints are rigid: maximum 600-pixel width on desktop (past that, apps truncate or zoom), and mobile rendering that must adapt automatically to the device’s width, with a design reference at 375 pixels. This means a much narrower grid than standard web, and a mobile-first layout designed at 375 and scaled up to 600.

Addressed through a master template with two strict breakpoints (Desktop 600, Mobile 375) and components that restructure vertically on mobile: each block designed to be added, removed, or duplicated without breaking the layout.`,
			},
			{
				heading: 'What I shipped', // V13, S165.1
				body: `Master email template (header, hero, article sections, CTA, footer) ready to spin off into multiple variants (editorial newsletter, product campaign, alert, digest). Two breakpoints designed (Desktop 600, Mobile 375). Light and dark modes consistent with the rest of the Sonary ecosystem. Dev handoff.`,
			},
			{
				heading: 'What I took from it',
				body: `An email isn’t a web page: technical constraints (width, heterogeneous email apps, table-based rendering) force a different discipline. Designing a master template modular enough to absorb every future campaign is more valuable than one polished one-off: it’s a design system in a very small footprint.`,
			},
		],
		thumbnail: 'https://res.cloudinary.com/akael/image/upload/v1785342153/portfolio/sonary-mailer/desktop/mailer-1-desktop.webp',
		cardThumb: 'https://res.cloudinary.com/akael/image/upload/c_fill,ar_4:3,g_north,w_1200/l_portfolio:sonary-mailer:mobile:mailer-4-mobile,c_fill,ar_9:18,g_north,w_280,r_28,bo_8px_solid_rgb:d9d9d9/fl_layer_apply,g_south_east,x_56,y_48/q_auto,f_auto/v1785342157/portfolio/sonary-mailer/desktop/mailer-4-desktop.webp',
		gallery: [
			'https://res.cloudinary.com/akael/image/upload/v1785342153/portfolio/sonary-mailer/desktop/mailer-1-desktop.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785342154/portfolio/sonary-mailer/desktop/mailer-2-desktop.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785342156/portfolio/sonary-mailer/desktop/mailer-3-desktop.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785342157/portfolio/sonary-mailer/desktop/mailer-4-desktop.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785342159/portfolio/sonary-mailer/mobile/mailer-1-mobile.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785342160/portfolio/sonary-mailer/mobile/mailer-2-mobile.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785342161/portfolio/sonary-mailer/mobile/mailer-3-mobile.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785342163/portfolio/sonary-mailer/mobile/mailer-4-mobile.webp',
		],
		tags: ['Email Design', 'Templates', 'Responsive'],
		featured: false,
		orientation: 'landscape',
	},
	{
		slug: 'playright',
		title: `Playright`,
		client: `Ryze Beyond`,
		year: '2019 – 2026',
		category: 'iGaming',
		categories: ['iGaming', 'UI/UX'],
		shortDesc: `A UK online casino comparison platform: redesign of the homepage and ranking pages, with hover animations coded in HTML/CSS, under UKGC rules.`,
		pageIntro: "A UK online casino comparison platform: redesign of the homepage and ranking pages, with hover animations coded in HTML/CSS, under UKGC (UK Gambling Commission, the UK’s gambling regulator) rules. Players compare offers through reviews, side-by-side tables and top lists, with pages by game type and payment method. I handed the hover animations to the developers ready to integrate, and worked with the PM, developers, content writers, marketing and SEO.",
		fullDesc: `Designer on Playright, Ryze Beyond’s UK online casino comparison platform: redesign of the homepage and the ranking pages, with hover animations I coded in HTML/CSS. See structured case study below.`,
		liveUrl: 'https://playright.co.uk/casino/reviews/',
		liveUrlNote: `Note: the site is geo-restricted to the UK. A VPN is required to view it from outside.`,
		scope: [
			`Homepage and ranking pages redesigned`,
			`Hover animations coded in HTML/CSS`,
			`UKGC responsible-gambling requirements built in`,
		],
		sections: [
			{
				heading: 'Context',
				body: `Playright is an online casino comparison platform for the UK market, published by Ryze Beyond. The site guides players toward the best offers through editorial reviews, side-by-side comparisons, top listings, and vertical pages by game type or payment method. The domain is geo-restricted: UK-only access; a VPN is required to view it from outside the UK.`,
			},
			{
				heading: 'Role',
				body: `I redesigned the Playright homepage and its ranking pages, and coded their hover animations myself in HTML/CSS. The rest of the site was not part of this redesign.`,
			},
			{
				heading: 'Approach',
				body: `Benchmarking of casino comparison sites (AskGamblers, Casino.org, Gambling.com) and visual references from Dribbble and Pinterest. Research was accelerated with Midjourney, Firefly and Figma AI for moodboards and concepts.`,
			},
			{
				heading: 'Key challenge',
				body: `Balancing UK regulatory constraints (UKGC framework, responsible gambling notices, transparency on bonuses and wagering) with a compelling design that had to convert on a saturated market of comparators. Adding trust blocks (18+, GamStop, responsible gambling) without crushing the visual hierarchy.`, // V13, S155: the "particular status in the Ryze roadmap" paragraph removed
			},
			{
				heading: 'What I shipped', // V13, S165.1
				body: `Redesigned homepage and ranking pages, with hover animations coded in HTML/CSS and handed to the developers ready to integrate. Cross-functional work with PM, front-end and back-end developers, content writers, marketing and SEO.`,
			},
		],
		thumbnail: 'https://res.cloudinary.com/akael/image/upload/v1785341989/portfolio/playright/home-page/desktop---1200px---container-1140px.webp',
		gallery: [
			'https://res.cloudinary.com/akael/image/upload/v1785341989/portfolio/playright/home-page/desktop---1200px---container-1140px.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785341991/portfolio/playright/home-page/desktop---1920px---container-1140px.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785341993/portfolio/playright/home-page/laptop---992px---container-944px.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785341995/portfolio/playright/home-page/mobile---375px---container-343px.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785341997/portfolio/playright/home-page/tablet---768px---container-720px.webp',
			// Two of the three identical Sky Vegas cards cut out (CL2, 13/11): the
			// capture’s top up to the first card, then everything after the third,
			// joined by Cloudinary. The original file is untouched.
			'https://res.cloudinary.com/akael/image/upload/c_crop,w_375,h_1729,x_0,y_0/c_pad,w_375,h_11775,g_north,b_rgb:0b0b13/l_portfolio:playright:prodlist:mobile---375px---container-343px,c_crop,w_375,h_10046,x_0,y_2159/fl_layer_apply,g_south/v1785342000/portfolio/playright/prodlist/mobile---375px---container-343px.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785342002/portfolio/playright/prodlist/tablet---768px---container-720px.webp',
		],
		tags: ['iGaming', 'Casino Comparison', 'UX'],
		featured: false,
		orientation: 'portrait',
	},
	{
		slug: 'ui-ux-vintage',
		title: `UI/UX work (2011 – 2018)`,
		client: `Several companies`,
		year: '2011 – 2018',
		category: 'UI/UX',
		shortDesc: `Selection of UI/UX work from 2011 – 2018: Wochat instant translation app, a full SaaS dashboard, plus personal explorations in music apps, landing concepts and wireframes.`,
		pageIntro: "Selection of UI/UX work I produced between 2011 and 2018, before Ryze Beyond, across several companies. It includes Wochat, a mobile instant translation app with voice, text and video chat, and a full SaaS dashboard for customer, product and invoicing management with a built-in chat room. On every project I covered the full cycle: research, low-fi wireframes, high-fidelity design, iteration and developer handoff. I also added personal explorations: music apps (MUSIK, HitShot, ALEXIA), landing page concepts and wireframes.",
		/* Étape 14, ajout 2 (B): repeated the text on the left (pageIntro),
		   no longer shown on this page, kept here:
		fullDesc: `Selection of UI/UX work produced between 2011 and 2018, before Ryze Beyond. This period spanned several companies I worked at: notably a mobile instant translation app (Wochat, voice + text + video) and a full SaaS dashboard for customer / product / invoicing management with an integrated chat room. Every project covered the full cycle: research, low-fi wireframes, high-fidelity design, iteration, and dev handoff.

The remaining captures gather more personal designs: music apps (MUSIK, HitShot, ALEXIA), landing page concepts (Ultra Bright System, Model Photos Creation) and wireframe explorations, produced outside any professional brief, to test visual directions, keep the practice sharp, and explore more experimental palettes than the ones allowed in a professional context.`, */
		thumbnail: 'https://res.cloudinary.com/akael/image/upload/v1785346103/portfolio/old-wix/ui-ux/ui-ux-20.webp',
		gallery: [
			'https://res.cloudinary.com/akael/image/upload/v1785346098/portfolio/old-wix/ui-ux/ui-ux-17.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785346083/portfolio/old-wix/ui-ux/ui-ux-09.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785346103/portfolio/old-wix/ui-ux/ui-ux-20.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785346073/portfolio/old-wix/ui-ux/ui-ux-03.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785346101/portfolio/old-wix/ui-ux/ui-ux-19.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785346096/portfolio/old-wix/ui-ux/ui-ux-16.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785346099/portfolio/old-wix/ui-ux/ui-ux-18.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785346076/portfolio/old-wix/ui-ux/ui-ux-05.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785346069/portfolio/old-wix/ui-ux/ui-ux-01.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785346071/portfolio/old-wix/ui-ux/ui-ux-02.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785346075/portfolio/old-wix/ui-ux/ui-ux-04.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785346094/portfolio/old-wix/ui-ux/ui-ux-15.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785346078/portfolio/old-wix/ui-ux/ui-ux-06.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785346081/portfolio/old-wix/ui-ux/ui-ux-08.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785346089/portfolio/old-wix/ui-ux/ui-ux-13.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785346084/portfolio/old-wix/ui-ux/ui-ux-10.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785346092/portfolio/old-wix/ui-ux/ui-ux-14.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785346088/portfolio/old-wix/ui-ux/ui-ux-12.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785346080/portfolio/old-wix/ui-ux/ui-ux-07.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785346086/portfolio/old-wix/ui-ux/ui-ux-11.webp',
		],
		tags: ['UI', 'UX', 'Fintech', 'Mobile'],
		featured: false,
		orientation: 'portrait',
	},
	{
		slug: 'branding-old',
		title: `Wochat App and brand design`, // étape 14, ajout 1 (S34); was `Digital campaigns & ad design (2006 – 2011)`
		client: `Wochat`, // was `Arc Interactive / Publicis`
		year: '2017 – 2018', // was '2006 – 2011'
		category: 'Branding',
		categories: ['Branding', 'UI/UX'],
		shortDesc: `Wochat (now Slatch) is a messaging app, like WhatsApp, with instant translation of text messages, voice recordings and video calls: each person speaks their own language, and the other person gets it in theirs.`,
		// was: shortDesc: `Digital campaigns produced at Arc Interactive (Publicis Group) between 2006 and 2011: mini-sites, mini-games and animated banners in Flash and HTML/CSS. Cactus awards period.`,
		pageIntro: "Wochat (now Slatch) is a messaging app, like WhatsApp, with instant translation of text messages, voice recordings and video calls: each person speaks their own language, and the other person gets it in theirs. In a startup of about four people, in 2017 – 2018, I designed the whole product: the app with its design system and icons, the website, the Google Play visuals, the presentations and the animations. I also built the brand from scratch: many logo and name tests, the meetings that chose the name, then a brand book with the logo rules, colors and typography.",
		/* Étape 14, ajout 1 (S34): the old story (Arc Interactive / Publicis) is
		   no longer shown on this page, kept here:
		fullDesc: `Selection of work produced between 2006 and 2011 at Arc Interactive, a media agency of the Publicis Group. My contribution covered the production of digital campaigns for several advertisers: short mini-sites (2 to 3 pages), mini-games and animated banners in large volume, built in Flash (Adobe) and in HTML/CSS.

Among the advertisers: Bank Leumi, Afeka Academic Engineering College, UMI Motors (Cadillac and Chevrolet importer in Israel) and others. Some of these campaigns were recognized with Cactus awards (gold, silver, bronze), the annual awards for advertising in Israel, in the years that followed.

The captures below gather a selection of 13 pieces of work from that period.`,
		*/
		thumbnail: 'https://res.cloudinary.com/akael/image/upload/v1785345947/portfolio/old-wix/branding/branding-01.webp',
		gallery: [
			'https://res.cloudinary.com/akael/image/upload/v1785345947/portfolio/old-wix/branding/branding-01.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785345949/portfolio/old-wix/branding/branding-02.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785345953/portfolio/old-wix/branding/branding-03.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785345954/portfolio/old-wix/branding/branding-04.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785345956/portfolio/old-wix/branding/branding-05.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785345959/portfolio/old-wix/branding/branding-06.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785345962/portfolio/old-wix/branding/branding-07.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785345964/portfolio/old-wix/branding/branding-08.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785345966/portfolio/old-wix/branding/branding-09.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785345968/portfolio/old-wix/branding/branding-10.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785345970/portfolio/old-wix/branding/branding-11.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785345971/portfolio/old-wix/branding/branding-12.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785345973/portfolio/old-wix/branding/branding-13.webp',
		],
		tags: ['Branding', 'Identity', 'Mobile app', 'Brand book'], // was ['Branding', 'Identity', 'Publicis', 'Awarded']
		featured: false,
		orientation: 'portrait',
	},
	{
		slug: 'gamingtech',
		title: `GamingTech Casino & sports betting platforms`,
		client: `GamingTech (SBTech Group)`,
		year: '2015 – 2017',
		category: 'iGaming',
		shortDesc: `Sole designer on GamingTech’s three brands (10Bet, Real Deal Bet, Bet Rally), each running a casino and a sports betting vertical, from 2015 to 2017.`,
		pageIntro: "Sole designer on GamingTech’s three brands (10Bet, Real Deal Bet, Bet Rally), each running a casino and a sports betting vertical, from 2015 to 2017. I handled all six sites in parallel and owned the branding, specifications and design of the three brands. For mobile and web, I drew the sketches and wireframes, then the full UI: game lobbies, bonus systems, deposit funnels and responsive landing pages. I also produced a large volume of promotional banners and interactive calendars, with animations delivered as videos, Flash (SWF) files and animated HTML5 / CSS3 banners. I built each banner as a complete, unique composition in Photoshop, a long and careful piece of work. Only some of the product screens I designed are shown here: the others were still confidential at the time.", // V12, S144: last sentence added; V12 ajout 3, S144.13: new wording; V13, S153: last sentence added
		/* Étape 14, ajout 2 (B): repeated the text on the left (pageIntro),
		   no longer shown on this page, kept here:
		fullDesc: `Selection of work produced at GamingTech (SBTech Group) between 2015 and 2017. Sole designer on the three brands operated by the company: 10Bet, Real Deal Bet and Bet Rally. Each brand ran two operational verticals (a casino and a sports betting site) for a total of six sites evolving in parallel.

Deliverables covered game lobbies, bonus systems, deposit funnels, promotional banners in large volume, mobile and desktop interfaces, as well as animations produced as videos and Flash (SWF) files for dynamic elements.`, */
		// V15, S175 (answer of CL2 / David, 26/11, point 2 of the V15 report): home card and share image
		// without the 10Bet site bar, cut as the banners (cut casino-12, 4:3 centred crop as Cloudinary's
		// c_fill g_north did, EDSR x4 then 1200 x 900). Was: https://res.cloudinary.com/akael/image/upload/v1785345993/portfolio/old-wix/casino/casino-12.webp
		// V16, S193 (choice of David): casino-03, the right part only (the woman with the gift, the film strip
		// and the roulette), 4:3, no text, 10Bet logos of the popcorn pot and the chips erased (S194);
		// from the EDSR x4 file of casino-03 (2408 px), crop 1460 x 1095 then 1200 x 900. V15 files in v15/old/.
		thumbnail: '/gamingtech/v16/thumb-casino-03.jpg',
		cardThumb: '/gamingtech/v16/thumb-casino-03.webp',
		gallery: [
			'https://res.cloudinary.com/akael/image/upload/e_improve:indoor:40/e_sharpen:40/v1785346052/portfolio/old-wix/sport-betting/sport-betting-06.webp',
			'https://res.cloudinary.com/akael/image/upload/e_improve:indoor:40/e_sharpen:40/v1785346057/portfolio/old-wix/sport-betting/sport-betting-09.webp',
			'https://res.cloudinary.com/akael/image/upload/e_improve:indoor:40/e_sharpen:40/v1785346047/portfolio/old-wix/sport-betting/sport-betting-03.webp',
			'https://res.cloudinary.com/akael/image/upload/e_improve:indoor:40/e_sharpen:40/v1785346043/portfolio/old-wix/sport-betting/sport-betting-01.webp',
			'https://res.cloudinary.com/akael/image/upload/e_improve:indoor:40/e_sharpen:40/v1785345979/portfolio/old-wix/casino/casino-04.webp',
			'https://res.cloudinary.com/akael/image/upload/e_improve:indoor:40/e_sharpen:40/v1785345978/portfolio/old-wix/casino/casino-03.webp',
			'https://res.cloudinary.com/akael/image/upload/e_improve:indoor:40/e_sharpen:40/v1785345974/portfolio/old-wix/casino/casino-01.webp',
			'https://res.cloudinary.com/akael/image/upload/e_improve:indoor:40/e_sharpen:40/v1785345976/portfolio/old-wix/casino/casino-02.webp',
			'https://res.cloudinary.com/akael/image/upload/e_improve:indoor:40/e_sharpen:40/v1785345981/portfolio/old-wix/casino/casino-05.webp',
			'https://res.cloudinary.com/akael/image/upload/e_improve:indoor:40/e_sharpen:40/v1785345982/portfolio/old-wix/casino/casino-06.webp',
			'https://res.cloudinary.com/akael/image/upload/e_improve:indoor:40/e_sharpen:40/v1785345988/portfolio/old-wix/casino/casino-09.webp',
			'https://res.cloudinary.com/akael/image/upload/e_improve:indoor:40/e_sharpen:40/v1785345989/portfolio/old-wix/casino/casino-10.webp',
			'https://res.cloudinary.com/akael/image/upload/e_improve:indoor:40/e_sharpen:40/v1785345991/portfolio/old-wix/casino/casino-11.webp',
			'https://res.cloudinary.com/akael/image/upload/e_improve:indoor:40/e_sharpen:40/v1785345993/portfolio/old-wix/casino/casino-12.webp',
			'https://res.cloudinary.com/akael/image/upload/e_improve:indoor:40/e_sharpen:40/v1785345994/portfolio/old-wix/casino/casino-13.webp',
			'https://res.cloudinary.com/akael/image/upload/e_improve:indoor:40/e_sharpen:40/v1785345996/portfolio/old-wix/casino/casino-14.webp',
			'https://res.cloudinary.com/akael/image/upload/e_improve:indoor:40/e_sharpen:40/v1785345998/portfolio/old-wix/casino/casino-15.webp',
			'https://res.cloudinary.com/akael/image/upload/e_improve:indoor:40/e_sharpen:40/v1785346000/portfolio/old-wix/casino/casino-16.webp',
			'https://res.cloudinary.com/akael/image/upload/e_improve:indoor:40/e_sharpen:40/v1785346001/portfolio/old-wix/casino/casino-17.webp',
			'https://res.cloudinary.com/akael/image/upload/e_improve:indoor:40/e_sharpen:40/v1785346002/portfolio/old-wix/casino/casino-18.webp',
			'https://res.cloudinary.com/akael/image/upload/e_improve:indoor:40/e_sharpen:40/v1785346004/portfolio/old-wix/casino/casino-19.webp',
			'https://res.cloudinary.com/akael/image/upload/e_improve:indoor:40/e_sharpen:40/v1785346006/portfolio/old-wix/casino/casino-20.webp',
			'https://res.cloudinary.com/akael/image/upload/e_improve:indoor:40/e_sharpen:40/v1785346010/portfolio/old-wix/casino/casino-22.webp',
			'https://res.cloudinary.com/akael/image/upload/e_improve:indoor:40/e_sharpen:40/v1785346012/portfolio/old-wix/casino/casino-23.webp',
			'https://res.cloudinary.com/akael/image/upload/e_improve:indoor:40/e_sharpen:40/v1785346013/portfolio/old-wix/casino/casino-24.webp',
			'https://res.cloudinary.com/akael/image/upload/e_improve:indoor:40/e_sharpen:40/v1785346015/portfolio/old-wix/casino/casino-25.webp',
			'https://res.cloudinary.com/akael/image/upload/e_improve:indoor:40/e_sharpen:40/v1785346016/portfolio/old-wix/casino/casino-26.webp',
			'https://res.cloudinary.com/akael/image/upload/e_improve:indoor:40/e_sharpen:40/v1785346018/portfolio/old-wix/casino/casino-27.webp',
			'https://res.cloudinary.com/akael/image/upload/e_improve:indoor:40/e_sharpen:40/v1785346021/portfolio/old-wix/casino/casino-29.webp',
			'https://res.cloudinary.com/akael/image/upload/e_improve:indoor:40/e_sharpen:40/v1785346023/portfolio/old-wix/casino/casino-30.webp',
			'https://res.cloudinary.com/akael/image/upload/e_improve:indoor:40/e_sharpen:40/v1785346025/portfolio/old-wix/casino/casino-31.webp',
			'https://res.cloudinary.com/akael/image/upload/e_improve:indoor:40/e_sharpen:40/v1785346026/portfolio/old-wix/casino/casino-32.webp',
			'https://res.cloudinary.com/akael/image/upload/e_improve:indoor:40/e_sharpen:40/v1785346029/portfolio/old-wix/casino/casino-34.webp',
			'https://res.cloudinary.com/akael/image/upload/e_improve:indoor:40/e_sharpen:40/v1785346033/portfolio/old-wix/casino/casino-36.webp',
			'https://res.cloudinary.com/akael/image/upload/e_improve:indoor:40/e_sharpen:40/v1785346045/portfolio/old-wix/sport-betting/sport-betting-02.webp',
			'https://res.cloudinary.com/akael/image/upload/e_improve:indoor:40/e_sharpen:40/v1785346049/portfolio/old-wix/sport-betting/sport-betting-04.webp',
			'https://res.cloudinary.com/akael/image/upload/e_improve:indoor:40/e_sharpen:40/v1785346051/portfolio/old-wix/sport-betting/sport-betting-05.webp',
			'https://res.cloudinary.com/akael/image/upload/e_improve:indoor:40/e_sharpen:40/v1785346054/portfolio/old-wix/sport-betting/sport-betting-07.webp',
			'https://res.cloudinary.com/akael/image/upload/e_improve:indoor:40/e_sharpen:40/v1785346055/portfolio/old-wix/sport-betting/sport-betting-08.webp',
			'https://res.cloudinary.com/akael/image/upload/e_improve:indoor:40/e_sharpen:40/v1785346059/portfolio/old-wix/sport-betting/sport-betting-10.webp',
			'https://res.cloudinary.com/akael/image/upload/e_improve:indoor:40/e_sharpen:40/v1785346060/portfolio/old-wix/sport-betting/sport-betting-11.webp',
			'https://res.cloudinary.com/akael/image/upload/e_improve:indoor:40/e_sharpen:40/v1785346062/portfolio/old-wix/sport-betting/sport-betting-12.webp',
			'https://res.cloudinary.com/akael/image/upload/e_improve:indoor:40/e_sharpen:40/v1785346064/portfolio/old-wix/sport-betting/sport-betting-13.webp',
			'https://res.cloudinary.com/akael/image/upload/e_improve:indoor:40/e_sharpen:40/v1785346066/portfolio/old-wix/sport-betting/sport-betting-14.webp',
			'https://res.cloudinary.com/akael/image/upload/e_improve:indoor:40/e_sharpen:40/v1785346068/portfolio/old-wix/sport-betting/sport-betting-15.webp',
		],
		tags: ['iGaming', 'Casino', 'Sports Betting', 'Banners', 'Flash'],
		featured: false,
		orientation: 'landscape',
	},
	{
		slug: 'tradologic',
		title: `Tradologic Casino platforms`,
		client: `Tradologic`,
		year: '2011 – 2013',
		category: 'iGaming',
		shortDesc: `Casino platform work at Tradologic (2011 – 2013): white-label backend for Crown Europe, City Club Casino, City Tower Casino and other operators.`,
		pageIntro: "Casino platform work at Tradologic (2011 – 2013): white-label backend for Crown Europe, City Club Casino, City Tower Casino and other operators. I designed the operator-facing interfaces and the player-facing UI: casino lobbies, promotional landing pages and desktop screens. I also produced promotional banners and animations, as videos and Flash (SWF) files, for rollouts in several markets. The screens shown here come from City Club Casino and City Tower Casino.",
		/* Étape 14, ajout 2 (B): repeated the text on the left (pageIntro),
		   no longer shown on this page, kept here:
		fullDesc: `Selection of work produced at Tradologic between 2011 and 2013 (about a year and a half to two years), within a team of several designers. Tradologic supplied white-label casino platforms to multiple operators: notably Crown Europe, City Club Casino and City Tower Casino, whose captures appear in this selection.

My work quickly took on the most visible projects. Deliverables covered game lobbies, promotional banners, desktop interfaces, and animations produced as videos and Flash (SWF) files.`, */
		thumbnail: 'https://res.cloudinary.com/akael/image/upload/v1785346008/portfolio/old-wix/casino/casino-21.webp',
		gallery: [
			'https://res.cloudinary.com/akael/image/upload/v1785345984/portfolio/old-wix/casino/casino-07.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785345986/portfolio/old-wix/casino/casino-08.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785346008/portfolio/old-wix/casino/casino-21.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785346020/portfolio/old-wix/casino/casino-28.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785346028/portfolio/old-wix/casino/casino-33.webp',
			'https://res.cloudinary.com/akael/image/upload/v1785346031/portfolio/old-wix/casino/casino-35.webp',
		],
		tags: ['iGaming', 'Casino', 'White-label', 'Banners', 'Flash'],
		featured: false,
		orientation: 'landscape',
	},
	// V23, S261: card "Icons & animations" (7th of Selected work, UI/UX filter); its page shows the
	// gallery of components/IconsAnimations.astro. Card image: CL2's icons-vignette-1600x1200.png
	// (validated by David), 1200 x 900 WebP for the card, JPEG for the share image (S250 rule).
	{
		slug: 'icons-animations',
		title: `Icons & animations`,
		client: `Ryze Beyond`,
		year: '2019 – 2026',
		category: 'UI/UX',
		categories: ['UI/UX'],
		shortDesc: `Icons, illustrations and animations I designed at Ryze Beyond.`,
		thumbnail: '/icons-animations/thumb-icons-animations.jpg',
		cardThumb: '/icons-animations/thumb-icons-animations.webp',
		gallery: [],
		tags: [],
		featured: false,
		orientation: 'landscape',
	},
	// V23, S268: card "Logo options" (1st of Earlier work, Branding filter); no company and no year
	// (logos made for several companies, David): the page hides those 2 lines. Its page shows the
	// gallery of components/LogoOptions.astro. Card image: montagne-fleche-mockup.png, 4:3 from the centre.
	{
		slug: 'logo-options',
		title: `Logo options`,
		client: '',
		year: '',
		category: 'Branding',
		categories: ['Branding'],
		shortDesc: `Logo options I designed for different companies.`,
		thumbnail: '/logo-options/thumb-logo-options.jpg',
		cardThumb: '/logo-options/thumb-logo-options.webp',
		gallery: [],
		tags: [],
		featured: false,
		orientation: 'landscape',
	},
	// V25, S280 to S283: new project "Floating Islands" (mobile game, personal project). 1st card of Selected work
	// (WORK_RECENT, caseLines.ts) and of the UI/UX filter; the new "Game UI" filter shows it alone (last pill: this
	// project is the last of the list, and the pills follow the first time each category appears). Texts of S281,
	// word for word (validated by David, 06/12). Top of the page: the video in a phone (components/FloatingIslandsVideo.astro);
	// after the gallery: the 2 large images and the credits (components/FloatingIslandsExtras.astro, texts in data/floatingIslands.ts).
	{
		slug: 'floating-islands',
		title: `Floating Islands`,
		client: `Personal project`,
		year: '2026',
		category: 'Game UI',
		categories: ['Game UI', 'UI/UX'],
		shortDesc: `A sky village to build. I led its UI, UX and AI build.`, // V34, point 2.1 (was V29 ajout 4, S345: "A spin-and-build game. …")
		eyebrow: 'Casual · Spin-and-build', // V34, point 1.3.1
		// V29, S338 b: "to show my game UI work." -> "to show my game UI/UX work."
		pageIntro: `Floating Islands is a casual spin-and-build game I invented to show my game UI/UX work. Players spin a lucky wheel to win coins, build their village on a floating island, raid friends and climb the sky map. I designed 14 mobile screens, 51 game assets and the design system foundation behind them, then animated a 30-second gameplay video with sound.`,
		tools: 'Claude Opus 5.5, Figma, HTML, GSAP', // V35, point 2
		scope: [
			// V26 ajout 9, S327: new order, the points of the same height side by side on desktop (2 lines, then 3)
			`14 mobile screens at 1170 × 2532 (iPhone, @3x)`,
			`30-second gameplay video with sound`, // V25 ajout 7, S308 (no more "looping": the video plays once, S295)
			`51 game assets: icons, islands, characters, collectible cards`,
			`Design System Foundation: buttons, type, colors, components`,
			// V25 ajout 7, S307: "Pixel-perfect review of every screen" removed (4 points, one row on desktop)
		],
		// V26 ajout 9, S326: new text of the 7 blocks (validated by David, 07/12 09:55); headings unchanged
		sections: [
			{
				heading: 'Context',
				body: `Games have always been my passion, and I've designed for them before: promotional games for brand campaigns at Arc Interactive and Qdigital, then casino and sports betting platforms at GamingTech. It's the field where I've grown the most. Floating Islands is a self-initiated project with a brief I wrote myself: a casual spin-and-build game, readable on a phone, with a complete loop from spin to reward to building, and the genre's conventions: large touch-friendly buttons, rich materials, rewarding feedback.`,
			},
			{
				heading: 'Role',
				// V34, point 6.1: "design system" added to the first sentence, one sentence added at the end
				body: `Game concept, UX, UI design, design system and art direction. I defined the core loop, the screen flow and the design rules, and reviewed every element. Claude executed my instructions; I made the fine adjustments myself in Figma, where a hand edit is faster than a prompt. The design system on this page is an extract: in Figma, it holds the components the screens are built from, organized and reused across all of them.`,
			},
			{
				heading: 'Approach',
				// V29, S338 c: new first sentence of the 1st paragraph (the 2nd paragraph does not change)
				body: `As on any real product, I started with a competitive analysis of the leading casual mobile games: what works, what frustrates players and what I could do better. Then I set my own design rules: one button recipe (frame, highlights, glossy face, Titan One label), white text for legibility, squircle corners, and one shadow method for all 3D objects.

I built the 14 screens in Figma on one shared component library, so a fix in one place updates every screen.`,
			},
			{
				heading: 'Key challenge',
				body: `Art consistency across AI-generated assets: the same camera angle, lighting and finish on every object, with clean edges at 4× zoom. When an image missed, I tried a few targeted fixes. If they failed, I started over in a new direction, since each AI fix tends to break something else. A single off image in an otherwise finished series was the exception: I fixed it until it matched. I checked every screen pixel by pixel: equal margins, no collisions, optical centering.`,
			},
			{
				heading: 'What I shipped',
				body: `14 screens covering the full loop: splash, village, lucky wheel, big win, attack, raid result, building upgrade, chest, card album, shop, limited offer, sky race, team and village map.

51 assets exported in high resolution, a Design System Foundation page, and a 30-second gameplay video built in HTML and GSAP: the wheel spins, coins rain on the big win, the map scrolls to new islands, with sound effects and music.`,
			},
			{
				heading: 'How I used AI',
				body: `I can illustrate this kind of art by hand, but AI image generation renders fine detail (textures, materials, reflections) much faster, so I kept my time for the design decisions. I generated the illustrations inside Figma, then cleaned up, color-corrected and assembled every image. Claude helped me build the layouts and the video, following my rules. Every decision and final approval was mine.`,
			},
			// V34, point 6.2: the block "What I took from it" is removed (David does not want it any more). Its text was:
			// `Setting the rules up front made everything faster: I validated each new screen and asset against them instead of judging case by case.`
		],
		// S283 c 1: phone screens without the word "mobile" in their names -> the Mobile zone
		imageDeviceOverrides: { 'floating-islands-screen-': 'mobile' },
		// S282 a + f: card image (1600 x 1200 file of David, 4:3, reduced to 1200 x 900 like the other cards, no crop);
		// the JPEG is the share image (og:image), as S250.
		thumbnail: '/floating-islands/floating-islands-card.jpg',
		cardThumb: '/floating-islands/floating-islands-card.webp',
		// V26 ajout 4, S319: new card image (the 2 kids in the balloon, floating islands behind), same files, same size.
		thumbAlt: 'Two kids waving from a hot-air balloon above floating islands',
		// S283 c: the 14 screens, 00 -> 13 (files in several widths: upscaled.ts; sizes: imageSizes.ts)
		gallery: [
			'/floating-islands/floating-islands-screen-00-splash.webp',
			'/floating-islands/floating-islands-screen-01-village.webp',
			'/floating-islands/floating-islands-screen-02-lucky-wheel.webp',
			'/floating-islands/floating-islands-screen-03-big-win.webp',
			'/floating-islands/floating-islands-screen-04-attack-pick-island.webp',
			'/floating-islands/floating-islands-screen-05-raid-result.webp',
			'/floating-islands/floating-islands-screen-06-building-upgrade.webp',
			'/floating-islands/floating-islands-screen-07-chest-opened.webp',
			'/floating-islands/floating-islands-screen-08-card-album.webp',
			'/floating-islands/floating-islands-screen-09-shop.webp',
			'/floating-islands/floating-islands-screen-10-limited-offer.webp',
			'/floating-islands/floating-islands-screen-11-sky-race.webp',
			'/floating-islands/floating-islands-screen-12-team.webp',
			'/floating-islands/floating-islands-screen-13-village-map.webp',
		],
		tags: ['Game UI', 'Mobile', 'Design System', 'AI'],
		featured: true,
		orientation: 'portrait',
	},
	// V28, S331: new game "Pirate Stash Isles", card in the Game UI section only (GAMES, caseLines.ts), right of
	// Floating Islands; categories "Game UI" only (in no filter, not in Selected work). Its page (/games/pirate-stash-isles)
	// shows only the back button, the title and "Coming soon" (no gallery, no pageIntro, no scope yet).
	// V29, S333 to S336: its page is now a full game page like Floating Islands (no more "Coming soon").
	// Card image: David's 1600 x 1200 file (4:3); the JPEG is the share image, the WebP is reduced to 1200 x 900, no crop.
	{
		slug: 'pirate-stash-isles',
		title: `Pirate Stash Isles`,
		client: `Personal project`,
		year: '2026',
		category: 'Game UI',
		categories: ['Game UI'],
		shortDesc: `A pirate loot trader. I led its UI, UX and AI build.`, // V34, point 2.2 (was V28 ajout 1, S332: "A pirate merge game. …")
		eyebrow: 'Casual · Merge', // V34, point 1.3.2
		thumbnail: '/pirate-stash-isles/pirate-stash-isles-card.jpg',
		cardThumb: '/pirate-stash-isles/pirate-stash-isles-card.webp',
		thumbAlt: 'A smiling pirate captain holding up a gold coin above an open treasure chest',
		// V29, S333: the full game page, built like Floating Islands (texts of the consigne v29.md, word for word)
		pageIntro: `Pirate Stash Isles is a pirate merge game I invented to show my game UI/UX work, in a new genre and a new art style after Floating Islands. Players merge loot on the board, fill customer orders, haggle over prices in a dagger-throwing mini-game, win back their gold from a pirate raid and unlock new islands. I defined 40 mobile screens, 57 game assets and the design system foundation behind them, and directed a gameplay video with sound.`,
		tools: 'Claude Opus 5.5, Figma', // V35, point 2
		scope: [
			`40 mobile screens at 1170 × 2532 (iPhone, @3x)`, // V29 ajout 1, S340 b (was 41)
			`Gameplay video with sound and music`,
			`57 game assets: characters, islands, loot, avatar frames`,
			`Design System Foundation: buttons, type, colors, components`,
		],
		sections: [
			{
				heading: 'Context',
				body: `After Floating Islands, I wanted a second game in a different genre, with its own art direction and its own UX problems. I chose a merge game and wrote the brief myself: a pirate world, a merge board fed by customer orders, an economy that mixes risk and reward, and events that give players a reason to come back.`,
			},
			{
				heading: 'Role',
				// V34, point 6.1: "design system" added to the first sentence, one sentence added at the end
				body: `Game concept, UX, UI design, design system and art direction. I defined the mechanics, the screen flows and the design rules, and reviewed every screen. Claude laid out the screens in Figma following my instructions; I made the fine adjustments myself, including new character poses edited with Figma's AI. The design system on this page is an extract: in Figma, it holds the components the screens are built from, organized and reused across all of them.`,
			},
			{
				heading: 'Approach',
				body: `As on any real product, I started with a competitive analysis of the leading merge games: what works, what frustrates players and what I could do better. Then I set my own rules. Each action has one color: yellow for the main action, green to confirm, turquoise for info, blue for social, red to discard. Labels are white Fredoka, centered on the letters themselves. Popups in the same flow keep the same size and position, so nothing jumps from one screen to the next.

Dialogue bubbles got their own colors so they never blend into the brown interface: turquoise for the captain, rough black with a gold edge for the villain.`,
			},
			{
				heading: 'Key challenge',
				body: `Making the haggle mini-game readable in a second. An early target had too many small zones, so I cut it to 8 sectors and 2 rings in three colors: red loses, ivory wins, gold gives a bonus. The aim moves at random and three throws settle the deal: two hits double the price, three hits triple it, two misses take 20% off.`,
			},
			{
				heading: 'What I shipped',
				body: `40 screens covering the main loop and its side flows: splash, merge board, item chain, world map, building upgrades, collection, shop, daily tasks, treasure hunt, card album and trading, player card, inventory, order reward, pirate raid, tutorial, level up, haggling, out of energy, promo pack, island unlock, settings and help.

57 game assets exported in high resolution, a Design System Foundation page for desktop and mobile, and a gameplay video I directed, with sound effects and music.`, // V29 ajout 9, correction : the video was not built in HTML and GSAP
			},
			{
				heading: 'How I used AI',
				body: `I generated the illustrations in Figma and set one finishing recipe for all of them: the same clarity correction, upscaling for any image that looked soft at full size, and a separate shadow under each 3D object. When a validated character needed a new pose, I edited the existing image with a prompt instead of generating a new one, to keep the same face and outfit. Claude laid out the screens and built the video following my rules. I made every decision and gave the final approval.`,
			},
			// V34, point 6.2: the block "What I took from it" is removed (David does not want it any more). Its text was:
			// `Clicking through each flow as a player showed me what was missing. A button with nowhere to go meant a screen to design, and settings, help and contact grew from one popup into six screens.`
		],
		// V29, S335: the phone screens -> the Mobile zone, in the order of the consigne (08a before 08).
		// V29 ajout 1, S340: 40 screens, 22f-contact-topics removed (its files are in hors-ligne\old-v29\).
		// S340 a, c, d: "41" -> "40" in pageIntro and What I shipped, "seven" -> "six" in What I took from it.
		imageDeviceOverrides: { 'pirate-stash-isles-screen-': 'mobile' },
		gallery: [
			'/pirate-stash-isles/pirate-stash-isles-screen-00-splash.webp',
			'/pirate-stash-isles/pirate-stash-isles-screen-01-merge-board.webp',
			'/pirate-stash-isles/pirate-stash-isles-screen-02-item-chain.webp',
			'/pirate-stash-isles/pirate-stash-isles-screen-03-world-map.webp',
			'/pirate-stash-isles/pirate-stash-isles-screen-03b-world-map-fire-peak.webp',
			'/pirate-stash-isles/pirate-stash-isles-screen-04-building-upgrade.webp',
			'/pirate-stash-isles/pirate-stash-isles-screen-04b-building-upgrade-fire-hut.webp',
			'/pirate-stash-isles/pirate-stash-isles-screen-05-collection.webp',
			'/pirate-stash-isles/pirate-stash-isles-screen-06-shop.webp',
			'/pirate-stash-isles/pirate-stash-isles-screen-07-daily-tasks.webp',
			'/pirate-stash-isles/pirate-stash-isles-screen-08a-treasure-hunt-start.webp',
			'/pirate-stash-isles/pirate-stash-isles-screen-08-treasure-hunt.webp',
			'/pirate-stash-isles/pirate-stash-isles-screen-09-card-album.webp',
			'/pirate-stash-isles/pirate-stash-isles-screen-10-card-trade.webp',
			'/pirate-stash-isles/pirate-stash-isles-screen-11-player-card.webp',
			'/pirate-stash-isles/pirate-stash-isles-screen-11b-player-card-edit-name.webp',
			'/pirate-stash-isles/pirate-stash-isles-screen-12-inventory.webp',
			'/pirate-stash-isles/pirate-stash-isles-screen-13-order-complete.webp',
			'/pirate-stash-isles/pirate-stash-isles-screen-14-pirate-raid.webp',
			'/pirate-stash-isles/pirate-stash-isles-screen-15-tutorial.webp',
			'/pirate-stash-isles/pirate-stash-isles-screen-16-level-up.webp',
			'/pirate-stash-isles/pirate-stash-isles-screen-17-generator-selected.webp',
			'/pirate-stash-isles/pirate-stash-isles-screen-17b-haggle-sell-or-haggle.webp',
			'/pirate-stash-isles/pirate-stash-isles-screen-17c-haggle-dagger-throw.webp',
			'/pirate-stash-isles/pirate-stash-isles-screen-17d-haggle-success.webp',
			'/pirate-stash-isles/pirate-stash-isles-screen-17e-haggle-fail.webp',
			'/pirate-stash-isles/pirate-stash-isles-screen-18-out-of-energy.webp',
			'/pirate-stash-isles/pirate-stash-isles-screen-19-promo-pack.webp',
			'/pirate-stash-isles/pirate-stash-isles-screen-20-treasure-found.webp',
			'/pirate-stash-isles/pirate-stash-isles-screen-21-island-unlocked.webp',
			'/pirate-stash-isles/pirate-stash-isles-screen-21b-island-open.webp',
			'/pirate-stash-isles/pirate-stash-isles-screen-22-settings.webp',
			'/pirate-stash-isles/pirate-stash-isles-screen-22b-language.webp',
			'/pirate-stash-isles/pirate-stash-isles-screen-22c-help.webp',
			'/pirate-stash-isles/pirate-stash-isles-screen-22d-faq.webp',
			'/pirate-stash-isles/pirate-stash-isles-screen-22e-contact-us.webp',
			'/pirate-stash-isles/pirate-stash-isles-screen-22g-message-sent.webp',
			'/pirate-stash-isles/pirate-stash-isles-screen-23-album-life-at-sea.webp',
			'/pirate-stash-isles/pirate-stash-isles-screen-24-player-card-frames.webp',
			'/pirate-stash-isles/pirate-stash-isles-screen-25-collection-ropes.webp',
		],
		tags: ['Game UI', 'Mobile', 'Design System', 'AI'], // V29, S333 (as Floating Islands)
		featured: false,
		orientation: 'landscape',
	},
	// V34, points 4 and 5: new game "O-Box 404", 3rd card of the Game UI section (GAMES, caseLines.ts) and its page
	// /games/o-box-404, on the model of Pirate Stash Isles. Texts of v34.md, word for word. V34 ajout 4, point 1: the
	// card image, exactly as Pirate Stash Isles (source consignes-CL1\o-box-404-vignette-descendue-1600.png, validated
	// by David on 16/12, not retouched): the JPEG 1 600 x 1 200 (quality 92) is the share image (og:image, JSON-LD), the
	// WebP 1 200 x 900 (quality 85) the card. V34 ajout 5: the page has its real content: the numbers (80 screens;
	// 53 = 14 robots + 39 Garage parts), the 80 screens (gallery, imageDeviceOverrides); its video, decor, 2 large
	// images and credits are in data/oBox404.ts.
	{
		slug: 'o-box-404',
		title: `O-Box 404`,
		client: `Personal project`,
		year: '2026',
		category: 'Game UI',
		categories: ['Game UI'],
		shortDesc: `A robot drone courier. I led its UI, UX and AI build.`,
		eyebrow: 'Mobile game · Runner', // V34, point 1.3.3; V35, point 3.1
		thumbnail: '/o-box-404/o-box-404-card.jpg', // V34 ajout 4, 1.3.2 (was '/og-image.png', and noCardImage: true)
		cardThumb: '/o-box-404/o-box-404-card.webp', // V34 ajout 4, 1.3.3
		pageIntro: `O-Box 404 is a delivery runner I invented to show my game UI/UX work. A small orange robot turns into a drone, catches parcels in its net, picks a ring to multiply them and drops the stack on the right rooftop. With the coins, you upgrade the robot and build your own neighborhood. I defined 80 mobile screens, 53 robots and parts, the design system foundation behind them, and a gameplay video.`,
		tools: 'Claude Opus 5.5 and 5.6, Figma, Figma Weave, three.js', // V35, point 2
		scope: [
			`80 mobile screens at 1170 × 2532 (iPhone, @3x)`,
			`Gameplay video`,
			`53 robots and drone parts in 3D, in three rarity tiers`,
			`Design System Foundation: buttons, type, colors, components`,
		],
		sections: [
			{
				heading: 'Context',
				body: `After a spin-and-build game and a merge game, I wanted a third genre with a faster pace. I chose a runner and wrote the brief myself: a core you understand in one second, upgrades between runs, and a delivery company that grows around the player.`,
			},
			{
				heading: 'Role',
				body: `Game concept, UX, UI design, design system and art direction. I defined the mechanics, the screen flows, the robot and the design rules, and reviewed every screen. Claude built the city, the robot and its drone in 3D and laid out the screens in Figma following my instructions; I made the fine adjustments myself. The design system on this page is an extract: in Figma, it holds the components the screens are built from, organized and reused across all of them.`,
			},
			{
				heading: 'Approach',
				body: `As on any real product, I started with a competitive analysis of the leading mobile runners: what works, what frustrates players and what I could do better. Then I set my own rules. The road stays clear, so you spot parcels and obstacles in a second, and the detail goes on the rooftops, which you see the most from above. The orange robot is the only bright object on screen. Yellow buttons start a run, green buttons confirm or buy. Popups in the same flow keep the same size and position.`,
			},
			{
				heading: 'Key challenge',
				body: `Keeping the menus readable on a blue background. Blue panels disappeared on the blue screen, so I moved every window to a white panel and kept a pale blue area inside for the content. In the Garage, each rarity got its own color, azure for Rare, gold for Legendary and red for Mythic, and the selected card gets a thin navy border.`,
			},
			{
				heading: 'What I shipped',
				body: `80 screens covering the main loop and its side flows: loading, home, run, ring choice, level complete and failed, parcel opening, urgent delivery, garage with robots and parts, upgrades, neighborhood building, parcel collection, shop, starter pack, daily rewards, missions, settings and privacy.

53 robots and drone parts rendered in 3D, a Design System Foundation page and a gameplay video.`,
			},
			{
				heading: 'How I used AI',
				body: `Claude built the city, the robot and the drone in three.js and rendered each image from code. The one exception is the loading screen image, which I generated in Figma Weave. I set the rules for every render: squircle shapes, even in 3D, one soft shadow under each object and the same clarity correction on every image. Claude laid out the screens in Figma and built the video following my rules. I made every decision and gave the final approval.`,
			},
		],
		// V34 ajout 8, point 4: the 80 phone screens -> the Mobile zone, 20 full rows of 4 on desktop, in the order validated by David (the file numbers do not follow each other: on purpose)
		imageDeviceOverrides: { 'o-box-404-screen-': 'mobile' },
		gallery: [
			'/o-box-404/o-box-404-screen-00-splash.webp',
			'/o-box-404/o-box-404-screen-01-privacy.webp',
			'/o-box-404/o-box-404-screen-02-home.webp',
			'/o-box-404/o-box-404-screen-03-daily-rewards.webp',
			'/o-box-404/o-box-404-screen-04-missions.webp',
			'/o-box-404/o-box-404-screen-05-urgent-delivery.webp',
			'/o-box-404/o-box-404-screen-06-swipe-to-steer.webp',
			'/o-box-404/o-box-404-screen-07-hold-to-fly-up.webp',
			'/o-box-404/o-box-404-screen-08-ring-choice.webp',
			'/o-box-404/o-box-404-screen-09-magnet-active.webp',
			'/o-box-404/o-box-404-screen-10-star-ring.webp',
			'/o-box-404/o-box-404-screen-11-power-up-choice.webp',
			'/o-box-404/o-box-404-screen-14-robot-run-coins.webp',
			'/o-box-404/o-box-404-screen-15-robot-run-pearl.webp',
			'/o-box-404/o-box-404-screen-17-robot-run-onyx.webp',
			'/o-box-404/o-box-404-screen-16-ramp-jump.webp',
			'/o-box-404/o-box-404-screen-18-fly-gate.webp',
			'/o-box-404/o-box-404-screen-13-rooftop-drop.webp',
			'/o-box-404/o-box-404-screen-19-special-finish.webp',
			'/o-box-404/o-box-404-screen-20-level-complete.webp',
			'/o-box-404/o-box-404-screen-55-city-mines.webp',
			'/o-box-404/o-box-404-screen-56-parcel-thief.webp',
			'/o-box-404/o-box-404-screen-57-city-bombs.webp',
			'/o-box-404/o-box-404-screen-58-open-parcel.webp',
			'/o-box-404/o-box-404-screen-47-desert-drone.webp',
			'/o-box-404/o-box-404-screen-48-desert-robot.webp',
			'/o-box-404/o-box-404-screen-49-mountain-drone.webp',
			'/o-box-404/o-box-404-screen-50-mountain-robot.webp',
			'/o-box-404/o-box-404-screen-51-ice-drone.webp',
			'/o-box-404/o-box-404-screen-52-ice-robot.webp',
			'/o-box-404/o-box-404-screen-53-volcano-drone.webp',
			'/o-box-404/o-box-404-screen-54-volcano-robot.webp',
			'/o-box-404/o-box-404-screen-21-level-failed.webp',
			'/o-box-404/o-box-404-screen-22-bonus-video-offer.webp',
			'/o-box-404/o-box-404-screen-23-parcel-closed.webp',
			'/o-box-404/o-box-404-screen-24-parcel-opening.webp',
			'/o-box-404/o-box-404-screen-25-parcel-rewards.webp',
			'/o-box-404/o-box-404-screen-26-new-parcel.webp',
			'/o-box-404/o-box-404-screen-27-parcel-collection.webp',
			'/o-box-404/o-box-404-screen-28-upgrades.webp',
			'/o-box-404/o-box-404-screen-29-magnet-details.webp',
			'/o-box-404/o-box-404-screen-30-upgrade-done.webp',
			'/o-box-404/o-box-404-screen-31-my-town.webp',
			'/o-box-404/o-box-404-screen-32-new-building.webp',
			'/o-box-404/o-box-404-screen-34-garage-robots-rare.webp',
			'/o-box-404/o-box-404-screen-35-garage-robots-legendary.webp',
			'/o-box-404/o-box-404-screen-59-garage-onyx.webp',
			'/o-box-404/o-box-404-screen-36-garage-robots-mythic.webp',
			'/o-box-404/o-box-404-screen-60-garage-blizzard.webp',
			'/o-box-404/o-box-404-screen-40-new-skin.webp',
			'/o-box-404/o-box-404-screen-37-garage-robot-parts.webp',
			'/o-box-404/o-box-404-screen-38-garage-drone-parts.webp',
			'/o-box-404/o-box-404-screen-61-garage-inferno-robot.webp',
			'/o-box-404/o-box-404-screen-62-garage-inferno-drone.webp',
			'/o-box-404/o-box-404-screen-63-garage-pearl-robot.webp',
			'/o-box-404/o-box-404-screen-64-garage-pearl-drone.webp',
			'/o-box-404/o-box-404-screen-68-robot-ears.webp',
			'/o-box-404/o-box-404-screen-74-drone-ears.webp',
			'/o-box-404/o-box-404-screen-69-robot-eyes.webp',
			'/o-box-404/o-box-404-screen-75-drone-eyes.webp',
			'/o-box-404/o-box-404-screen-70-robot-chest.webp',
			'/o-box-404/o-box-404-screen-76-drone-chest.webp',
			'/o-box-404/o-box-404-screen-71-robot-arms.webp',
			'/o-box-404/o-box-404-screen-77-drone-arms.webp',
			'/o-box-404/o-box-404-screen-72-robot-wheel.webp',
			'/o-box-404/o-box-404-screen-78-drone-wheel.webp',
			'/o-box-404/o-box-404-screen-73-robot-paint.webp',
			'/o-box-404/o-box-404-screen-79-drone-paint.webp',
			'/o-box-404/o-box-404-screen-41-shop.webp',
			'/o-box-404/o-box-404-screen-43-one-time-offer.webp',
			'/o-box-404/o-box-404-screen-42-starter-pack.webp',
			'/o-box-404/o-box-404-screen-44-purchase-complete.webp',
			'/o-box-404/o-box-404-screen-65-mega-box-offer.webp',
			'/o-box-404/o-box-404-screen-65b-mega-box-odds.webp',
			'/o-box-404/o-box-404-screen-66-mega-box-growing.webp',
			'/o-box-404/o-box-404-screen-67-mega-box-open.webp',
			'/o-box-404/o-box-404-screen-12-pause.webp',
			'/o-box-404/o-box-404-screen-33-rate-the-game.webp',
			'/o-box-404/o-box-404-screen-45-settings.webp',
			'/o-box-404/o-box-404-screen-46-no-connection.webp',
		],
		tags: ['Game UI', 'Mobile', 'Design System', 'AI'],
		featured: false,
		orientation: 'landscape',
		thumbAlt: 'A small orange one-wheel robot racing along a seaside road to catch a gold coin, with a purple drone carrying parcels behind it', // V34 ajout 4, 1.3.4
	},
];
