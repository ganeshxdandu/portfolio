import { motion } from "motion/react";
import { ArrowUpRightIcon } from "@phosphor-icons/react";
import { siteConfig } from "../config/site";

const Contact = () => {
    return (
        <section id="contact" className="w-full scroll-mt-24">
            <div className="max-w-[680px] mx-auto py-12 px-5 lg:px-0">
                {/* Heading */}
                <motion.div
                    initial={{ opacity: 0, x: -8 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{ duration: 0.5 }}
                    className="flex items-center gap-3 mb-8"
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
                        Let&apos;s Work Together
                    </h2>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{ duration: 0.6 }}
                >
                    <h3
                        className="text-[20px] sm:text-[22px] tracking-tight font-normal mb-3"
                        style={{ color: "var(--color-text-primary)" }}
                    >
                        Let&apos;s talk.
                    </h3>

                    <p
                        className="text-[16px] leading-[1.7] tracking-tight font-light max-w-[60ch] mb-12"
                        style={{ color: "var(--color-text-secondary)" }}
                    >
                        I&apos;m open to full-time frontend development roles, freelance projects and collaborations. If you&apos;re building something interesting or looking for someone to join your team, I&apos;d love to hear from you.
                    </p>

                    {/* Contact Links */}
                    <div className="space-y-8">
                        <motion.a
                            whileHover={{ x: 2 }}
                            transition={{ duration: 0.2 }}
                            href={siteConfig.links.email}
                            className="flex items-start justify-between gap-4 border-b pb-4 group rounded-sm"
                            style={{ borderColor: "var(--color-border)" }}
                        >
                            <div className="min-w-0">
                                <p
                                    className="text-[14px] tracking-tight font-light mb-1"
                                    style={{ color: "var(--color-text-muted)" }}
                                >
                                    Email
                                </p>
                                <p
                                    className="text-[19px] sm:text-[20px] tracking-tight font-normal break-words"
                                    style={{ color: "var(--color-text-primary)" }}
                                >
                                    {siteConfig.email}
                                </p>
                            </div>

                            <ArrowUpRightIcon
                                size={18}
                                aria-hidden="true"
                                className="flex-shrink-0 mt-1 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                style={{ color: "var(--color-text-muted)" }}
                            />
                        </motion.a>

                        <motion.a
                            whileHover={{ x: 2 }}
                            transition={{ duration: 0.2 }}
                            href={siteConfig.calUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-start justify-between gap-4 border-b pb-4 group rounded-sm"
                            style={{ borderColor: "var(--color-border)" }}
                        >
                            <div>
                                <p
                                    className="text-[14px] tracking-tight font-light mb-1"
                                    style={{ color: "var(--color-text-muted)" }}
                                >
                                    Book a Call
                                </p>
                                <p
                                    className="text-[19px] sm:text-[20px] tracking-tight font-normal"
                                    style={{ color: "var(--color-text-primary)" }}
                                >
                                    30-minute introduction
                                </p>
                            </div>

                            <ArrowUpRightIcon
                                size={18}
                                aria-hidden="true"
                                className="flex-shrink-0 mt-1 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                style={{ color: "var(--color-text-muted)" }}
                            />
                        </motion.a>
                    </div>

                    <p
                        className="mt-10 text-[14px] tracking-tight font-light"
                        style={{ color: "var(--color-text-muted)" }}
                    >
                        Usually responds within 24 hours.
                    </p>
                </motion.div>
            </div>
        </section>
    );
};

export default Contact;
