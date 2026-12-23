import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

export const TechIcon = ({ name, className = "w-[18px] h-[18px] flex-shrink-0" }: { name: string; className?: string }) => {
    const props: IconProps = {
        className,
        viewBox: "0 0 24 24",
        fill: "currentColor",
        "aria-hidden": true,
    };

    switch (name) {
        case "JavaScript":
            return (
                <svg {...props}>
                    <path d="M2 2h20v20H2V2zm10.8 16.5c.3.6 1 1.1 2.2 1.1 1.3 0 2.2-.7 2.2-1.8 0-1.1-.7-1.6-2-2.2l-.7-.3c-1.2-.5-1.9-1.2-1.9-2.5 0-1.3 1-2.3 2.6-2.3 1.1 0 1.9.4 2.5 1.3l-1.3.9c-.3-.5-.7-.7-1.2-.7-.6 0-.9.3-.9.7 0 .5.3.7 1.1 1.1l.7.3c1.5.6 2.3 1.3 2.3 2.8 0 1.6-1.3 2.5-3 2.5-1.7 0-2.8-.8-3.3-1.9l1.2-1zm-4.5.1c.2.4.5.8 1.1.8.5 0 .9-.2.9-1V10.6H12v7.8c0 1.8-1 2.6-2.5 2.6-1.3 0-2.1-.7-2.5-1.5l1.3-.9z" />
                </svg>
            );
        case "HTML5":
            return (
                <svg {...props}>
                    <path d="M3 2l1.6 18L12 22l7.4-2L21 2H3zm14.4 5.9H8.8l.2 2.2h8.2l-.6 6.9-4.6 1.3-4.6-1.3-.3-3.5h2.2l.2 1.8 2.5.7 2.5-.7.3-3H6.9l-.6-6.6h11.3l-.2 2.2z" />
                </svg>
            );
        case "CSS3":
            return (
                <svg {...props}>
                    <path d="M3 2l1.6 18L12 22l7.4-2L21 2H3zm14.5 5.9l-.8 9.1L12 18.3 7.3 17l-.3-3.6h2.2l.2 1.9 2.6.7 2.6-.7.3-3.1H6.8l-.2-2.2h8.5l.2-2.1H6.4L6.2 5.7h11.5l-.2 2.2z" />
                </svg>
            );
        case "React":
            return (
                <svg {...props} fill="none" stroke="currentColor" strokeWidth="1.6">
                    <circle cx="12" cy="12" r="2.1" fill="currentColor" stroke="none" />
                    <ellipse cx="12" cy="12" rx="10" ry="3.8" />
                    <ellipse cx="12" cy="12" rx="10" ry="3.8" transform="rotate(60 12 12)" />
                    <ellipse cx="12" cy="12" rx="10" ry="3.8" transform="rotate(120 12 12)" />
                </svg>
            );
        case "Next.js":
            return (
                <svg {...props}>
                    <path d="M12 2a10 10 0 100 20 10 10 0 000-20zm3.7 13.7L9.6 7.8v8.4H8.2V6.6h1.5l6.8 8.9-.8.2zm-.1-5.1V6.6h1.4v4h-1.4z" />
                </svg>
            );
        case "Tailwind CSS":
            return (
                <svg {...props}>
                    <path d="M12 6c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.7 1.9 1.3 1 1 2.1 2.2 4.6 2.2 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.7-1.9-1.3C15.6 7.2 14.5 6 12 6zM7 12c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.7 1.9 1.3 1 1 2.1 2.2 4.6 2.2 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.7-1.9-1.3-1-1-2.1-2.2-4.6-2.2z" />
                </svg>
            );
        case "Motion":
            return (
                <svg {...props}>
                    <path d="M4.2 18L8.4 6h3.2L7.4 18H4.2zm5.6 0L14 6h3.2L13 18H9.8zm6.4 0a1.8 1.8 0 110-3.6 1.8 1.8 0 010 3.6z" />
                </svg>
            );
        case "shadcn/ui":
            return (
                <svg {...props} fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round">
                    <line x1="19" y1="12" x2="12" y2="19" />
                    <line x1="18" y1="5" x2="5" y2="18" />
                </svg>
            );
        case "Figma":
            return (
                <svg {...props} fill="none" stroke="currentColor" strokeWidth="1.6">
                    <path d="M9 2.5h3v6H9a3 3 0 010-6z" />
                    <path d="M12 2.5h3a3 3 0 010 6h-3v-6z" />
                    <path d="M9 8.5h3v6H9a3 3 0 010-6z" />
                    <circle cx="15" cy="11.5" r="3" />
                    <path d="M9 14.5h3v3a3 3 0 11-3-3z" />
                </svg>
            );
        case "Git":
            return (
                <svg {...props}>
                    <path d="M21.6 11.2L12.8 2.4a1.2 1.2 0 00-1.6 0L9.3 4.3l2.3 2.3a1.4 1.4 0 011.8 1.8l2.2 2.2a1.4 1.4 0 11-.8.8l-2.1-2.1v5.4a1.4 1.4 0 11-1.2 0V9.2a1.4 1.4 0 01-.8-1.9L8.4 5.2 2.4 11.2a1.2 1.2 0 000 1.6l8.8 8.8a1.2 1.2 0 001.6 0l8.8-8.8a1.2 1.2 0 000-1.6z" />
                </svg>
            );
        case "GitHub":
            return (
                <svg {...props}>
                    <path d="M12 2a10 10 0 00-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.08.63-1.33-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.5 9.5 0 015 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10 10 0 0012 2z" />
                </svg>
            );
        case "Vite":
            return (
                <svg {...props}>
                    <path d="M21.4 4.2l-8.9 16a.6.6 0 01-1 0L2.6 4.2a.6.6 0 01.6-.9l8.8 1.6a.6.6 0 00.2 0L20.8 3.3a.6.6 0 01.6.9zM15.8 3.5l-5.7 1.1a.3.3 0 00-.2.3l-.3 5.8a.3.3 0 00.4.3l1.6-.4a.3.3 0 01.4.3l-.5 2.4a.3.3 0 00.4.3l1-.3a.3.3 0 01.4.3l-.7 3.7a.2.2 0 00.4.2l.2-.3 4.3-8.6a.3.3 0 00-.3-.4l-1.6.3a.3.3 0 01-.3-.4l1.1-3.9a.3.3 0 00-.6-.4z" />
                </svg>
            );
        case "Vercel":
            return (
                <svg {...props}>
                    <path d="M12 3l10 17.3H2L12 3z" />
                </svg>
            );
        case "Cloudflare":
            return (
                <svg {...props}>
                    <path d="M16.5 16.5H6.1a3.1 3.1 0 01-.5-6.1A4.7 4.7 0 0114.4 9a3.5 3.5 0 013.6 2.7 2.4 2.4 0 01-.5 4.8h-1zm2.8-4.1c-.1 0-.2 0-.3 0a3.3 3.3 0 00-.2-.6 2.8 2.8 0 013.2 2.7c0 .8-.3 1.5-.9 2h-1.8a1.9 1.9 0 00.2-.9c0-1.1-.8-2-1.8-2.2l1.6-1z" />
                </svg>
            );
        default:
            return null;
    }
};
