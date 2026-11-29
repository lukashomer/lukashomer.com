"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { about, contact, projects, resume, type Project } from "@/data/projects";

const CV_FILE = "Lukas-Homer-CV.pdf";

/**
 * Redesign preview — calm, centered, type-led: soft gray canvas, a headline
 * with swappable chip words, a bento of real project shots. Own touches:
 * avatar instead of a logotype, the old site's blue (#2962d9) as accent,
 * project sheets that open from the work grid, and a plain contact block.
 */

const BLUE = "#2962d9";
const ink = "text-[#171717]";
const faint = "text-[#171717]/40";
const soft = "text-[#171717]/60";

// ——— Hero chip options ——————————————————————————————————————————————

type ChipOption = { word: string; visual: ReactNode };

const Thumb = ({ src, rotate = -6 }: { src: string; rotate?: number }) => (
    <span
        className="relative inline-block size-[0.92em] shrink-0 overflow-hidden rounded-[0.22em] shadow-[0_2px_6px_rgba(0,0,0,0.18)] ring-2 ring-white"
        style={{ transform: `rotate(${rotate}deg)` }}
    >
        <Image src={src} alt="" fill sizes="44px" className="object-cover" />
    </span>
);

const Glyph = ({ bg, children }: { bg: string; children: ReactNode }) => (
    <span
        className="inline-grid size-[0.92em] shrink-0 place-items-center rounded-[0.22em] text-white shadow-[0_2px_6px_rgba(0,0,0,0.18)]"
        style={{ background: bg, transform: "rotate(-6deg)" }}
    >
        {children}
    </span>
);

const whatOptions: ChipOption[] = [
    { word: "products", visual: <Thumb src="/projects/simplicity/01.png" /> },
    { word: "AI tools", visual: <Thumb src="/projects/sara-ai/01.png" rotate={5} /> },
    { word: "brands", visual: <Thumb src="/projects/realtyscanner/02.png" /> },
    { word: "websites", visual: <Thumb src="/projects/cemmac/01.png" rotate={4} /> },
    { word: "apps", visual: <Thumb src="/projects/office-management/03.png" /> },
];

const svg = "size-[0.5em]";
const howOptions: ChipOption[] = [
    {
        word: "build",
        visual: (
            <Glyph bg={BLUE}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={svg}>
                    <path d="m8 8-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14" />
                </svg>
            </Glyph>
        ),
    },
    {
        word: "ship",
        visual: (
            <Glyph bg="#22a06b">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={svg}>
                    <path d="M5 12.5 10 17l9-10" />
                </svg>
            </Glyph>
        ),
    },
    {
        word: "maintain",
        visual: (
            <Glyph bg="#f08c2b">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={svg}>
                    <path d="M4 12a8 8 0 0 1 14-5.3M20 12a8 8 0 0 1-14 5.3M18 3v4h-4M6 21v-4h4" />
                </svg>
            </Glyph>
        ),
    },
];

const withOptions: ChipOption[] = [
    {
        word: "Claude Code",
        visual: (
            <Glyph bg="#d97757">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" className={svg}>
                    {[0, 30, 60, 90, 120, 150].map((a) => (
                        <line key={a} x1="12" y1="4" x2="12" y2="20" transform={`rotate(${a} 12 12)`} />
                    ))}
                </svg>
            </Glyph>
        ),
    },
    {
        word: "Figma",
        visual: (
            <Glyph bg="#171717">
                <svg viewBox="0 0 24 24" fill="currentColor" className={svg}>
                    <circle cx="9" cy="6" r="3" />
                    <circle cx="15" cy="6" r="3" opacity=".7" />
                    <circle cx="9" cy="12" r="3" opacity=".85" />
                    <circle cx="15" cy="12" r="3" opacity=".55" />
                    <circle cx="9" cy="18" r="3" opacity=".7" />
                </svg>
            </Glyph>
        ),
    },
    {
        word: "React",
        visual: (
            <Glyph bg="#1d8fe1">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={svg}>
                    <ellipse cx="12" cy="12" rx="9" ry="3.6" />
                    <ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(60 12 12)" />
                    <ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(120 12 12)" />
                    <circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none" />
                </svg>
            </Glyph>
        ),
    },
];

