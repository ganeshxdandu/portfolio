import { useState, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MoonIcon, SunIcon, ListIcon, XIcon } from "@phosphor-icons/react";
import { useTheme } from "../context/ThemeContext";
import { siteConfig } from "../config/site";

interface ThemeIconProps {
    isDark: boolean;
    mounted: boolean;
    suffix?: string;
}

const ThemeIcon = ({ isDark, mounted, suffix = "" }: ThemeIconProps) => {
    if (!mounted) {
        return (
            <span className="flex w-5 h-5" aria-hidden="true" />
        );
    }

    return (
        <AnimatePresence mode="wait" initial={false}>
            {isDark ? (
                <motion.span
                    key={`sun${suffix}`}
                    initial={{ rotate: -90, opacity: 0, scale: 0.5 }}
                    animate={{ rotate: 0, opacity: 1, scale: 1 }}
                    exit={{ rotate: 90, opacity: 0, scale: 0.5 }}
                    transition={{ duration: 0.2 }}
                    className="flex"
                >
                    <SunIcon size={20} />
                </motion.span>
            ) : (
                <motion.span
                    key={`moon${suffix}`}
                    initial={{ rotate: 90, opacity: 0, scale: 0.5 }}
                    animate={{ rotate: 0, opacity: 1, scale: 1 }}
                    exit={{ rotate: -90, opacity: 0, scale: 0.5 }}
                    transition={{ duration: 0.2 }}
                    className="flex"
                >
                    <MoonIcon size={20} />
                </motion.span>
            )}
        </AnimatePresence>
    );
};

const navlinks = [
    { name: "About", link: "#about" },
    { name: "Work", link: "#work" },
    { name: "Contact", link: "#contact" },
];

const HEADER_OFFSET = -80;

