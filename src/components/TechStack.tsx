import { motion } from "motion/react";
import { techStack } from "../data/techStack";
import { TechIcon } from "./TechIcons";

const allTechnologies = techStack.flatMap((group) => group.items);

const TechStack = () => {
    return (
        <section id="tech-stack" className="w-full scroll-mt-24">
            <div className="max-w-[680px] mx-auto py-12 px-5 lg:px-0">
                {/* Heading */}
                <motion.div
                    initial={{ opacity: 0, x: -8 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{ duration: 0.5 }}
                    className="flex items-center gap-3 mb-7"
                >
                    <div
                        className="h-5 w-px"
                        style={{ backgroundColor: "var(--color-border-md)" }}
                        aria-hidden="true"
                    />
                    <h2
                        className="text-[26px] sm:text-[28px] leading-tight tracking-tighter"
                        style={{ color: "var(--color-text-primary)" }}
                    >
                        Tech Stack
                    </h2>
                </motion.div>

                {/* Screen-reader accessible summary of categories */}
                <div className="sr-only">
                    {techStack.map((group) => (
                        <p key={group.id}>
                            {group.label}: {group.items.join(", ")}
                        </p>
                    ))}
                </div>

                {/* Seamless Monochrome Logo Marquee */}
                <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                    className="tech-marquee-viewport overflow-hidden border-y py-6"
                    style={{ borderColor: "var(--color-border)" }}
                >
                    <div className="tech-marquee-track">
                        <ul className="flex items-center gap-8 sm:gap-10 pr-8 sm:pr-10">
                            {allTechnologies.map((tech) => (
                                <li
                                    key={tech}
                                    className="inline-flex items-center gap-2.5 whitespace-nowrap transition-colors duration-200 hover:text-[var(--color-text-primary)]"
                                    style={{ color: "var(--color-text-secondary)" }}
                                >
                                    <TechIcon name={tech} />
                                    <span className="text-[14px] sm:text-[15px] tracking-tight font-light">
                                        {tech}
                                    </span>
                                </li>
                            ))}
                        </ul>

                        <ul
                            aria-hidden="true"
                            className="tech-marquee-duplicate flex items-center gap-8 sm:gap-10 pr-8 sm:pr-10"
                        >
                            {allTechnologies.map((tech) => (
                                <li
                                    key={`dup-${tech}`}
                                    className="inline-flex items-center gap-2.5 whitespace-nowrap transition-colors duration-200 hover:text-[var(--color-text-primary)]"
                                    style={{ color: "var(--color-text-secondary)" }}
                                >
                                    <TechIcon name={tech} />
                                    <span className="text-[14px] sm:text-[15px] tracking-tight font-light">
                                        {tech}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default TechStack;