function Chip({ options, index, onNext }: { options: ChipOption[]; index: number; onNext: () => void }) {
    const reduce = useReducedMotion();
    const current = options[index];
    return (
        <button
            type="button"
            onClick={onNext}
            aria-label={`${current.word} — show another option`}
            className="relative mx-0.5 inline-flex -translate-y-[0.06em] cursor-pointer items-center gap-[0.22em] rounded-[0.36em] bg-black/[0.055] py-[0.1em] pr-[0.32em] pl-[0.12em] align-middle leading-[1.15] shadow-[inset_0_1px_0_rgba(255,255,255,0.55),0_1px_0_rgba(0,0,0,0.035)] transition-[background-color,color,transform] duration-150 hover:bg-[#2962d9]/10 hover:text-[#2962d9] active:scale-[0.97]"
        >
            <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                    key={current.word}
                    className="inline-flex items-center gap-[0.22em]"
                    initial={reduce ? { opacity: 0 } : { opacity: 0, y: 18, filter: "blur(4px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    exit={reduce ? { opacity: 0 } : { opacity: 0, y: -18, filter: "blur(4px)" }}
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                >
                    {current.visual}
                    <span className="-translate-y-[0.06em] whitespace-nowrap">{current.word}</span>
                </motion.span>
            </AnimatePresence>
        </button>
    );
}

/**
 * Headshot for the name chip. Leave null for the placeholder, or drop a
 * square photo into /public and point to it, e.g. "/objects/headshot-chip.jpg".
 */
const HEADSHOT_SRC: string | null = null;

/** Static chip with the name — same look as the swappable chips. */
function NameChip() {
    return (
        <span className="relative mx-0.5 inline-flex -translate-y-[0.06em] items-center gap-[0.22em] rounded-[0.36em] bg-black/[0.055] py-[0.1em] pr-[0.32em] pl-[0.12em] align-middle leading-[1.15] shadow-[inset_0_1px_0_rgba(255,255,255,0.55),0_1px_0_rgba(0,0,0,0.035)]">
            <span
                className="relative inline-grid size-[0.92em] shrink-0 place-items-center overflow-hidden rounded-[0.22em] bg-[#dcdcd8] text-[#171717]/35 shadow-[0_2px_6px_rgba(0,0,0,0.18)] ring-2 ring-white"
                style={{ transform: "rotate(-6deg)" }}
            >
                {HEADSHOT_SRC ? (
                    <Image src={HEADSHOT_SRC} alt="" fill sizes="44px" className="object-cover" />
                ) : (
                    <svg viewBox="0 0 24 24" fill="currentColor" className="size-[0.6em] translate-y-[0.08em]" aria-hidden="true">
                        <circle cx="12" cy="8" r="4.2" />
                        <path d="M3.5 22c.6-4.6 4.2-7.5 8.5-7.5s7.9 2.9 8.5 7.5Z" />
                    </svg>
                )}
            </span>
            <span className="-translate-y-[0.06em] whitespace-nowrap">Lukáš Homér</span>
        </span>
    );
}

// ——— Small building blocks ———————————————————————————————————————————

function SectionTitle({ children }: { children: ReactNode }) {
    return (
        <h2
            className={`mx-auto max-w-[18ch] text-center text-[34px] leading-[1.2] font-medium tracking-[-0.02em] text-balance md:text-[48px] md:leading-[64px] ${ink}`}
        >
            {children}
        </h2>
    );
}

function Shot({
    src,
    alt,
    className = "",
    sizes = "(min-width: 1024px) 400px, 50vw",
    fit = "cover",
    bg = "#ececea",
}: {
    src: string;
    alt: string;
    className?: string;
    sizes?: string;
    /** "contain" shows the whole image; `bg` should match the image's own edge colour so the fill is invisible. */
    fit?: "cover" | "contain";
    bg?: string;
}) {
    return (
        <div className={`relative overflow-hidden rounded-[18px] ${className}`} style={{ background: bg }}>
            <Image src={src} alt={alt} fill sizes={sizes} className={fit === "contain" ? "object-contain" : "object-cover"} />
            <span className="pointer-events-none absolute inset-0 rounded-[inherit] shadow-[inset_0_1px_2px_rgba(0,0,0,0.06)]" aria-hidden="true" />
        </div>
    );
}

const setup = [
    "Figma",
    "Design systems",
    "React",
    "Next.js",
    "TypeScript",
    "Tailwind CSS",
    "Supabase",
    "PostgreSQL",
    "Shopify",
    "Shoptet",
    "Stripe",
    "Claude Code",
    "Vercel",
    "Expo",
];

// ——— Project sheet (opens from a work card) ——————————————————————————

function ProjectSheet({ project, onClose }: { project: Project; onClose: () => void }) {
    const closeRef = useRef<HTMLButtonElement>(null);
    useEffect(() => {
        closeRef.current?.focus();
        const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [onClose]);

    return (
        <motion.div
            className="fixed inset-0 z-50 flex items-end justify-center bg-black/25 backdrop-blur-[2px] md:items-center md:p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
        >
            <motion.div
                role="dialog"
                aria-modal="true"
                aria-label={project.title}
                onClick={(e) => e.stopPropagation()}
                className="relative max-h-[92dvh] w-full overflow-y-auto rounded-t-[28px] bg-white shadow-[0_30px_80px_-20px_rgba(0,0,0,0.35)] md:max-h-[88dvh] md:max-w-[880px] md:rounded-[28px]"
                initial={{ y: 40, opacity: 0, scale: 0.98 }}
                animate={{ y: 0, opacity: 1, scale: 1 }}
                exit={{ y: 24, opacity: 0, scale: 0.98 }}
                transition={{ type: "spring", stiffness: 380, damping: 34 }}
            >
                <div className="sticky top-0 z-10 flex justify-end bg-gradient-to-b from-white via-white/90 to-transparent p-4 pb-6">
                    <button
                        ref={closeRef}
                        type="button"
                        onClick={onClose}
                        aria-label="Close"
                        className="grid size-10 place-items-center rounded-full bg-black/[0.05] transition-colors duration-150 hover:bg-black/[0.09]"
                    >
                        <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" className="size-4" aria-hidden="true">
                            <path d="M5 5l10 10M15 5 5 15" />
                        </svg>
                    </button>
                </div>

                <div className="-mt-12 px-6 pb-8 md:px-10 md:pb-10">
                    <p className={`text-[14px] ${faint}`}>{project.section === "work" ? "Work" : "Concept"}</p>
                    <h2 className="mt-2 text-[32px] leading-tight font-medium tracking-[-0.02em] md:text-[40px]">{project.title}</h2>
                    <p className={`mt-4 text-[17px] leading-[1.6] ${soft}`}>{project.description}</p>

                    <div className="mt-6 flex flex-wrap items-center gap-2">
                        {project.stack.map((s) => (
                            <span key={s} className={`rounded-full bg-black/[0.045] px-3 py-1 text-[13px] ${soft}`}>
                                {s}
                            </span>
                        ))}
                    </div>
                    <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-black/[0.07] pt-5 text-[15px]">
                        <span className={soft}>{project.role}</span>
                        {project.link && (
                            <a
                                href={project.link.href}
                                target="_blank"
                                rel="noreferrer"
                                className="font-medium transition-opacity hover:opacity-80"
                                style={{ color: BLUE }}
                            >
                                {project.link.label}
                            </a>
                        )}
                    </div>

                    <div className="mt-8 space-y-3">
                        {project.images.map((img) => (
                            <div key={img.src} className="relative aspect-[4/3] overflow-hidden rounded-[18px] bg-[#ececea]">
                                <Image src={img.src} alt={img.alt} fill sizes="(min-width: 768px) 800px, 100vw" className="object-cover" />
                            </div>
                        ))}
                    </div>
                </div>
            </motion.div>
        </motion.div>
    );
}

function CopyEmail() {
    const [copied, setCopied] = useState(false);
    return (
        <button
            type="button"
            onClick={() => {
                navigator.clipboard?.writeText(contact.email);
                setCopied(true);
                setTimeout(() => setCopied(false), 1600);
            }}
            className="inline-flex h-10 shrink-0 items-center rounded-full bg-[#171717] px-4 text-[14px] font-medium text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.14)] transition-[background-color,transform] duration-150 hover:bg-[#2962d9] active:scale-[0.97] md:h-11 md:px-5"
        >
            {copied ? "Copied ✓" : "Copy"}
        </button>
    );
}

// ——— Page ————————————————————————————————————————————————————————————

const fade = {
    initial: { opacity: 0, y: 16 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-80px" },
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
};

export function RedesignPage() {
    const work = projects.filter((p) => p.images.length > 0 && p.contentReady);
    const [open, setOpen] = useState<Project | null>(null);
    const chipSets = [whatOptions, howOptions, withOptions];
    const [picks, setPicks] = useState([0, 0, 0]);
    const [spin, setSpin] = useState(0);
    const next = (k: number) => setPicks((p) => p.map((v, i) => (i === k ? (v + 1) % chipSets[i].length : v)));
    // Every chip lands on a different word than before.
    const shuffle = () => {
        setPicks((p) =>
            p.map((v, i) => {
                const n = chipSets[i].length;
                return (v + 1 + Math.floor(Math.random() * (n - 1))) % n;
            }),
        );
        setSpin((s) => s + 1);
    };
    const close = useCallback(() => setOpen(null), []);

    return (
        // Own scroll container: the desktop landing locks body scroll on md+.
        <div className={`fixed inset-0 overflow-x-hidden overflow-y-auto bg-[#f7f7f7] antialiased selection:bg-[#2962d9]/20 ${ink}`}>
            {/* Nav */}
            <nav className="flex items-center justify-end gap-6 px-6 text-[17px] leading-[64px] font-semibold tracking-[-0.02em] md:gap-12 md:px-10 md:text-[20px]">
                {[
                    { label: "Work", href: "#work" },
                    { label: "LinkedIn", href: contact.linkedin },
                    { label: "Email", href: `mailto:${contact.email}` },
                    { label: "Download CV", href: resume.pdf, download: CV_FILE },
                ].map((l) => (
                    <a
                        key={l.label}
                        href={l.href}
                        download={"download" in l ? l.download : undefined}
                        className="text-[#171717]/30 transition-colors duration-150 hover:text-[#2962d9]"
                    >
                        {l.label}
                    </a>
                ))}
            </nav>

            {/* Hero */}
            <header className="px-4 pt-12 pb-24 text-center md:pt-16 md:pb-32">
                <motion.h1
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.12, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                    className="mx-auto max-w-[1180px] text-[28px] leading-[1.62] sm:text-[36px] md:text-[44px] xl:text-[52px] font-medium tracking-[-0.015em] text-balance"
                >
                    Hi, I’m <NameChip /> and I design{" "}
                    <span className="whitespace-nowrap">
                        <Chip options={chipSets[0]} index={picks[0]} onNext={() => next(0)} />,
                    </span>{" "}
                    then I <Chip options={chipSets[1]} index={picks[1]} onNext={() => next(1)} /> them with{" "}
                    <span className="whitespace-nowrap">
                        <Chip options={chipSets[2]} index={picks[2]} onNext={() => next(2)} />.
                    </span>
                </motion.h1>

                <motion.button
                    type="button"
                    onClick={shuffle}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.45, duration: 0.5 }}
                    className={`group mt-10 inline-flex h-11 cursor-pointer items-center gap-2 rounded-full bg-black/[0.055] px-5 text-[15px] font-medium shadow-[inset_0_1px_0_rgba(255,255,255,0.55),0_1px_0_rgba(0,0,0,0.035)] transition-[background-color,color,transform] duration-150 hover:bg-[#2962d9]/10 hover:text-[#2962d9] active:scale-[0.97] md:mt-12 ${ink}`}
                >
                    <motion.svg
                        key={spin}
                        initial={{ rotate: spin ? -180 : 0 }}
                        animate={{ rotate: 0 }}
                        transition={{ type: "spring", stiffness: 300, damping: 18 }}
                        viewBox="0 0 20 20"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="size-4"
                        aria-hidden="true"
                    >
                        <path d="M3 6h2.5c1.6 0 3 .8 3.9 2.1l2.2 3.8c.9 1.3 2.3 2.1 3.9 2.1H17M14.5 3.5 17 6l-2.5 2.5M3 14h2.5c1.2 0 2.3-.5 3.1-1.3M14.5 11.5 17 14l-2.5 2.5M11.4 7.3c.8-.8 1.9-1.3 3.1-1.3H17" />
                    </motion.svg>
                    Shuffle
                </motion.button>

            </header>

            {/* Bento showcase */}
            <motion.section {...fade} className="mx-auto max-w-[1120px] px-4 md:px-8">
                <div className="rounded-[28px] bg-white p-2.5 shadow-[inset_0_1px_0_#fff,0_1px_2px_rgba(0,0,0,0.05),0_20px_60px_-20px_rgba(0,0,0,0.16)] ring-1 ring-black/[0.05] md:p-3">
                    <div className="grid grid-cols-2 gap-2.5 md:grid-cols-12 md:grid-rows-[200px_200px_200px] md:gap-3">
                        {/* cover only where the crop takes plain background; contain + matching bg everywhere else */}
                        <Shot src="/projects/simplicity/01.png" alt="Simplicity travel app in hand" bg="#6481ff" className="aspect-[4/3] md:col-span-4 md:row-span-2 md:aspect-auto" />
                        <Shot src="/projects/youdare/01.png" alt="Youdare dare feed" fit="contain" bg="#022013" className="aspect-[4/3] md:col-span-4 md:row-span-1 md:aspect-auto" />
                        <Shot src="/projects/pathkeeper/panel.jpg" alt="Pathkeeper in-game panel" fit="contain" bg="#111111" className="aspect-[4/3] md:col-span-4 md:col-start-5 md:row-span-1 md:row-start-2 md:aspect-auto" />
                        <Shot src="/projects/airerg/wide.jpg" alt="AirErg ride screen on Mac" fit="contain" bg="#e4edbf" className="aspect-[4/3] md:col-span-5 md:row-span-1 md:aspect-auto" />
                        <Shot src="/projects/clobee/01.jpg" alt="Clobee marketing site" className="hidden aspect-[4/3] md:block md:col-span-3 md:row-span-1 md:aspect-auto" />

                        {/* Profile panel */}
                        <div className="col-span-2 flex flex-col rounded-[18px] bg-[#1c1c1b] p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] text-[14px] text-white/90 md:col-span-4 md:col-start-9 md:row-span-3 md:row-start-1">
                            <div className="flex items-center gap-3">
                                <span className="relative size-12 overflow-hidden rounded-full ring-2 ring-white/15">
                                    <Image src="/objects/headshot.jpg" alt="" fill sizes="48px" className="object-cover" />
                                </span>
                                <div>
                                    <p className="font-semibold">{about.name}</p>
                                    <p className="text-white/55">{about.headline}</p>
                                </div>
                            </div>
                            <dl className="mt-6 space-y-2.5">
                                {[
                                    ["Experience", "17+ years"],
                                    ["Based", "Bratislava, SK"],
                                    ["Now", "Simplicity · Sara"],
                                ].map(([k, v]) => (
                                    <div key={k} className="flex items-center justify-between rounded-[10px] bg-white/[0.06] px-3 py-2">
                                        <dt className="text-white/55">{k}</dt>
                                        <dd>{v}</dd>
                                    </div>
                                ))}
                            </dl>
                            <p className="mt-6 text-white/55 md:mt-auto">Skills &amp; setup</p>
                            <div className="mt-2.5 flex flex-wrap gap-1.5">
                                {setup.map((t) => (
                                    <span key={t} className="rounded-full bg-white/[0.08] px-2.5 py-1 text-[12.5px]">
                                        {t}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </motion.section>

            {/* Work */}
            <section id="work" className="mx-auto max-w-[1120px] scroll-mt-10 px-4 pt-36 md:px-8 md:pt-48">
                <motion.div {...fade}>
                    <SectionTitle>Things I designed, then built myself.</SectionTitle>
                </motion.div>
                <div className="mt-14 grid grid-cols-1 gap-x-6 gap-y-12 md:mt-20 md:grid-cols-2">
                    {work.map((p, i) => (
                        <motion.article key={p.id} {...fade} transition={{ ...fade.transition, delay: (i % 2) * 0.08 }}>
                            <button
                                type="button"
                                onClick={() => setOpen(p)}
                                aria-label={`Open ${p.title}`}
                                className="group block w-full cursor-pointer text-left"
                            >
                                <div className="relative aspect-[4/3] overflow-hidden rounded-[22px] bg-[#ececea] ring-1 ring-black/[0.04]">
                                    <Image
                                        src={p.images[0].src}
                                        alt={p.images[0].alt}
                                        fill
                                        sizes="(min-width: 768px) 540px, 100vw"
                                        className="object-cover transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.03]"
                                    />
                                    {/* Hover bar: name, position, + */}
                                    <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-3 rounded-[16px] bg-white/90 py-2.5 pr-2.5 pl-4 shadow-[0_8px_24px_-8px_rgba(0,0,0,0.25)] backdrop-blur-md transition-[opacity,transform] duration-300 ease-[cubic-bezier(.22,1,.36,1)] md:translate-y-3 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100 md:group-focus-visible:translate-y-0 md:group-focus-visible:opacity-100">
                                        <div className="min-w-0">
                                            <h3 className="truncate text-[17px] font-semibold tracking-[-0.01em]">{p.title}</h3>
                                            <p className={`truncate text-[14px] ${soft}`}>{p.role}</p>
                                        </div>
                                        <span
                                            className="grid size-10 shrink-0 place-items-center rounded-full text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.22)] transition-transform duration-200 group-hover:rotate-90"
                                            style={{ background: BLUE }}
                                            aria-hidden="true"
                                        >
                                            <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="size-4">
                                                <path d="M10 4v12M4 10h12" />
                                            </svg>
                                        </span>
                                    </div>
                                </div>
                            </button>
                        </motion.article>
                    ))}
                </div>
            </section>

            {/* Experience */}
            <section className="mx-auto max-w-[640px] px-6 pt-36 md:pt-48">
                <motion.div {...fade}>
                    <SectionTitle>Where I’ve been.</SectionTitle>
                </motion.div>
                <ul className="mt-12 md:mt-16">
                    {resume.experience.map((e) => (
                        <motion.li
                            key={e.company + e.years}
                            {...fade}
                            className="flex items-baseline justify-between gap-6 border-b border-black/[0.07] py-5"
                        >
                            <div>
                                <p className="text-[16px] font-semibold">{e.company}</p>
                                <p className={`text-[15px] ${soft}`}>{e.role}</p>
                            </div>
                            <span className={`shrink-0 text-[14px] tabular-nums ${faint}`}>{e.years}</span>
                        </motion.li>
                    ))}
                </ul>
            </section>

            {/* Contact — plain, no card */}
            <section className="px-6 pt-36 pb-32 text-center md:pt-48 md:pb-40">
                <motion.div {...fade}>
                    <SectionTitle>Say hi.</SectionTitle>
                    <p className={`mx-auto mt-4 max-w-[44ch] text-[17px] leading-[1.6] ${soft}`}>
                        New product, a redesign, or something that needs both design and code — write me.
                    </p>
                    <div className="mt-10 inline-flex max-w-full items-center gap-3 rounded-full bg-white py-1.5 pr-1.5 pl-5 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-12px_rgba(0,0,0,0.15)] ring-1 ring-black/[0.06] md:pl-6">
                        <a
                            href={`mailto:${contact.email}`}
                            className="truncate text-[17px] font-medium tracking-[-0.01em] transition-colors duration-150 hover:text-[#2962d9] md:text-[20px]"
                        >
                            {contact.email}
                        </a>
                        <CopyEmail />
                    </div>
                    <div className="mt-5">
                        <a
                            href={resume.pdf}
                            download={CV_FILE}
                            className={`inline-flex items-center gap-2 text-[15px] font-medium transition-colors duration-150 hover:text-[#2962d9] ${soft}`}
                        >
                            <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="size-4" aria-hidden="true">
                                <path d="M10 3v10M5.5 8.5 10 13l4.5-4.5M4 16.5h12" />
                            </svg>
                            Download CV (PDF)
                        </a>
                    </div>
                </motion.div>
            </section>

            <footer className={`relative z-20 flex flex-col items-center justify-between gap-2 border-t border-black/[0.05] px-6 py-8 text-[14px] md:flex-row md:px-10 ${soft}`}>
                <p>
                    Designed and built in Bratislava by <span className={ink}>{about.name}</span>
                </p>
                <p>© 2026</p>
            </footer>

            <AnimatePresence>{open && <ProjectSheet project={open} onClose={close} />}</AnimatePresence>
        </div>
    );
}
