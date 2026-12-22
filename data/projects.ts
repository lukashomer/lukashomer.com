/**
 * Single source of truth for all portfolio content.
 * Edit copy, positions, and images here — components never hardcode content.
 *
 * position: art-directed constants, % of the canvas (item is center-anchored).
 * rotation: fixed degrees, keep within ±3.
 * images:   drop real assets into /public/projects/<slug>/ using the paths
 *           referenced below — placeholder blocks render until they exist.
 */

export type SectionId = "work" | "ideas" | "about";

export type ThumbSize = "sm" | "md" | "lg";
export type ThumbAspect = "landscape" | "portrait" | "square";

export interface ProjectImage {
    src: string;
    alt: string;
}

export interface Project {
    id: string;
    slug: string;
    section: Extract<SectionId, "work" | "ideas">;
    index: string;
    title: string;
    /** Uppercase micro-label shown under the thumbnail on the canvas. */
    label: string;
    /** 2–3 sentences shown in the detail overlay. */
    description: string;
    role: string;
    stack: string[];
    images: ProjectImage[];
    /** Real 'Date Modified' shown in the Finder list. */
    modified: string;
    /** True once real case-study images exist — shows the grid instead of the TBD panel. */
    contentReady?: boolean;
    link?: { href: string; label: string };
    position: { x: number; y: number };
    rotation: number;
    size: ThumbSize;
    aspect: ThumbAspect;
}

