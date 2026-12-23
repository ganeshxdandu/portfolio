export interface SocialLink {
    id: "github" | "linkedin" | "x" | "resume" | "email";
    label: string;
    href: string;
    external: boolean;
}

export const siteConfig = {
    name: "Ganesh Dandu",
    brandMark: "GD",
    title: "Frontend Developer & Designer",
    location: "Hyderabad, India",
    availability: "Open to Work",
    url: "https://www.ganeshx.in/",
    email: "ganeshdandu.co@gmail.com",
    calUrl: "https://cal.com/ganesh-dandu-znj6u9/book?overlayCalendar=true",
    meta: {
        title: "Ganesh Dandu — Frontend Developer & Designer",
        description:
            "Frontend developer and designer based in Hyderabad, India. Explore my work in React, Next.js, e-commerce and custom website development for businesses.",
    },
    footer: {
        description: "Frontend developer and designer based in Hyderabad, India.",
    },
    /**
     * Leave any link empty until a valid destination is confirmed.
     * Empty or invalid links are automatically hidden from the UI.
     */
    links: {
        github: "https://github.com/ganeshxdandu",
        linkedin: "https://www.linkedin.com/in/byganesh/",
        x: "https://x.com/ganeshxdandu",
        resume: "",
        email: "mailto:ganeshdandu.co@gmail.com",
    },
} as const;

export function isValidConfiguredUrl(value: string): boolean {
    const trimmed = value.trim();
    if (!trimmed) return false;
    if (trimmed.startsWith("mailto:") || trimmed.startsWith("/")) return true;
    try {
        const parsed = new URL(trimmed);
        return parsed.protocol === "https:" || parsed.protocol === "http:";
    } catch {
        return false;
    }
}

const heroLinkCandidates: SocialLink[] = [
    { id: "github", label: "GitHub", href: siteConfig.links.github, external: true },
    { id: "linkedin", label: "LinkedIn", href: siteConfig.links.linkedin, external: true },
    { id: "resume", label: "Resume", href: siteConfig.links.resume, external: true },
];

export const heroLinks: SocialLink[] = heroLinkCandidates.filter((link) =>
    isValidConfiguredUrl(link.href)
);

const footerLinkCandidates: SocialLink[] = [
    { id: "github", label: "GitHub", href: siteConfig.links.github, external: true },
    { id: "linkedin", label: "LinkedIn", href: siteConfig.links.linkedin, external: true },
    { id: "x", label: "X", href: siteConfig.links.x, external: true },
    { id: "email", label: "Email", href: siteConfig.links.email, external: false },
];

export const footerLinks: SocialLink[] = footerLinkCandidates.filter((link) =>
    isValidConfiguredUrl(link.href)
);
