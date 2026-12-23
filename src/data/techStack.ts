export interface TechCategory {
    id: string;
    label: string;
    items: string[];
}

export const techStack: TechCategory[] = [
    {
        id: "languages",
        label: "Languages",
        items: ["JavaScript", "HTML5", "CSS3"],
    },
    {
        id: "frontend",
        label: "Frontend",
        items: ["React", "Next.js", "Tailwind CSS", "Motion", "shadcn/ui"],
    },
    {
        id: "design",
        label: "Design",
        items: ["Figma"],
    },
    {
        id: "tools-deployment",
        label: "Tools & Deployment",
        items: ["Git", "GitHub", "Vite", "Vercel", "Cloudflare"],
    },
];