export const projects: Project[] = [
    // ——— WORK ———————————————————————————————————————————————
    {
        id: "paceful",
        slug: "paceful",
        modified: "Dec 5, 2026",
        section: "work",
        index: "00",
        title: "Paceful",
        label: "Paceful — AI Endurance Training & Coaching",
        description:
            "A native iPhone and Apple Watch training app I designed and built for endurance and hybrid athletes: plan workouts, track activity and training volume, generate structured sessions with an AI coach, and review completed sessions against the plan. I also built a shared white-label training prototype with separate Paceful Train and VTA Train identities for Varga Triathlon Academy, supporting academy programs and personal coaching. Screens show development builds with demonstration data.",
        role: "Brand · Product design · iOS & watchOS development · AI engineering",
        stack: ["Swift", "SwiftUI", "HealthKit", "watchOS", "Supabase", "OpenAI"],
        images: [
            { src: "/projects/paceful/01.jpg", alt: "Paceful — welcome screen, training dashboard and weekly plan" },
            { src: "/projects/paceful/02.jpg", alt: "Paceful — AI coach, workout suggestions and HYROX circuit builder" },
            { src: "/projects/paceful/03.jpg", alt: "VTA Train and Paceful Train — branded prototype onboarding and training calendars" },
        ],
        contentReady: true,
        position: { x: 50, y: 15 },
        rotation: 0,
        size: "md",
        aspect: "landscape",
    },
    {
        id: "realreal",
        slug: "realreal",
        modified: "Dec 4, 2026",
        section: "work",
        index: "01",
        title: "RealReal",
        label: "RealReal — AI & Fake Check for Chats and Photos",
        description:
            "A checker that tells you who is really behind a profile on Instagram, OnlyFans or a dating app: the creator herself, a paid chatter, an AI chatbot or a generated model. Paste a chat or drop a photo and it reads the tells — reply speed, sales pushes, memory and repeats, skin, hands and light — then returns a verdict with the reasons and one message to test it. Check packs are sold through Stripe.",
        role: "Brand · Product design · Full-stack development",
        stack: ["Next.js", "React", "TypeScript", "Stripe"],
        images: [
            { src: "/projects/realreal/01.jpg", alt: "RealReal — homepage with the chat and photo check box" },
            { src: "/projects/realreal/02.jpg", alt: "RealReal — thermal cards for paid chatter, AI chatbot, AI model and her" },
            { src: "/projects/realreal/03.jpg", alt: "RealReal — homepage and thermal cards on mobile" },
        ],
        contentReady: true,
        link: { href: "https://www.realreal.app", label: "realreal.app" },
        position: { x: 50, y: 30 },
        rotation: 0,
        size: "md",
        aspect: "landscape",
    },
    {
        id: "skillui",
        slug: "skillui",
        modified: "Nov 30, 2026",
        section: "work",
        index: "02",
        title: "SkillUI",
        label: "SkillUI — Components, Guides & Claude Skills",
        description:
            "My own library of animated React components, guides and Claude skills — card carousel, hold to confirm, slide to pay, a one-time code input, rolling numbers, toast stack and more, each with a live preview. Step-by-step guides and downloadable skills for Claude sit alongside, and every component installs from a shadcn registry.",
        role: "Design · Front-end · Product",
        stack: ["Next.js", "React", "Motion", "TypeScript", "shadcn"],
        images: [
            { src: "/projects/skillui/01.jpg", alt: "SkillUI — homepage with card stack of components, guides and skills" },
            { src: "/projects/skillui/02.jpg", alt: "SkillUI — card carousel component page with live preview" },
            { src: "/projects/skillui/03.jpg", alt: "SkillUI — homepage and component page on mobile" },
        ],
        contentReady: true,
        link: { href: "https://skillui.tech", label: "skillui.tech" },
        position: { x: 30, y: 30 },
        rotation: 0,
        size: "md",
        aspect: "landscape",
    },
    {
        id: "glass-home",
        slug: "glass-home",
        modified: "Nov 29, 2026",
        section: "work",
        index: "03",
        title: "Custom UI for Google TV",
        label: "Custom UI for Google TV — TV Launcher",
        description:
            "A custom home screen for my TCL Google TV: clock, live weather and only the apps I use, on glass panels over a moving 4K scene that follows the real time of day and the weather outside — 15 generated loops from sunrise to blue hour, rain, snow and fog. Designed and built as a native launcher.",
        role: "Product design · Android development · AI video",
        stack: ["Kotlin", "Jetpack Compose", "Media3", "Open-Meteo", "fal.ai"],
        images: [
            { src: "/projects/glass-home/01-v2.jpg", alt: "Custom UI for Google TV — TV home screen with clock, live weather and apps" },
            { src: "/projects/glass-home/03.jpg", alt: "Custom UI for Google TV — background scenes by time of day and weather" },
        ],
        contentReady: true,
        position: { x: 50, y: 45 },
        rotation: 0,
        size: "md",
        aspect: "landscape",
    },
    {
        id: "airerg",
        slug: "airerg",
        modified: "Nov 29, 2026",
        section: "work",
        index: "04",
        title: "AirErg",
        label: "AirErg — Bike Erg for Mac",
        description:
            "A macOS app that makes a smart trainer feel like an air-fan bike erg: set a damper from 1 to 10, ride, and read pace, watts, calories and splits live. I designed the ride, workouts and stats screens and built the app in Swift — Bluetooth FTMS trainer control, pace and calorie engine, workouts with splits.",
        role: "Product design · macOS development",
        stack: ["Swift", "SwiftUI", "CoreBluetooth", "Figma"],
        images: [
            { src: "/projects/airerg/01-v2.jpg", alt: "AirErg — Mac ride screen with pace, damper and splits" },
            { src: "/projects/airerg/02-v2.jpg", alt: "AirErg — ride, workouts and stats screens" },
        ],
        contentReady: true,
        position: { x: 70, y: 30 },
        rotation: 0,
        size: "md",
        aspect: "landscape",
    },
    {
        id: "pathkeeper",
        slug: "pathkeeper",
        modified: "Nov 20, 2026",
        section: "work",
        index: "05",
        title: "Pathkeeper",
        label: "Pathkeeper — Run Tracker for WoW",
        description:
            "A run tracker and social feed for World of Warcraft: an in-game addon measures how far your character really runs — distance, pace and steps on a live panel, with every route drawn on the zone map. A desktop uploader sends runs to the web, with Battle.net sign-in, Strava sync, a leaderboard and a run feed.",
        role: "Product design · Full-stack development",
        stack: ["Lua", "Go", "Next.js", "Postgres", "Strava API"],
        images: [
            { src: "/projects/pathkeeper/01.jpg", alt: "Pathkeeper — landing page with the in-game panel" },
            { src: "/projects/pathkeeper/02.jpg", alt: "Pathkeeper — in-game panel in Horde and Alliance themes" },
            { src: "/projects/pathkeeper/03.jpg", alt: "Pathkeeper — run page with route on the zone map and splits" },
            { src: "/projects/pathkeeper/04.jpg", alt: "Pathkeeper — mobile landing and how it works" },
        ],
        contentReady: true,
        link: { href: "https://pathkeeper.run", label: "pathkeeper.run" },
        position: { x: 70, y: 30 },
        rotation: 0,
        size: "md",
        aspect: "landscape",
    },
    {
        id: "clobee",
        slug: "clobee",
        modified: "Nov 9, 2026",
        section: "work",
        index: "06",
        title: "Clobee",
        label: "Clobee — Link-in-bio for Creators",
        description:
            "A link-in-bio and shoppable storefront for Instagram creators in Slovakia and Czechia — products, collections, discount codes and links on one profile, bought through the creator’s own affiliate links. I shaped the name and brand, designed the product and marketing site, and built it on Next.js, Supabase and Stripe Billing.",
        role: "Brand · Product design · Full-stack development",
        stack: ["Next.js", "Supabase", "Stripe", "Figma"],
        images: [
            { src: "/projects/clobee/01.jpg", alt: "Clobee — marketing site with creator photo grid" },
            { src: "/projects/clobee/03.jpg", alt: "Clobee — creator profile with collections and discount codes" },
            { src: "/projects/clobee/04.jpg", alt: "Clobee — creator profile on mobile" },
            { src: "/projects/clobee/02-v2.jpg", alt: "Clobee — mobile landing and feature cards" },
        ],
        contentReady: true,
        link: { href: "https://www.clobee.app", label: "clobee.app" },
        position: { x: 30, y: 30 },
        rotation: 0,
        size: "md",
        aspect: "landscape",
    },
    {
        id: "cruizeer",
        slug: "cruizeer",
        modified: "Sep 23, 2026",
        section: "work",
        index: "07",
        title: "Cruizer",
        label: "Cruizer — Resell Store",
        description:
            "A resell store for sneakers, streetwear and luxury fragrances on Shopify. I built the custom Liquid theme and the Shopify apps around it — a spin-to-win wheel, the CRUIZER Club loyalty program, and request forms for buy-back, customization and personal shopping.",
        role: "Shopify theme · App development",
        stack: ["Shopify", "Liquid", "React Router", "TypeScript"],
        images: [
            { src: "/projects/cruizeer/01.jpg", alt: "Cruizer — storefront homepage with Black Friday campaign" },
            { src: "/projects/cruizeer/02-v2.jpg", alt: "Cruizer — mobile storefront, product grid and spin-to-win wheel" },
        ],
        contentReady: true,
        link: { href: "https://cruizeer.com", label: "cruizeer.com" },
        position: { x: 50, y: 30 },
        rotation: 0,
        size: "md",
        aspect: "landscape",
    },
    {
        id: "sara-ai",
        slug: "sara-ai",
        modified: "Jun 18, 2025",
        section: "work",
        index: "08",
        title: "Sara AI",
        label: "Sara AI — Broker Assistant",
        description:
            "An AI assistant for real-estate brokers, taken from first landing-page draft to paid product. I designed and built the marketing site and product UI, wired up Stripe billing, and shaped the brand.",
        role: "Brand · Product UI · Landing page · Stripe integration",
        stack: ["Next.js", "React", "Stripe", "Figma"],
        images: [
            { src: "/projects/sara-ai/01.png", alt: "Sara AI — chat greeting card" },
            { src: "/projects/sara-ai/02.png", alt: "Sara AI — dashboard cards and Pro plan billing" },
            { src: "/projects/sara-ai/03.png", alt: "Sara AI — product shown on a laptop" },
            { src: "/projects/sara-ai/04.png", alt: "Sara AI — chat alongside an MLS map and property listings" },
        ],
        contentReady: true,
        link: { href: "https://sarabroker.com", label: "sarabroker.com" },
        position: { x: 30, y: 30 },
        rotation: 0,
        size: "md",
        aspect: "landscape",
    },
    {
        id: "simplicity",
        slug: "simplicity",
        modified: "May 26, 2025",
        section: "work",
        index: "09",
        title: "Simplicity",
        label: "Simplicity — Travel App",
        description:
            "A consumer travel app where I own the product design end to end and ship it myself — trip planning, hotel booking, eSIM, travel insurance, itineraries, and an in-app AI assistant. Designed in Figma and built into production code with AI-assisted development.",
        role: "Senior Product Designer & Design Engineer",
        stack: ["Figma", "React", "TypeScript", "Claude Code"],
        images: [
            { src: "/projects/simplicity/01.png", alt: "Simplicity — travel app home with categories and destinations" },
            { src: "/projects/simplicity/02.png", alt: "Simplicity — onboarding, eSIM, and travel insurance flows" },
            { src: "/projects/simplicity/03.png", alt: "Simplicity — itinerary widgets and booking confirmation" },
            { src: "/projects/simplicity/04.png", alt: "Simplicity — hotel search and property detail" },
        ],
        contentReady: true,
        position: { x: 50, y: 30 },
        rotation: 0,
        size: "md",
        aspect: "landscape",
    },
    {
        id: "youdare",
        slug: "youdare",
        modified: "Aug 14, 2023",
        section: "work",
        index: "10",
        title: "Youdare",
        label: "Youdare — Social Dares Platform",
        description:
            "A social platform where users create and crowdfund dares — complete the dare and you earn the money — producing a feed of bold, one-of-a-kind videos. As co-founder, I designed the app, built the landing pages, and led growth marketing across the CEE region and the US.",
        role: "Co-Founder · CMO",
        stack: ["Figma", "Landing pages", "Growth"],
        images: [
            { src: "/projects/youdare/01.png", alt: "Youdare — dare feed and crowdfunding screens" },
            { src: "/projects/youdare/02.png", alt: "Youdare — creating and funding a dare in the app" },
            { src: "/projects/youdare/03.png", alt: "Youdare — marketing landing page" },
        ],
        // TODO: add a real outcome if available (users, campaign reach in CEE/US) and a live link.
        contentReady: true,
        position: { x: 70, y: 30 },
        rotation: 0,
        size: "md",
        aspect: "landscape",
    },
    {
        id: "realtyscanner",
        slug: "realtyscanner",
        modified: "Feb 9, 2024",
        section: "work",
        index: "11",
        title: "RealtyScanner",
        label: "RealtyScanner — Real-Estate Search",
        description:
            "An AI-powered real-estate platform that surfaces the best listings for each buyer by preference and budget. I co-founded and led it as CEO, owning UI/UX and the full brand — from logo to identity system.",
        role: "Co-Founder · CEO",
        stack: ["Figma", "Brand", "UI/UX"],
        images: [
            { src: "/projects/realtyscanner/01.png", alt: "RealtyScanner — property search interface" },
            { src: "/projects/realtyscanner/02.png", alt: "RealtyScanner — logo and brand identity" },
        ],
        contentReady: true,
        // TODO: confirm beivo.sk is live, then uncomment to link it.
        // link: { href: "https://beivo.sk", label: "beivo.sk" },
        position: { x: 30, y: 60 },
        rotation: 0,
        size: "md",
        aspect: "landscape",
    },
    {
        id: "plugdeck",
        slug: "plugdeck",
        modified: "Apr 30, 2025",
        section: "work",
        index: "12",
        title: "Plugdeck",
        label: "Plugdeck — E-commerce Plugins",
        description:
            "E-commerce plugins for Shoptet and Shopify stores — designed, built, and maintained as products. Small tools with real users, where I do both the product thinking and the engineering.",
        role: "Product · Engineering",
        stack: ["Figma", "TypeScript", "React", "Shopify", "Shoptet"],
        images: [
            { src: "/projects/plugdeck/01.jpg", alt: "Plugdeck — plugin storefront" },
            { src: "/projects/plugdeck/02.jpg", alt: "Plugdeck — plugin settings UI" },
        ],
        link: { href: "https://www.plugdeck.co", label: "plugdeck.co" },
        position: { x: 50, y: 60 },
        rotation: 0,
        size: "md",
        aspect: "landscape",
    },
    {
        id: "thedogwod",
        slug: "thedogwod",
        modified: "Nov 21, 2024",
        section: "work",
        index: "13",
        title: "Thedogwod",
        label: "Thedogwod — Brand & E-commerce",
        description:
            "Brand, website, and online store for Thedogwod, designed and built end to end — from visual identity through the live e-commerce storefront.",
        role: "Design · Development",
        stack: ["Figma", "Web"],
        images: [
            { src: "/projects/thedogwod/01.jpg", alt: "Thedogwod — homepage and storefront design" },
        ],
        // TODO: add specifics (product category, platform, any results) — this one is still thin.
        link: { href: "https://thedogwod.com", label: "thedogwod.com" },
        position: { x: 70, y: 60 },
        rotation: 0,
        size: "md",
        aspect: "landscape",
    },
    {
        id: "cafepoint",
        slug: "cafepoint",
        modified: "Nov 28, 2026",
        section: "work",
        index: "14",
        title: "Cafepoint",
        label: "Cafepoint — Coffee E-commerce",
        description:
            "Ongoing design and e-commerce work for Slovakia’s premier coffee company: the Shoptet storefront and seasonal campaigns, 26 painted origin illustrations for the coffee labels, product-feed audits with Google Merchant and Meta Ads setup — plus an AI sales assistant with embeddings and pgvector retrieval that understands Slovak.",
        role: "Design · E-commerce · AI engineering",
        stack: ["Shoptet", "Figma", "Supabase · pgvector", "OpenAI", "Meta Ads"],
        images: [
            { src: "/projects/cafepoint/03.jpg", alt: "Cafepoint — storefront homepage with Black Friday campaign" },
            { src: "/projects/cafepoint/06.jpg", alt: "Cafepoint — product detail page for a single-origin coffee set" },
            { src: "/projects/cafepoint/07.jpg", alt: "Cafepoint — product detail and category page on mobile" },
            { src: "/projects/cafepoint/05.jpg", alt: "Cafepoint — painted origin illustrations for coffee labels" },
            { src: "/projects/cafepoint/04-v2.jpg", alt: "Cafepoint — mobile storefront and gift guide" },
        ],
        contentReady: true,
        link: { href: "https://www.cafepoint.sk", label: "cafepoint.sk" },
        position: { x: 30, y: 80 },
        rotation: 0,
        size: "md",
        aspect: "landscape",
    },

    {
        id: "cemmac",
        slug: "cemmac",
        section: "work",
        index: "15",
        title: "Cemmac",
        label: "Cemmac — Corporate Website",
        description:
            "UI/UX design for CEMMAC, one of Slovakia’s most modern cement producers — the corporate website from information architecture to the final visual design.",
        role: "UI/UX Design",
        stack: ["Figma", "UI/UX", "Web design"],
        images: [
            { src: "/projects/cemmac/04.jpg", alt: "Cemmac — live website homepage" },
            { src: "/projects/cemmac/05.jpg", alt: "Cemmac — mobile homepage and products" },
            { src: "/projects/cemmac/01.png", alt: "Cemmac — website shown on a laptop" },
        ],
        contentReady: true,
        link: { href: "https://www.cemmac.sk/en/", label: "cemmac.sk" },
        modified: "Mar 12, 2025",
        position: { x: 70, y: 80 },
        rotation: 0,
        size: "md",
        aspect: "landscape",
    },

    // ——— IDEAS ——————————————————————————————————————————————
    {
        id: "office-management",
        slug: "office-management",
        modified: "Jan 15, 2025",
        section: "ideas",
        index: "16",
        title: "Office Management App",
        label: "Office Management App — Tenant Concept",
        description:
            "A concept for a tenant app for a managed office building — parking reservations, meeting-room booking, visitor passes, an amenities directory, and building news, brought together in one calm native home screen.",
        role: "Concept · Product design",
        stack: ["Figma", "Prototyping"],
        images: [
            { src: "/projects/office-management/01.png", alt: "Office app — parking card, building detail, and venue detail screens" },
            { src: "/projects/office-management/02.png", alt: "Office app — visitor invitation, booking form, and opening-hours components" },
            { src: "/projects/office-management/03.png", alt: "Office app — home screen with quick actions, news, and events" },
        ],
        contentReady: true,
        position: { x: 50, y: 45 },
        rotation: 0,
        size: "md",
        aspect: "landscape",
    },
];

