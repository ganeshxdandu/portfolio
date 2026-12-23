import { motion } from "motion/react";
import { ArrowUpRightIcon } from "@phosphor-icons/react";
import { projects } from "../data/projects";

const Projects = () => {
    return (
        <section id="work" className="w-full scroll-mt-24">
            <div className="max-w-[680px] mx-auto py-12 px-5 lg:px-0">
                {/* Heading */}
                <motion.div
                    initial={{ opacity: 0, x: -8 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{ duration: 0.5 }}
                    className="flex items-center gap-3 mb-2"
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
                        Selected Work
                    </h2>
                </motion.div>

                {/* Projects */}
                <div>
                    {projects.map((project, index) => {
                        const isReversed = index % 2 !== 0;

                        return (
                            <motion.article
                                key={project.id}
                                initial={{ opacity: 0, y: 16 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: "some" }}
                                transition={{ duration: 0.55, delay: index * 0.06 }}
                                className={`py-10 ${index < projects.length - 1 ? "border-b" : ""}`}
                                style={{ borderColor: "var(--color-border)" }}
                            >
                                <div
                                    className={`grid grid-cols-1 gap-6 md:gap-8 items-center ${
                                        isReversed
                                            ? "md:grid-cols-[1fr_1.15fr]"
                                            : "md:grid-cols-[1.15fr_1fr]"
                                    }`}
                                >
                                    {/* Website Preview (always first on mobile, uniform padding on all sides) */}
                                    <a
                                        href={project.liveUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={`Visit ${project.title} website`}
                                        className={`group block w-full rounded-md overflow-hidden p-4 sm:p-5 ${
                                            isReversed ? "md:order-2" : "md:order-1"
                                        }`}
                                        style={{ backgroundColor: project.backgroundColor }}
                                    >
                                        {project.image ? (
                                            <div className="w-full aspect-[5/3] overflow-hidden rounded-[4px]">
                                                <img
                                                    src={
                                                        typeof project.image === "string"
                                                            ? project.image
                                                            : project.image.src
                                                    }
                                                    alt={project.imageAlt}
                                                    width={
                                                        typeof project.image === "string"
                                                            ? undefined
                                                            : project.image.width
                                                    }
                                                    height={
                                                        typeof project.image === "string"
                                                            ? undefined
                                                            : project.image.height
                                                    }
                                                    loading="lazy"
                                                    decoding="async"
                                                    className="block w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.025]"
                                                />
                                            </div>
                                        ) : (
                                            <div className="w-full aspect-[5/3] rounded-[4px] flex items-center justify-center bg-[var(--color-bg-card)] border border-[var(--color-border)] px-4 text-center">
                                                <span
                                                    className="text-[13px] tracking-tight"
                                                    style={{ color: "var(--color-text-muted)" }}
                                                >
                                                    Screenshot pending — {project.title}
                                                </span>
                                            </div>
                                        )}
                                    </a>

                                    {/* Content */}
                                    <div
                                        className={`flex flex-col justify-between self-stretch py-1 ${
                                            isReversed ? "md:order-1" : "md:order-2"
                                        }`}
                                    >
                                        <div>
                                            <p
                                                className="text-[13px] tracking-tight font-light mb-1.5"
                                                style={{ color: "var(--color-text-muted)" }}
                                            >
                                                {project.category}
                                            </p>

                                            <h3
                                                className="text-[20px] sm:text-[22px] tracking-tight font-normal leading-snug mb-2.5"
                                                style={{ color: "var(--color-text-primary)" }}
                                            >
                                                {project.title}
                                            </h3>

                                            <p
                                                className="text-[15px] leading-[1.6] tracking-tight font-light"
                                                style={{ color: "var(--color-text-secondary)" }}
                                            >
                                                {project.description}
                                            </p>

                                            {project.technologies.length > 0 && (
                                                <p
                                                    className="mt-3 text-[13px] leading-5 tracking-tight font-light"
                                                    style={{ color: "var(--color-text-muted)" }}
                                                >
                                                    {project.technologies.join(" · ")}
                                                </p>
                                            )}
                                        </div>

                                        <div className="flex items-center gap-5 mt-5">
                                            <a
                                                href={project.liveUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex items-center gap-1 w-max text-[15px] tracking-tight font-normal group rounded-sm py-0.5 transition-opacity duration-200 hover:opacity-75"
                                                style={{ color: "var(--color-text-primary)" }}
                                            >
                                                <span>Visit Website</span>
                                                <ArrowUpRightIcon
                                                    size={15}
                                                    aria-hidden="true"
                                                    className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                                />
                                            </a>

                                            {project.caseStudyUrl && (
                                                <a
                                                    href={project.caseStudyUrl}
                                                    className="inline-flex items-center gap-1 w-max text-[14px] tracking-tight font-light group rounded-sm py-0.5 transition-colors duration-200 hover:text-[var(--color-text-primary)]"
                                                    style={{ color: "var(--color-text-muted)" }}
                                                >
                                                    <span>Case Study</span>
                                                </a>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </motion.article>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default Projects;
