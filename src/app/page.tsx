"use client";

import {
    useState,
    useCallback,
    useRef,
    useEffect,
} from "react";
import { MotionConfig } from "motion/react";
import Lenis from "lenis";
import About from "../components/About";
import Contact from "../components/Contact";
import Hero from "../components/Hero";
import Navbar from "../components/Navbar";
import Projects from "../components/Projects";
import Services from "../components/Services";
import TechStack from "../components/TechStack";
import Footer from "../components/Footer";
import Questionnaire from "../components/Questionnaire";
import { ThemeContext } from "../context/ThemeContext";

/* ── App / Home Page ────────────────────────────────────────────── */
export default function Home() {
    const [isDark, setIsDark] = useState(false);
    const [view, setView] = useState("portfolio");
    const [mounted, setMounted] = useState(false);
    const lenisRef = useRef<Lenis | null>(null);
    const animRef = useRef<Animation | null>(null);

    // Sync client-only state (dark class & discovery hash) after hydration
    useEffect(() => {
        const hasDark = document.documentElement.classList.contains("dark");
        setIsDark(hasDark);

        const currentView = window.location.hash === "#discovery" ? "discovery" : "portfolio";
        setView(currentView);

        setMounted(true);
    }, []);

    /* ── Hash-based Router with Smooth Transition ── */
    useEffect(() => {
        if (!mounted) return;

        const handleHashChange = () => {
            const nextView = window.location.hash === "#discovery" ? "discovery" : "portfolio";
            if (nextView === view) return;

            const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            const overlay = document.getElementById("theme-overlay");
            if (!overlay || prefersReduced) {
                setView(nextView);
                window.scrollTo({ top: 0, behavior: "instant" });
                return;
            }

            const FADE_IN = 350;
            const FADE_OUT = 500;

            const currentDark = document.documentElement.classList.contains("dark");
            const bg = currentDark ? "#0F0F0F" : "#F7F7F7";

            if (animRef.current) {
                animRef.current.cancel();
            }

            overlay.style.backgroundColor = bg;

            const fadeIn = overlay.animate([{ opacity: 0 }, { opacity: 1 }], {
                duration: FADE_IN,
                easing: "ease-in-out",
                fill: "forwards",
            });
            animRef.current = fadeIn;

            fadeIn.finished
                .then(() => {
                    setView(nextView);
                    window.scrollTo({ top: 0, behavior: "instant" });

                    const fadeOut = overlay.animate([{ opacity: 1 }, { opacity: 0 }], {
                        duration: FADE_OUT,
                        easing: "ease-in-out",
                        fill: "forwards",
                    });
                    animRef.current = fadeOut;

                    return fadeOut.finished;
                })
                .then(() => {
                    overlay.getAnimations().forEach((a) => a.cancel());
                    overlay.style.backgroundColor = "";
                    animRef.current = null;
                })
                .catch(() => {});
        };
        window.addEventListener("hashchange", handleHashChange);
        return () => window.removeEventListener("hashchange", handleHashChange);
    }, [mounted, view]);

    /* ── Lenis smooth scroll (disabled for reduced motion) ── */
    useEffect(() => {
        const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (prefersReduced) return;

        const lenis = new Lenis({
            duration: 1.2,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            smoothWheel: true,
        });
        lenisRef.current = lenis;

        let frameId: number;
        const raf = (time: number) => {
            lenis.raf(time);
            frameId = requestAnimationFrame(raf);
        };
        frameId = requestAnimationFrame(raf);

        return () => {
            cancelAnimationFrame(frameId);
            lenis.destroy();
            lenisRef.current = null;
        };
    }, []);

    const toggleTheme = useCallback(() => {
        const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const html = document.documentElement;
        const overlay = document.getElementById("theme-overlay");
        const nextDark = !isDark;
        const oldBg = nextDark ? "#F7F7F7" : "#0F0F0F";
        const newBg = nextDark ? "#0F0F0F" : "#F7F7F7";

        const applyFlip = () => {
            if (nextDark) html.classList.add("dark");
            else html.classList.remove("dark");
            setIsDark(nextDark);
            try {
                localStorage.setItem("theme", nextDark ? "dark" : "light");
            } catch {
                // Ignore private browsing storage quota exceptions
            }
        };

        if (animRef.current) {
            animRef.current.cancel();
            animRef.current = null;
        }

        if (overlay && !prefersReduced) {
            const FADE_IN = 400;
            const FADE_OUT = 650;

            overlay.style.backgroundColor = oldBg;

            const fadeIn = overlay.animate([{ opacity: 0 }, { opacity: 1 }], {
                duration: FADE_IN,
                easing: "ease-in-out",
                fill: "forwards",
            });
            animRef.current = fadeIn;

            fadeIn.finished
                .then(() => {
                    applyFlip();
                    overlay.style.backgroundColor = newBg;

                    const fadeOut = overlay.animate([{ opacity: 1 }, { opacity: 0 }], {
                        duration: FADE_OUT,
                        easing: "ease-in-out",
                        fill: "forwards",
                    });
                    animRef.current = fadeOut;

                    return fadeOut.finished;
                })
                .then(() => {
                    overlay.getAnimations().forEach((a) => a.cancel());
                    overlay.style.backgroundColor = "";
                    animRef.current = null;
                })
                .catch(() => {});
        } else {
            applyFlip();
        }
    }, [isDark]);

    return (
        <MotionConfig reducedMotion="user">
            <ThemeContext.Provider value={{ isDark, toggleTheme, lenisRef }}>
                <div id="theme-overlay" aria-hidden="true" />
                <a
                    href="#main-content"
                    className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-sm focus:text-[14px]"
                    style={{
                        backgroundColor: "var(--color-text-primary)",
                        color: "var(--color-bg)",
                    }}
                >
                    Skip to content
                </a>
                <Navbar view={view} />
                {view === "discovery" ? (
                    <main id="main-content">
                        <Questionnaire />
                    </main>
                ) : (
                    <>
                        <main id="main-content">
                            <Hero />
                            <About />
                            <Projects />
                            <Services />
                            <TechStack />
                            <Contact />
                        </main>
                        <Footer />
                    </>
                )}
            </ThemeContext.Provider>
        </MotionConfig>
    );
}
