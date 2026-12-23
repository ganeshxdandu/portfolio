import { motion } from "motion/react";
import { ArrowUpRightIcon } from "@phosphor-icons/react";
import { footerLinks, siteConfig } from "../config/site";

const Footer = () => {
    const year = new Date().getFullYear();

    return (
        <footer className="w-full">
            <div className="max-w-[680px] mx-auto px-5 lg:px-0 pt-12 pb-8">
                {/* Divider */}
                <div
                    className="w-full h-px mb-12"
                    style={{ backgroundColor: "var(--color-border)" }}
                    aria-hidden="true"
                />

                {/* Top */}
                <div className="flex flex-col sm:flex-row justify-between gap-10">
                    {/* Left */}
                    <div className="max-w-[440px]">
                        <p
                            className="text-[28px] leading-none tracking-[-0.08em] mb-3"
                            style={{ color: "var(--color-text-primary)" }}
                            aria-hidden="true"
                        >
                            {siteConfig.brandMark}
                        </p>

                        <p
                            className="text-[15px] tracking-tight leading-[1.6] font-light"
                            style={{ color: "var(--color-text-secondary)" }}
                        >
                            {siteConfig.footer.description}
                        </p>

                        {/* Availability */}
                        <div className="flex items-center gap-2 mt-5">
                            <span className="relative flex h-2 w-2" aria-hidden="true">
                                <span
                                    className="relative inline-flex h-2 w-2 rounded-full"
                                    style={{ backgroundColor: "var(--color-green)" }}
                                />
                            </span>
                            <p
                                className="text-[14px] tracking-tight font-light"
                                style={{ color: "var(--color-text-muted)" }}
                            >
                                {siteConfig.availability}
                            </p>
                        </div>
                    </div>

                    {/* Right – Social Links */}
                    {footerLinks.length > 0 && (
                        <nav aria-label="Social links" className="flex flex-col gap-3">
                            {footerLinks.map((item) => (
                                <motion.a
                                    key={item.id}
                                    href={item.href}
                                    whileHover={{ x: 2 }}
                                    transition={{ duration: 0.2 }}
                                    className="flex items-center gap-1 w-max text-[15px] tracking-tight font-light group py-0.5 rounded-sm"
                                    style={{ color: "var(--color-text-primary)" }}
                                    target={item.external ? "_blank" : undefined}
                                    rel={item.external ? "noopener noreferrer" : undefined}
                                >
                                    <span>{item.label}</span>
                                    <ArrowUpRightIcon
                                        size={14}
                                        aria-hidden="true"
                                        className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                    />
                                </motion.a>
                            ))}
                        </nav>
                    )}
                </div>

                {/* Bottom */}
                <div
                    className="mt-12 pt-6 border-t flex justify-between items-center flex-wrap gap-4"
                    style={{ borderColor: "var(--color-border)" }}
                >
                    <p
                        className="text-[14px] tracking-tight font-light"
                        style={{ color: "var(--color-text-muted)" }}
                    >
                        © {year} {siteConfig.name}
                    </p>

                    <p
                        className="text-[14px] tracking-tight font-light"
                        style={{ color: "var(--color-text-muted)" }}
                    >
                        {siteConfig.location}
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
