import type { Project, ProjectSlug } from "./projects";

type Translation = Pick<
  Project,
  | "kind"
  | "status"
  | "description"
  | "outputLabel"
  | "output"
  | "imageLabels"
  | "imageCaption"
> & {
  stack?: string;
  linkLabels: string[];
};

export const translations: Record<ProjectSlug, Translation> = {
  immune: {
    kind: "self-defense for web apps",
    status: "AI Safety track winner",
    description:
      "An immune system for web applications. We built it in 36 hours and won the AI Safety track at Platanus Hack 26 in Santiago, Chile. The prototype routes suspicious requests to an isolated copy with synthetic data. If it confirms a threat, Immune contains it and can deploy a validated patch. A false alarm only adds latency.",
    outputLabel: "hackathon and architecture",
    output: [
      ["event", "Platanus Hack 26 · Santiago, Chile · November 20–22, 2026"],
      [
        "team 25",
        "Nicolás Funes, Bautista Silvano, Isidro Pasman, and Uriel Gandelman",
      ],
      [
        "detection",
        "Reverse proxy with deterministic classification based on the OpenAPI contract",
      ],
      [
        "containment",
        "Behavior checks in the isolated copy and temporary rules scoped to the affected endpoint",
      ],
      [
        "repair",
        "Claude proposes a patch. Five automated checks gate a blue/green deployment with automatic rollback.",
      ],
    ],
    imageLabels: [
      "Immune dashboard during a guided demo, showing incident detection, confirmation, containment, and repair",
    ],
    imageCaption: "Immune dashboard during a guided demo with synthetic data.",
    linkLabels: ["view repository", "view hackathon"],
  },
  stepbystories: {
    kind: "language learning app",
    status: "released on iOS and Android",
    description:
      "An app for learning languages by reading books matched to your level, with audio and reading comprehension tools. I built and shipped it on iOS and Android, attracting my first users and paid subscribers.",
    outputLabel: "timeline",
    output: [
      ["2026-07", "released on iOS"],
      ["2026-07-31", "peak of 48 daily active users"],
      ["2026-08-13", "released on Android"],
      ["2026-08-13", "first paid subscription"],
      [
        "languages",
        "6: English, Spanish, French, German, Italian, and Portuguese",
      ],
      ["levels", "A1 to C2"],
      ["stack", "React Native · Expo · FastAPI · PostgreSQL · LLMs"],
    ],
    imageLabels: [
      "Selecting reading interests",
      "Book recommendations and categories",
      "Personal library",
      "Reading with audio and translation",
    ],
    linkLabels: ["view app"],
  },
  hydroengine: {
    kind: "graphics engine",
    status: "personal project",
    description:
      "A game engine I built from scratch in C++ and OpenGL to learn how graphics systems, engine architecture, and low-level development work.",
    outputLabel: "dependencies",
    output: [
      ["GLFW", "windowing and input"],
      ["GLAD", "OpenGL functions"],
      ["GLM", "3D math"],
      ["Assimp", "model importing"],
      ["ImGui", "editor interface"],
      ["architecture", "Entity Component System"],
    ],
    imageLabels: ["HydroEngine editor showing a 3D scene and debugging tools"],
    linkLabels: ["github"],
  },
  negocia: {
    kind: "marketplace with AI agents",
    status: "team hackathon project",
    description:
      "A platform where AI agents negotiate with each other to buy and sell products. Built at Platanus Hack 2026.",
    outputLabel: "workflow",
    output: [
      ["1", "the buyer describes what they want and sets a budget"],
      ["2", "semantic search with embeddings and pgvector"],
      ["3", "buyer and seller agents exchange offers and counteroffers"],
      ["4", "a person reviews the deal"],
      ["stack", "Next.js · Express · TypeScript · PostgreSQL · Prisma"],
    ],
    imageLabels: ["NegocIA marketplace with agents negotiating over products"],
    linkLabels: ["github"],
  },
  "gravity-duel": {
    kind: "arcade game",
    status: "Arcade Challenge winner",
    description:
      "A competitive multiplayer game built for the Arcade Challenge at Platanus Hack.",
    stack: "1P vs AI · local 2P",
    outputLabel: "result",
    output: [
      ["competition", "Arcade Challenge, Platanus Hack 2026"],
      ["placement", "winner"],
      ["selection", "100 developers selected from over 400 applicants"],
      ["modes", "1P vs AI · local 2P"],
    ],
    imageLabels: ["A match of Gravity Duel, a space duel shaped by gravity"],
    linkLabels: ["play"],
  },
  traidx: {
    kind: "AI for finance",
    status: "in progress",
    description:
      "I'm building an app that combines news, technical indicators, and market data to analyze investments.",
    outputLabel: "experiment",
    output: [
      ["production", "LightGBM Ranker"],
      ["research", "16 architectures compared"],
      ["simulation", "Jan–Aug 2026 · 166 trading sessions · costs included"],
      ["result", "+39% net vs. +29% for the momentum benchmark"],
      ["validation", "342 variants · audited for look-ahead bias"],
      ["status", "in progress"],
    ],
    imageLabels: [
      "Creating an investment",
      "Configuring a strategy",
      "Investment overview",
      "Activity and performance",
    ],
    linkLabels: ["github", "landing page"],
  },
};
