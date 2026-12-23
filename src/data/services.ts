export interface ServiceItem {
    number: string;
    title: string;
    description: string;
}

export const services: ServiceItem[] = [
    {
        number: "01",
        title: "Frontend Development",
        description:
            "I build responsive interfaces using React, Next.js and JavaScript, with a focus on reusable components, performance and maintainable code.",
    },
    {
        number: "02",
        title: "UI/UX Design",
        description:
            "I design interfaces in Figma, working through information architecture, user flows, visual hierarchy and interactions before translating them into code.",
    },
    {
        number: "03",
        title: "Integrations & Deployment",
        description:
            "I integrate frontend interfaces with APIs and third-party services, and handle deployment, domain configuration and ongoing website updates.",
    },
];
