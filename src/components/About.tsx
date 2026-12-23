import { motion } from "motion/react";

const About = () => {
    return (
        <section id="about" className="w-full scroll-mt-24">
            <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="max-w-[680px] mx-auto py-12 px-5 lg:px-0"
            >
                <div className="flex items-center gap-3 mb-6">
                    <div
                        className="h-5 w-px"
                        style={{ backgroundColor: "var(--color-border-md)" }}
                        aria-hidden="true"
                    />
                    <h2
                        className="text-[26px] sm:text-[28px] leading-tight tracking-tighter"
                        style={{ color: "var(--color-text-primary)" }}
                    >
                        About Me
                    </h2>
                </div>

                <div className="space-y-6">
                    <p
                        className="text-[16px] leading-[1.7] tracking-tight max-w-[65ch]"
                        style={{ color: "var(--color-text-secondary)" }}
                    >
                        I&apos;m Ganesh, a frontend developer and designer based in Hyderabad, India. I design and build websites and web applications, with a particular interest in how design and engineering come together.
                    </p>

                    <p
                        className="text-[16px] leading-[1.7] tracking-tight max-w-[65ch]"
                        style={{ color: "var(--color-text-secondary)" }}
                    >
                        Through freelancing, I&apos;ve worked directly with businesses across healthcare, aesthetics and pharmaceuticals, taking projects from initial conversations and design explorations to development, deployment and ongoing improvements.
                    </p>

                    <p
                        className="text-[16px] leading-[1.7] tracking-tight max-w-[65ch]"
                        style={{ color: "var(--color-text-secondary)" }}
                    >
                        Working across both design and development has shaped how I approach building for the web. I care about typography, spacing and interactions as much as I care about component structure, performance and maintainability.
                    </p>
                </div>
            </motion.div>
        </section>
    );
};

export default About;
