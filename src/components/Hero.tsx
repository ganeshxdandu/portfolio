import { motion } from "motion/react";
import { ArrowUpRightIcon, SealCheckIcon } from "@phosphor-icons/react";
import PFP from "../assets/profile.jpeg";
import { heroLinks, siteConfig } from "../config/site";

const Hero = () => {
    const profileSrc = typeof PFP === "string" ? PFP : PFP.src;

    return (
        <section className="w-full" aria-label="Introduction">
            <div className="max-w-[680px] mx-auto px-5 lg:px-0 py-8 sm:py-10">
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                    className="flex flex-col sm:flex-row gap-7 sm:gap-6 items-start sm:items-center"
                >
                    {/* Profile Image with Floating Availability Badge */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.96 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.7, delay: 0.05 }}
                        className="relative w-24 h-24 sm:w-32 sm:h-32 flex-shrink-0 mb-1 sm:mb-0"
                    >
                        <div className="w-full h-full rounded-md overflow-hidden">
                            <img
                                src={profileSrc}
                                alt="Portrait of Ganesh Dandu"
                                width={128}
                                height={128}
                                fetchPriority="high"
                                decoding="async"
                                className="w-full h-full object-cover"
                            />
                        </div>

                        {/* Floating Availability Pill */}
                        <div
                            className="absolute left-1/2 -translate-x-1/2 -bottom-2.5 flex items-center gap-1.5 whitespace-nowrap px-2.5 py-0.5 rounded-full border shadow-sm"
                            style={{
                                backgroundColor: "var(--color-bg-card)",
                                borderColor: "var(--color-border-md)",
                            }}
                        >
                            <span className="relative flex h-1.5 w-1.5 flex-shrink-0" aria-hidden="true">
                                <span
                                    className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-50 motion-reduce:hidden"
                                    style={{ backgroundColor: "var(--color-green)" }}
                                />
                                <span
                                    className="relative inline-flex h-1.5 w-1.5 rounded-full"
                                    style={{ backgroundColor: "var(--color-green)" }}
                                />
                            </span>

                            <span
                                className="text-[11px] sm:text-[11.5px] leading-4 tracking-tight font-normal"
                                style={{ color: "var(--color-text-secondary)" }}
                            >
                                {siteConfig.availability}
                            </span>
                        </div>
                    </motion.div>

                    {/* Content */}
                    <div className="flex flex-col justify-center">
                        <div className="flex gap-2 items-center mb-1">
                            <motion.h1
                                initial={{ opacity: 0, y: 8 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: 0.1 }}
                                className="text-[30px] sm:text-[34px] leading-tight tracking-tighter"
                                style={{ color: "var(--color-text-primary)" }}
                            >
                                {siteConfig.name}
                            </motion.h1>

                            <motion.span
                                initial={{ opacity: 0, scale: 0 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 0.3, type: "spring", stiffness: 250 }}
                                className="inline-flex flex-shrink-0"
                                aria-hidden="true"
                            >
                                <SealCheckIcon size={23} color="#008EE7" weight="fill" />
                            </motion.span>
                        </div>

                        <p
                            className="tracking-tight text-[16px] font-normal pl-px"
                            style={{ color: "var(--color-text-secondary)" }}
                        >
                            {siteConfig.title}
                        </p>

                        <p
                            className="tracking-tight text-[14px] font-light mt-0.5 pl-px"
                            style={{ color: "var(--color-text-muted)" }}
                        >
                            {siteConfig.location}
                        </p>

                        {heroLinks.length > 0 && (
                            <div className="flex flex-wrap items-center gap-4 mt-3 pl-px">
                                {heroLinks.map((link) => (
                                    <a
                                        key={link.id}
                                        href={link.href}
                                        target={link.external ? "_blank" : undefined}
                                        rel={link.external ? "noopener noreferrer" : undefined}
                                        className="inline-flex items-center gap-1 text-[14px] tracking-tight font-light group transition-colors duration-200 hover:text-[var(--color-text-primary)] py-0.5"
                                        style={{ color: "var(--color-text-secondary)" }}
                                    >
                                        <span>{link.label}</span>
                                        <ArrowUpRightIcon
                                            size={14}
                                            aria-hidden="true"
                                            className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                        />
                                    </a>
                                ))}
                            </div>
                        )}
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