// ——— ABOUT ———————————————————————————————————————————————————
export const about = {
    name: "Lukáš Homér",
    headline: "Product Designer & Engineer",
    studio: "moow s.r.o.",
    location: "Bratislava, Slovakia",
    // Positioning statement — refined tone, same meaning.
    statement:
        "I design products, and then I build them. Seventeen years across product design, design systems, and front-end engineering — currently building an AI travel app at Simplicity, an AI assistant for real-estate brokers at Sara, and e-commerce plugins at Plugdeck.",
    facts: [
        { label: "Experience", value: "17+ years" },
        { label: "Based", value: "Bratislava, SK" },
    ],
    offering:
        "End-to-end product delivery by one person: brand identity, UI/UX and scalable design systems in Figma — plus the production code to ship them. E-commerce themes, landing pages and full websites built daily with AI-assisted development.",
    portraitAlt: "Portrait of Lukáš Homér",
};

export const contact = {
    email: "luk.homer@gmail.com",
    linkedin: "https://www.linkedin.com/in/lukashomer/",
};

// ——— DESK (landing, 1:1 from Figma node 12:2) ————————————————
// A macOS desktop: menu bar, desktop icons, greeting, and the character.
// The character render lives at /public/objects/character.png — replace
// that file to update it everywhere (landing + About overlay).

