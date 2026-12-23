import { motion } from "motion/react";
import { services } from "../data/services";

const Services = () => {
    return (
        <section id="services" className="w-full scroll-mt-24">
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
                        What I Do
                    </h2>
                </motion.div>

                {/* Capabilities */}
                <div className="space-y-10">
                    {services.map((service, index) => (
                        <motion.div
                            key={service.title}
                            initial={{ opacity: 0, y: 16 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: "some" }}
                            transition={{
                                duration: 0.55,
                                delay: index * 0.08,
                                ease: [0.22, 1, 0.36, 1],
                            }}
                            className="grid grid-cols-[40px_1fr] gap-x-4"
                        >
                            {/* Number */}
                            <span
                                className="text-[13px] tracking-tight pt-[6px] tabular-nums"
                                style={{ color: "var(--color-text-muted)" }}
                                aria-hidden="true"
                            >
                                {service.number}
                            </span>

                            {/* Content */}
                            <div>
                                <h3
                                    className="text-[20px] sm:text-[22px] leading-snug tracking-tight mb-2.5"
                                    style={{ color: "var(--color-text-primary)" }}
                                >
                                    {service.title}
                                </h3>

                                <p
                                    className="text-[16px] leading-[1.7] tracking-tight max-w-[60ch]"
                                    style={{ color: "var(--color-text-secondary)" }}
                                >
                                    {service.description}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
