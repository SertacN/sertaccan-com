export interface Tech {
    name: string;
    category: "Frontend" | "Backend" | "DevOps" | "Database" | "Mobile";
    level: "beginner" | "intermediate" | "advanced";
}

export const techstack: Tech[] = [
    // Frontend
    { name: "TypeScript", category: "Frontend", level: "advanced" },
    { name: "NextJS", category: "Frontend", level: "advanced" },
    { name: "Angular", category: "Frontend", level: "beginner" },
    { name: "SvelteKit", category: "Frontend", level: "intermediate" },
    { name: "HTML/CSS", category: "Frontend", level: "advanced" },

    // Backend
    { name: "ASP.NET Core", category: "Backend", level: "advanced" },
    { name: "Node.js", category: "Backend", level: "advanced" },
    { name: "NestJS", category: "Backend", level: "advanced" },
    { name: "ExpressJS", category: "Backend", level: "advanced" },
    { name: "Prisma", category: "Backend", level: "intermediate" },
    { name: "Drizzle", category: "Backend", level: "advanced" },

    // Database
    { name: "PostgreSQL", category: "Database", level: "advanced" },
    { name: "MSSQL", category: "Database", level: "advanced" },
    { name: "Redis", category: "Database", level: "intermediate" },

    // DevOps
    { name: "Docker", category: "DevOps", level: "advanced" },
    { name: "GitHub Actions", category: "DevOps", level: "intermediate" },
    { name: "Traefik", category: "DevOps", level: "intermediate" },

    // Mobile
    { name: "React Native Expo", category: "Mobile", level: "intermediate" },
];