export const desk = {
    greeting: [
        { text: "Hi, " },
        { text: "I’m Lukas.", bold: true },
        { text: "\nI used to be a designer,\nbut now I’m " },
        { text: "a Design Engineer.", bold: true },
    ],
    character: {
        src: "/objects/character.png",
        alt: "Lukáš Homér as a 3D game character",
        // pixelated source (regenerate larger/smaller to tune the effect)
        width: 320,
        height: 569,
        /** Optional drop-in for the parked 3D scene (components/character-3d.tsx). */
        glb: "/objects/character.glb",
    },
};

export type NavAction =
    | { type: "home" }
    | { type: "finder"; section: "work" | "ideas" }
    | { type: "note" }
    | { type: "overlay"; kind: "contacts" | "resume" }
    | { type: "pdf" } // open the CV like macOS Preview
    | { type: "link"; href: string }
    | { type: "none" }; // decorative menu entry

export const menuBar = {
    appName: "lukashomer.com",
    items: [
        { label: "Home", action: { type: "home" } },
        { label: "Linkedin", action: { type: "link", href: "https://www.linkedin.com/in/lukashomer/" } },
        { label: "Mail", action: { type: "link", href: "mailto:luk.homer@gmail.com" } },
    ] as { label: string; action: NavAction }[],
};

