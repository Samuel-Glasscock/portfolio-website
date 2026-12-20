import type { TechName } from "@/lib/tech";

export const education = {
    school: "University of Virginia",
    degree: "B.S. in Computer Science (School of Engineering), Minor in Business Commerce",
    gradDate: "May 2026",
    location: "Charlottesville, VA",
    // Both papers are deposited as one record, so the projects page links the same DOI.
    thesis: {
        label: "CS Capstone and STS Thesis",
        href: "https://doi.org/10.18130/3nz3-9f17",
    },
};

export const coursework = {
    computerScience: [
        "Software Engineering",
        "Data Structures & Algorithms",
        "Computer Systems & Organization",
        "Software Development Essentials",
        "Internet Scale Applications",
        "Cloud Computing",
        "Database Systems",
        "Machine Learning",
        "Cybersecurity",
        "Cryptocurrency",
        "Software Testing",
        "Programming Languages"
    ],
    math: [
        "Discrete Mathematics",
        "Probability",
        "Statistics",
        "Linear Algebra",
        "Single & Multivariable Calculus"
    ],
    business: [
        "Accounting",
        "Corporate Finance",
        "Personal Finance",
        "Marketing",
        "Digital Workplace Skills",
        "Deals & Negotiations"
    ],
};

export type Experience = {
    role: string;
    org: string;
    timeframe?: string;
    about: string;
};

export const experiences: Experience[] = [
    {
        role: "Associate Software Engineer",
        org: "CoStar Group (STR)",
        timeframe: "July 2026 - Present",
        about: "I develop and maintain backend services and APIs for STR within CoStar Group, supporting data-driven products used across the hospitality industry.",
    },
    {
        role: "Teaching Assistant - Software Engineering",
        org: "University of Virginia",
        timeframe: "August 2024 - May 2026",
        about: "As a Teaching Assistant for UVA's Software Engineering course (CS3240), I guided multiple teams (10-15 students) through their semester-long projects, meeting with them weekly following a Scrum methodology to provide technical guidance and resolve roadblocks. In addition to my assigned teams, I held 3 hours of office hours per week, open to any student in the class, to help them troubleshoot their code and mentor them on best practices. I also evaluated student assignments and projects, delivering feedback to improve students' understanding of the software development process.",
    },
    {
        role: "Digital Systems Intern",
        org: "CCAM - Commonwealth Center for Advanced Manufacturing",
        timeframe: "May 2025 - August 2025",
        about: "As a member of the Digital Systems team, I worked on projects at the intersection of software engineering, IoT, and advanced manufacturing, supporting process automation and Industry 5.0 initiatives. My work ranged from integrating IoT devices with backend infrastructure using Python, C#, .NET, Docker, InfluxDB, and Grafana, to developing new software modules that optimized workflows for data collection, visualization, and monitoring. I also collaborated with the Data Science team, gaining cross-functional exposure to how data engineering, analytics, and software development intersect in a R&D setting.",
    }
]

export const skills: Record<string, TechName[]> = {
    Languages: ["Python", "JavaScript", "TypeScript", "C#", "Java", "SQL"],
    Frameworks: ["Django", "Next.js", "React", ".NET"],
    DevOps: ["Docker", "Git", "GitHub", "GitLab", "GitHub Actions", "Heroku", "Vercel"],
    Data: ["PostgreSQL", "InfluxDB", "Grafana"],
};