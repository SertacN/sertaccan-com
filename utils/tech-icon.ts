import {
    siSvelte,
    siTypescript,
    siJavascript,
    siTailwindcss,
    siPostgresql,
    siPrisma,
    siDocker,
    siNextdotjs,
    siNodedotjs,
    siGithubactions,
    siNginx,
    siRedis,
    siDrizzle,
    siAngular,
    siNestjs,
    siTraefikproxy,
    siExpo,
    siHtml5,
    siExpress,
    siPython,
    siRabbitmq,
    siDotnet,
    siScalar,
    siOpenapiinitiative,
    siFirebase,
    siJsonwebtokens,
} from "simple-icons";
import { bullmqIcon, csharpIcon, mssqlIcon, type TechIcon } from "./custom-tech-icons";

const ICON_MAP: Record<string, TechIcon> = {
    sveltekit: siSvelte,
    typescript: siTypescript,
    javascript: siJavascript,
    tailwindcss: siTailwindcss,
    postgresql: siPostgresql,
    prisma: siPrisma,
    docker: siDocker,
    nextjs: siNextdotjs,
    "node.js": siNodedotjs,
    redis: siRedis,
    nginx: siNginx,
    drizzle: siDrizzle,
    angular: siAngular,
    nestjs: siNestjs,
    traefik: siTraefikproxy,
    "github actions": siGithubactions,
    expo: siExpo,
    "react native expo": siExpo,
    "html/css": siHtml5,
    expressjs: siExpress,
    python: siPython,
    rabbitmq: siRabbitmq,
    bullmq: bullmqIcon,
    "c#": csharpIcon,
    "asp.net core": siDotnet,
    mssql: mssqlIcon,
    ".net": siDotnet,
    scalar: siScalar,
    openapi: siOpenapiinitiative,
    firebase: siFirebase,
    jwt: siJsonwebtokens,
};

const DARK_COLOR_OVERRIDES: Record<string, string> = {
    angular: "DD0031",
    expo: "FFFFFF",
    "github actions": "FFFFFF",
    nextjs: "FFFFFF",
    expressjs: "FFFFFF",
    scalar: "FFFFFF",
    jwt: "FFFFFF",
};

export function getTechIcon(name: string): TechIcon | null {
    const key = name.toLowerCase();
    const icon = ICON_MAP[key];
    if (!icon) return null;

    const override = DARK_COLOR_OVERRIDES[key];
    if (override) return { ...icon, hex: override };
    return icon;
}