export interface DesktopIconDef {
    id: string;
    label: string;
    icon: string;
    action: NavAction;
    /** Figma position mapped to % of the 1512×982 frame (icon column is 8.33% wide). */
    position: { x: number; y: number };
}

export const desktopIcons: DesktopIconDef[] = [
    {
        id: "aboutme",
        label: "aboutme",
        icon: "/desktop/aboutme.png",
        action: { type: "note" },
        position: { x: 2.315, y: 16.084 },
    },
    {
        id: "myworks",
        label: "myworks",
        icon: "/desktop/myworks.png",
        action: { type: "finder", section: "work" },
        position: { x: 53.05, y: 6.11 },
    },
    {
        id: "ideas",
        label: "ideas",
        icon: "/desktop/ideas.png",
        action: { type: "finder", section: "ideas" },
        position: { x: 62.57, y: 10.993 },
    },
    // CV PDF hidden for now — restore this icon (and drop the real /public/lukashomercv.pdf)
    // to bring back the Preview window + right-click download.
    // {
    //     id: "resume",
    //     label: "lukashomercv.pdf",
    //     icon: "/desktop/resume.png",
    //     action: { type: "pdf" },
    //     position: { x: 53.8, y: 40.5 },
    // },
    {
        id: "contacts",
        label: "contacts",
        icon: "/desktop/contacts.png",
        action: { type: "overlay", kind: "contacts" },
        position: { x: 54.236, y: 23.111 },
    },
];

// ——— RESUME ——————————————————————————————————————————————————
export const resume = {
    /** Drop the real PDF into /public/resume.pdf */
    pdf: "/lukashomercv.pdf",
    expertise:
        "Figma & design systems, Claude Code (AI-assisted development), HTML/CSS/JS, e-commerce themes, Adobe Photoshop & Illustrator",
    experience: [
        {
            years: "2023 — Present",
            role: "Senior Product Designer & Design Engineer",
            company: "Simplicity",
        },
        { years: "2023 — 2024", role: "Co-Founder · CEO", company: "RealtyScanner" },
        { years: "2021 — 2023", role: "Co-Founder · CMO", company: "Youdare" },
        { years: "2020 — 2024", role: "Designer & Marketing Manager", company: "Cafepoint" },
        { years: "2018 — 2021", role: "Graphic & Social Media Manager", company: "Visibility" },
        { years: "2017 — 2019", role: "Content Partnerships Manager", company: "Reebok" },
        { years: "2015 — 2020", role: "Marketing & Graphic Manager", company: "The Streets" },
    ],
};