const Navbar = ({ view = "portfolio" }: { view?: string }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [mounted, setMounted] = useState(false);
    const { isDark, toggleTheme, lenisRef } = useTheme();

    useEffect(() => {
        setMounted(true);
    }, []);

    const isDiscovery = view === "discovery";

    /* ── Smooth scroll via Lenis with sticky header offset ── */
    const scrollTo = useCallback(
        (hash: string) => {
            const target = document.querySelector(hash) as HTMLElement | null;
            if (!target) return;

            if (lenisRef?.current) {
                lenisRef.current.scrollTo(target, { offset: HEADER_OFFSET, duration: 1.2 });
            } else {
                const top = target.getBoundingClientRect().top + window.scrollY + HEADER_OFFSET;
                window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
            }
        },
        [lenisRef]
    );

    const handleBrandClick = useCallback(() => {
        setIsOpen(false);
        if (isDiscovery) {
            window.location.hash = "";
        } else if (lenisRef?.current) {
            lenisRef.current.scrollTo(0, { duration: 1.2 });
        } else {
            window.scrollTo({ top: 0, behavior: "smooth" });
        }
    }, [isDiscovery, lenisRef]);

    /* ── Desktop link click ── */
    const handleDesktopLink = useCallback(
        (e: React.MouseEvent<HTMLAnchorElement>, hash: string) => {
            if (hash === "#discovery" || hash === "#") {
                if (hash === "#") {
                    e.preventDefault();
                    window.location.hash = "";
                }
                return;
            }
            e.preventDefault();
            scrollTo(hash);
            window.history.replaceState(null, "", hash);
        },
        [scrollTo]
    );

    /* ── Mobile link click ── */
    const handleMobileLink = useCallback(
        (e: React.MouseEvent<HTMLAnchorElement>, hash: string) => {
            setIsOpen(false);
            if (hash === "#discovery" || hash === "#") {
                if (hash === "#") {
                    e.preventDefault();
                    setTimeout(() => {
                        window.location.hash = "";
                    }, 260);
                }
                return;
            }
            e.preventDefault();
            window.history.replaceState(null, "", hash);
            setTimeout(() => scrollTo(hash), 260);
        },
        [scrollTo]
    );

    const handleThemeToggle = useCallback(() => {
        toggleTheme();
    }, [toggleTheme]);

    return (
        <motion.header
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="w-full sticky top-0 z-50 border-b no-print"
            style={{
                backgroundColor: "var(--color-bg-nav)",
                borderColor: "var(--color-border-nav)",
                backdropFilter: "blur(12px)",
            }}
        >
            <nav
                aria-label="Primary"
                className="max-w-[680px] mx-auto h-20 px-5 lg:px-0 flex items-center justify-between"
            >
                {/* Logo (not an H1 — primary H1 is Ganesh Dandu in Hero) */}
                <motion.button
                    type="button"
                    whileHover={{ y: -1, opacity: 0.85 }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ duration: 0.2, ease: "easeOut" }}
                    className="text-[28px] leading-none tracking-[-3px] cursor-pointer select-none pr-1 py-1 rounded-sm"
                    style={{ color: "var(--color-text-primary)" }}
                    onClick={handleBrandClick}
                    aria-label={`${siteConfig.name} — Back to top`}
                >
                    {siteConfig.brandMark}
                </motion.button>

                {/* ── Discovery Nav ── */}
                {isDiscovery ? (
                    <div className="flex items-center gap-4">
                        <motion.a
                            href="#"
                            onClick={(e) => handleDesktopLink(e, "#")}
                            whileHover={{ x: -2 }}
                            transition={{ duration: 0.2 }}
                            className="text-[15px] font-light tracking-tight transition-colors duration-200"
                            style={{ color: "var(--color-text-secondary)" }}
                        >
                            ← Back to Portfolio
                        </motion.a>

                        <div
                            className="w-px h-4"
                            style={{ backgroundColor: "var(--color-border-md)" }}
                            aria-hidden="true"
                        />

                        <motion.button
                            type="button"
                            whileHover={{ rotate: 12, scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            transition={{ type: "spring", stiffness: 400, damping: 15 }}
                            onClick={handleThemeToggle}
                            className="cursor-pointer p-2.5 rounded-sm transition-colors duration-200"
                            style={{ color: "var(--color-text-secondary)" }}
                            aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
                            aria-pressed={isDark}
                        >
                            <ThemeIcon isDark={isDark} mounted={mounted} />
                        </motion.button>
                    </div>
                ) : (
                    <>
                        {/* ── Desktop Nav ── */}
                        <div className="hidden md:flex items-center gap-4">
                            <div className="flex gap-6 items-center">
                                {navlinks.map((link) => (
                                    <motion.a
                                        key={link.name}
                                        href={link.link}
                                        onClick={(e) => handleDesktopLink(e, link.link)}
                                        whileHover={{ y: -1 }}
                                        transition={{ duration: 0.2 }}
                                        className="relative tracking-tight text-[15px] font-light py-1 transition-colors duration-200 hover:text-[var(--color-text-primary)]"
                                        style={{ color: "var(--color-text-secondary)" }}
                                    >
                                        {link.name}
                                    </motion.a>
                                ))}

                                <motion.a
                                    whileHover={{ y: -1 }}
                                    whileTap={{ scale: 0.98 }}
                                    transition={{ duration: 0.2 }}
                                    className="px-4 py-2 text-[15px] rounded-sm tracking-tight cursor-pointer shadow-sm transition-opacity duration-200 hover:opacity-90"
                                    style={{
                                        backgroundColor: "var(--color-text-primary)",
                                        color: "var(--color-bg)",
                                    }}
                                    href={siteConfig.calUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    Let&apos;s Talk
                                </motion.a>
                            </div>

                            <div
                                className="w-px h-4"
                                style={{ backgroundColor: "var(--color-border-md)" }}
                                aria-hidden="true"
                            />

                            {/* Theme Toggle – Desktop */}
                            <motion.button
                                type="button"
                                whileHover={{ rotate: 12, scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                transition={{ type: "spring", stiffness: 400, damping: 15 }}
                                onClick={handleThemeToggle}
                                className="cursor-pointer p-2.5 rounded-sm transition-colors duration-200 hover:bg-[var(--color-bg-hover)]"
                                style={{ color: "var(--color-text-secondary)" }}
                                aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
                                aria-pressed={isDark}
                            >
                                <ThemeIcon isDark={isDark} mounted={mounted} />
                            </motion.button>
                        </div>

                        {/* ── Mobile Nav Controls ── */}
                        <div className="flex md:hidden items-center gap-1">
                            <motion.button
                                type="button"
                                whileTap={{ scale: 0.95 }}
                                onClick={handleThemeToggle}
                                className="cursor-pointer p-2.5 rounded-sm transition-colors duration-200 hover:bg-[var(--color-bg-hover)]"
                                style={{ color: "var(--color-text-secondary)" }}
                                aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
                                aria-pressed={isDark}
                            >
                                <ThemeIcon isDark={isDark} mounted={mounted} suffix="-m" />
                            </motion.button>

                            <motion.button
                                type="button"
                                whileTap={{ scale: 0.95 }}
                                onClick={() => setIsOpen((prev) => !prev)}
                                className="cursor-pointer p-2.5 rounded-sm transition-colors duration-200 hover:bg-[var(--color-bg-hover)]"
                                style={{ color: "var(--color-text-primary)" }}
                                aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
                                aria-expanded={isOpen}
                                aria-controls="mobile-menu"
                            >
                                {isOpen ? <XIcon size={22} /> : <ListIcon size={22} />}
                            </motion.button>
                        </div>
                    </>
                )}
            </nav>

            {/* ── Mobile Menu ── */}
            <AnimatePresence>
                {!isDiscovery && isOpen && (
                    <motion.div
                        id="mobile-menu"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25 }}
                        className="md:hidden overflow-hidden"
                    >
                        <div
                            className="px-5 pb-5 border-t"
                            style={{ borderColor: "var(--color-border)" }}
                        >
                            <div className="flex flex-col gap-1 pt-4">
                                {navlinks.map((link, index) => (
                                    <motion.a
                                        key={link.name}
                                        href={link.link}
                                        onClick={(e) => handleMobileLink(e, link.link)}
                                        initial={{ opacity: 0, x: -10 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: index * 0.04 }}
                                        className="py-3 text-[16px] tracking-tight transition-colors duration-200 hover:text-[var(--color-text-primary)]"
                                        style={{ color: "var(--color-text-secondary)" }}
                                    >
                                        {link.name}
                                    </motion.a>
                                ))}

                                <motion.a
                                    whileTap={{ scale: 0.98 }}
                                    href={siteConfig.calUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="mt-4 h-11 w-full flex items-center justify-center rounded-sm text-[15px] tracking-tight font-light transition-opacity duration-200 hover:opacity-90"
                                    style={{
                                        backgroundColor: "var(--color-text-primary)",
                                        color: "var(--color-bg)",
                                    }}
                                >
                                    Let&apos;s Talk
                                </motion.a>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.header>
    );
};

export default Navbar;
