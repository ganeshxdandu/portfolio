import { motion } from "motion/react";

const About = () => {
    return (
        <section id="about" className="w-full scroll-mt-24">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="max-w-150 mx-auto py-12 px-5 lg:px-0"
            >
                <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1, duration: 0.5 }}
                    className="flex items-center gap-3 mb-6"
                >
                    <div
                        className="h-5 w-px"
                        style={{ backgroundColor: "var(--color-border-md)" }}
                    />
                    <h2
                        className="text-2xl tracking-tighter"
                        style={{ color: "var(--color-text-primary)" }}
                    >
                        For Context
                    </h2>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2, duration: 0.8 }}
                    className="space-y-6"
                >
                    <p
                        className="text-[14px] leading-7 tracking-tight max-w-[65ch]"
                        style={{ color: "var(--color-text-secondary)" }}
                    >
                        I started with coding. I liked building things and figuring out how they work. But over time, I became just as interested in how things look and feel. So I learned design too.
                    </p>

                    <p
                        className="text-[14px] leading-7 tracking-tight max-w-[65ch]"
                        style={{ color: "var(--color-text-secondary)" }}
                    >
                        Now I do both design and development. I don't just want a website to work well. I want it to look good, feel right, and represent the business properly.
                    </p>

                    <p
                        className="text-[14px] leading-7 tracking-tight max-w-[65ch]"
                        style={{ color: "var(--color-text-secondary)" }}
                    >
                        I take the time to understand what you need, design the website from scratch, and pay attention to the small details. From the layout and fonts to the animations and code, I care about every part of what I build.
                    </p>
                </motion.div>
            </motion.div>
        </section>
    );
};

export default About;