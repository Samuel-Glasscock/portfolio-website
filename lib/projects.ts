import { education } from "@/lib/profile";
import type { TechName } from "@/lib/tech";

export type ProjectStatus = "Deployed" | "Completed" | "In Progress" | "Archived";

export type Project = {
    id: string;
    title: string;
    summary: string;
    timeSpan?: string;
    tech?: TechName[];
    featured: boolean;
    /** Shown first, in a highlighted band. Keep it to the one or two projects that matter most. */
    pinned?: boolean;
    repo?: string;
    /** Link to a written paper or report about the project (e.g. a DOI). */
    paper?: string;
    status: ProjectStatus;
};

export const projects: Project[] = [
    {
        id: "cs-capstone-system-design-simulator",
        title: "System Design Simulator",
        summary: "My CS Capstone: a turn-based web app for learning system design. Each decision triggers events, updates a live metrics panel and redraws the architecture diagram.",
        timeSpan: "January - May 2026",
        tech: ["TypeScript", "React", "Express", "MongoDB", "Docker", "GitHub Actions"],
        featured: true,
        pinned: true,
        repo: "https://github.com/Samuel-Glasscock/system-design-simulator",
        paper: education.thesis.href,
        status: "Completed",
    },
    {
        id: "sts-thesis-citydao-governance",
        title: "Governance in DAOs: A Case Study of CityDAO",
        summary: "My STS Thesis: an Actor-Network Theory case study of CityDAO, tracing governance power to multi-sig wallets, registered legal agents and DAO-specific legislation.",
        timeSpan: "September 2025 - May 2026",
        featured: true,
        pinned: true,
        paper: education.thesis.href,
        status: "Completed",
    },
    {
        id: "UVA-honor_reporting",
        title: "UVA Honor Code Reporting App",
        summary: "A form-based flow for student to report UVA Honor code violations.",
        timeSpan: "February - May 2024",
        tech: ["Django", "Bootstrap", "PostgreSQL", "Google Login", "AWS S3"],
        featured: true,
        repo: "https://github.com/Samuel-Glasscock/Hoos-Reporting-Honor",
        status: "Completed",
    },
    {
        id: "band-collab",
        title: "Band Collaboration Tool",
        summary: "An all-around collaboration system for bands to come to one place to view gigs/practices, vote on songs, and download setlists to their provider of choice.",
        timeSpan: "July 2025 - Present",
        tech: ["Django", "Bootstrap",],
        featured: false,
        repo: "https://github.com/Samuel-Glasscock/Bandstage",
        status: "In Progress",
    },
    {
        id: "babylon-micro-farms-chatbot",
        title: "Babylon Micro-Farms Chatbot",
        summary: "A custom customer service chatbot built to be integrated into Babylon Micro-Farm's website.",
        timeSpan: "January 2024",
        tech: ["React", "OpenAI Assistants API",],
        featured: true,
        repo:"https://github.com/Samuel-Glasscock/babylon-microfarms-chatbot",
        status: "Completed",
    },
    {
        id: "iot-data-visualization",
        title: "IoT Data Collection and Visualization",
        summary: "Capturing data through an edge to end data flow project. Capturing data via a BMP581 environmental data sensor into an Odroid-C2 and relaying that data over Modbus to a PLC and to an InfluxDB to be visualized via Grafana.",
        timeSpan: "July 2025",
        tech: [],
        featured: false,
        repo: "",
        status: "Completed",
    },
    {
        id: "spotify-playlist-automation",
        title: "Spotify Playlist Automation",
        summary: "Automating band setlist song choice voting using google sheets and spotipy.",
        timeSpan: "March 2024",
        tech: ["Python",],
        featured: false,
        repo: "https://github.com/Samuel-Glasscock/Spotify-Playlist-Automation",
        status: "Archived",
    },
];

/** Pinned projects first; everything else keeps the order it is listed in above. */
function pinnedFirst(list: Project[]): Project[] {
    return [...list.filter(p => p.pinned), ...list.filter(p => !p.pinned)];
}

export function getAllProjects(): Project[] {
    return pinnedFirst(projects);
}

export function getFeaturedProjects(): Project[] {
    return pinnedFirst(projects.filter(p => p.featured));
}