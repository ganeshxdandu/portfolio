import type { StaticImageData } from "next/image";
import eastAriseImage from "../assets/projects/eastarise-aesthetics.webp";
import briphaImage from "../assets/projects/bripha.webp";
import lunaImage from "../assets/projects/22-luna-clinic.webp";
import aesthelloImage from "../assets/projects/aesthello-clinic.webp";

export interface ProjectItem {
    id: string;
    title: string;
    category: string;
    description: string;
    role: string;
    technologies: string[];
    liveUrl: string;
    image: StaticImageData | string | null;
    imageAlt: string;
    backgroundColor: string;
    caseStudyUrl?: string;
}

/**
 * Selected commercial client projects (order is intentional).
 * Add `technologies` only once confirmed for each project.
 * `caseStudyUrl` remains optional and hidden until case studies exist.
 */
export const projects: ProjectItem[] = [
    {
        id: "eastarise-aesthetics",
        title: "EastArise Aesthetics",
        category: "Healthcare · E-Commerce",
        description:
            "Designed and developed an aesthetic clinic website with an integrated online store, product search, category filtering, shopping cart functionality and WhatsApp automation.",
        role: "Design & Development",
        technologies: [],
        liveUrl: "https://eastariseaesthetics.com/",
        image: eastAriseImage,
        imageAlt: "Homepage preview of the EastArise Aesthetics website",
        backgroundColor: "#182B3E",
    },
    {
        id: "bripha",
        title: "BRIPHA",
        category: "Pharmaceuticals · Corporate Website",
        description:
            "Designed and developed a responsive corporate website for a pharmaceutical business, organizing company information and product offerings into a clear, easy-to-navigate experience.",
        role: "Design & Development",
        technologies: [],
        liveUrl: "https://bripha.in/",
        image: briphaImage,
        imageAlt: "Homepage preview of the BRIPHA corporate website",
        backgroundColor: "#1C555E",
    },
    {
        id: "22-luna-clinic",
        title: "22 LUNA Clinic",
        category: "Healthcare · Aesthetics",
        description:
            "Designed and developed a multi-page website for a Bengaluru-based aesthetic clinic, helping visitors explore treatments, understand skin concerns and discover the clinic's services.",
        role: "Design & Development",
        technologies: [],
        liveUrl: "https://22lunaclinic.com/",
        image: lunaImage,
        imageAlt: "Homepage preview of the 22 LUNA Clinic website",
        backgroundColor: "#C8BEB0",
    },
    {
        id: "aesthello-clinic",
        title: "Aesthello Clinic",
        category: "Healthcare · Aesthetics",
        description:
            "Designed and developed a website for an aesthetic and dermatology clinic, presenting skin, hair and aesthetic treatments with clear navigation and consultation booking.",
        role: "Design & Development",
        technologies: [],
        liveUrl: "https://aesthello.vercel.app/",
        image: aesthelloImage,
        imageAlt: "Homepage preview of the Aesthello Clinic website",
        backgroundColor: "#3C2D23",
    },
];
