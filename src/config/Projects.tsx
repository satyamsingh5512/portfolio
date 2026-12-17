import { mapTechnologiesToIcons } from "@/components/technologies/TechnologyMapper";
import { Project } from "@/types/project";

/**
 * Order = display order (landing page shows the first four, which are the
 * featured projects). Beyond the featured four, projects run newest first by
 * the date their GitHub repository was created.
 */
const tech = (...names: string[]) => mapTechnologiesToIcons(names);

export const projects: Project[] = [
  // ─── Featured ──────────────────────────────────────────────────────────────
  {
    title: "Real-Time Notification System",
    description:
      "Multi-channel notification platform on Kafka. Idempotent consumers, per-user preferences and quiet hours, a strategy-pattern dispatcher for email, SMS, push and WebSocket, retry topics with a dead-letter queue, and Redis pub/sub fan-out across Kubernetes pods",
    image: "/project/notification-system-preview.webp",
    link: "https://github.com/satyamsingh5512/Real-Time-Notification-System",
    technologies: tech("Java", "Spring Boot", "Kafka", "PostgreSQL", "Redis", "Kubernetes"),
    github: "https://github.com/satyamsingh5512/Real-Time-Notification-System",
    details: true,
    projectDetailsPageSlug: "/projects/real-time-notification-system",
    isWorking: true,
    featured: true,
    order: 1,
  },
  {
    title: "WebIntel AI",
    description:
      "Distributed web intelligence platform. Celery schedules Scrapy and Playwright crawls, Kafka carries raw HTML to extraction workers, and results land in PostgreSQL, Elasticsearch, Neo4j and MinIO, with a React operations console on a FastAPI + GraphQL API",
    image: "/project/webintel-cover.webp",
    link: "https://github.com/satyamsingh5512/WebIntel-AI",
    technologies: tech("Python", "FastAPI", "Kafka", "PostgreSQL", "Elasticsearch", "React"),
    github: "https://github.com/satyamsingh5512/WebIntel-AI",
    details: true,
    projectDetailsPageSlug: "/projects/webintel-ai",
    isWorking: true,
    featured: true,
    order: 2,
  },
  {
    title: "loose.ai",
    description:
      "SaaS for making real code changes to an organisation's repositories through chat with a live preview. An AI agent runs in an isolated cloud sandbox, with Simple and Pro modes, bring-your-own-key, a TypeScript SDK, a CLI and a GitHub Action",
    image: "/project/loose-ai-cover.webp",
    link: "https://github.com/satyamsingh5512/Loose.ai",
    technologies: tech("TypeScript", "React", "Node.js", "PostgreSQL", "Redis", "Prisma"),
    github: "https://github.com/satyamsingh5512/Loose.ai",
    details: true,
    projectDetailsPageSlug: "/projects/looseai",
    isWorking: false,
    featured: true,
    order: 3,
  },
  {
    title: "RefundGuard",
    description:
      "AI support agent that proposes refunds and never moves money itself. A LangGraph agent reads payment records over MCP, policy rules gate every proposal, a human approves risky ones, and a Temporal workflow executes the refund exactly once, even through worker crashes",
    image: "/project/refundguard-cover.webp",
    link: "https://github.com/satyamsingh5512/Refund-Guard",
    technologies: tech("Java", "Python", "PostgreSQL", "Docker"),
    github: "https://github.com/satyamsingh5512/Refund-Guard",
    details: true,
    projectDetailsPageSlug: "/projects/refundguard",
    isWorking: true,
    featured: true,
    order: 4,
  },

  // ─── Everything else, newest first ─────────────────────────────────────────
  {
    title: "WalletSys",
    description:
      "Digital wallet backend built around an immutable double-entry ledger. Optimistic locking prevents double spends, a transactional outbox publishes events to Kafka reliably, and an idempotency protocol makes client retries safe",
    image: "/project/walletsys-cover.webp",
    link: "https://github.com/satyamsingh5512/Ledger-Digital-Wallet",
    technologies: tech("Java", "Spring Boot", "PostgreSQL", "Redis", "Kafka", "Kubernetes"),
    github: "https://github.com/satyamsingh5512/Ledger-Digital-Wallet",
    details: true,
    projectDetailsPageSlug: "/projects/walletsys",
    isWorking: true,
    order: 5,
  },
  {
    title: "Tenant SaaS Backend",
    description:
      "Multi-tenant SaaS API in Go with tenant isolation enforced by PostgreSQL row-level security. Database-driven RBAC, rotating refresh tokens with theft detection, invitations, API keys, plan quotas and an audit log",
    image: "/project/tenant-saas-backend-cover.webp",
    link: "https://github.com/satyamsingh5512/Saas-Backend",
    technologies: tech("Go", "PostgreSQL", "Docker"),
    github: "https://github.com/satyamsingh5512/Saas-Backend",
    details: true,
    projectDetailsPageSlug: "/projects/tenant-saas-backend",
    isWorking: true,
    order: 6,
  },
  {
    title: "PayStream",
    description:
      "Event-driven payments platform of nine services. Saga orchestration with compensating transactions, CQRS, transactional outbox, a rule-based fraud service, an immutable double-entry ledger and live WebSocket notifications, with Prometheus and Grafana",
    image: "/project/paystream-cover.webp",
    link: "https://github.com/satyamsingh5512/paystream",
    technologies: tech("Java", "Spring Boot", "Kafka", "PostgreSQL", "Redis", "React"),
    github: "https://github.com/satyamsingh5512/paystream",
    details: true,
    projectDetailsPageSlug: "/projects/paystream",
    isWorking: true,
    order: 7,
  },
  {
    title: "NLPForge",
    description:
      "API-first NLP microservice. spaCy pipeline for entities and keywords, sentence embeddings and similarity, Gemini-backed summaries, and a Redis cache that holds p95 under 20 ms, with 94% test coverage",
    image: "/project/nlpforge-cover.webp",
    link: "https://github.com/satyamsingh5512/NLP-Forge",
    technologies: tech("Python", "FastAPI", "Redis", "Docker"),
    github: "https://github.com/satyamsingh5512/NLP-Forge",
    details: true,
    projectDetailsPageSlug: "/projects/nlpforge",
    isWorking: true,
    order: 8,
  },
  {
    title: "Jagah",
    description:
      "Jagah (Hindi for \"space\") is an ephemeral AWS S3 explorer that runs entirely in the browser with no backend. Credentials live only in memory, files download through short-lived presigned URLs, and the UI ships a light and dark mode",
    image:
      "https://res.cloudinary.com/dnuxivxnu/image/upload/v1778788034/portfolio/projects/tdvfdyet79onjgeka9az.jpg",
    link: "https://jagah.satym.in/",
    technologies: tech("React", "TypeScript", "AWS", "CSS"),
    github: "https://github.com/satyamsingh5512/jagah-s3",
    live: "https://jagah.satym.in/",
    details: true,
    projectDetailsPageSlug: "/projects/jagah",
    isWorking: true,
    order: 9,
  },
  {
    title: "ClickRank",
    description:
      "Learning-to-rank search platform. Redis serves candidates, an XGBoost model on ONNX re-ranks them behind a circuit breaker, and click events stream through Kafka back into the feature store. Latency figures are design targets, not measurements",
    image: "/project/clickrank-cover.webp",
    link: "https://github.com/satyamsingh5512/clickRank",
    technologies: tech("Java", "Spring Boot", "Python", "FastAPI", "Kafka", "Redis"),
    github: "https://github.com/satyamsingh5512/clickRank",
    details: true,
    projectDetailsPageSlug: "/projects/clickrank",
    isWorking: false,
    order: 10,
  },
  {
    title: "StudyBuddy",
    description:
      "Study planner for JEE, NEET and UPSC aspirants with timed daily plans, focus tracking and an Android app that blocks Shorts. Go + MongoDB API load-tested at ~610 req/s (200 concurrent, no-DB route) and ~100 req/s on MongoDB reads",
    image:
      "https://res.cloudinary.com/dnuxivxnu/image/upload/v1771770081/portfolio/project/study-buddy.jpg",
    preview: {
      src: "/project/studybuddy-screen.webp",
      url: "https://sbd.satym.in",
      width: 1280,
      height: 2844,
    },
    link: "https://sbd.satym.in",
    technologies: tech("Next.js", "TypeScript", "Go", "MongoDB", "Vercel"),
    github: "https://github.com/satyamsingh5512/studybuddy",
    live: "https://sbd.satym.in",
    details: true,
    projectDetailsPageSlug: "/projects/studybuddy",
    isWorking: true,
    order: 11,
  },
  {
    title: "VARDAx",
    description:
      "Next-generation ML-powered Web Application Firewall that detects zero-day attacks using behavioral analysis and ensemble learning models (Isolation Forest, Autoencoders, BERT). Features real-time threat visualization and explainable AI decisions.",
    image:
      "https://res.cloudinary.com/dnuxivxnu/image/upload/v1771770043/portfolio/project/vardax.jpg",
    link: "#",
    technologies: tech("Python", "PyTorch", "FastAPI", "React", "Nginx", "Docker"),
    details: true,
    projectDetailsPageSlug: "/projects/vardax",
    isWorking: false,
    order: 12,
  },
  {
    title: "RetroPaste",
    description:
      "Terminal-themed pastebin with CRT effects, phosphor glow, and 8-bit sounds. Features AI-powered code analysis for security vulnerabilities and best practices, ephemeral pastes with view limits, auto language detection, and JWT authentication",
    image:
      "https://res.cloudinary.com/dnuxivxnu/image/upload/v1771770069/portfolio/project/retro-paste.jpg",
    preview: {
      src: "/project/retropaste-screen.webp",
      url: "https://retropaste.vercel.app/",
      width: 1280,
      height: 1740,
    },
    link: "https://retropaste.vercel.app/",
    technologies: tech("Next.js", "TypeScript", "React", "MongoDB", "Vercel"),
    github: "https://github.com/satyamsingh5512/retropaste",
    live: "https://retropaste.vercel.app/",
    details: true,
    projectDetailsPageSlug: "/projects/retropaste",
    isWorking: true,
    order: 13,
  },
  {
    title: "Spotify Now Playing",
    description:
      'Glassmorphic Spotify widget with real-time "Now Playing" display. Features SWR-based polling, Framer Motion animations, rotating album art, and macOS-inspired design. Integrates Spotify Web API with secure OAuth token handling',
    image:
      "https://res.cloudinary.com/dnuxivxnu/image/upload/v1771770051/portfolio/project/spotify-client.jpg",
    preview: {
      src: "/project/spotify-screen.webp",
      url: "https://spotify-now-client.vercel.app/",
      width: 1280,
      height: 800,
    },
    link: "https://spotify-now-client.vercel.app/",
    technologies: tech("Next.js", "TypeScript", "React", "Spotify API", "Vercel"),
    github: "https://github.com/satyamsingh5512/spotify-now-client",
    live: "https://spotify-now-client.vercel.app/",
    details: true,
    projectDetailsPageSlug: "/projects/spotify-now-playing",
    isWorking: true,
    order: 14,
  },
  {
    title: "CroxShare",
    description:
      "P2P file sharing with WebRTC direct transfers, browser-native compression (85% savings on JSON), clipboard paste support, and real-time transfer analytics. Features pause/resume, sound effects, and Apple-inspired glassmorphic UI",
    image:
      "https://res.cloudinary.com/dnuxivxnu/image/upload/v1771770077/portfolio/project/crosx-share.jpg",
    preview: {
      src: "/project/croxshare-screen.webp",
      url: "https://croxshare.vercel.app/",
      width: 1280,
      height: 800,
    },
    link: "https://croxshare.vercel.app/",
    technologies: tech("Next.js", "TypeScript", "React", "WebRTC", "Vercel"),
    github: "https://github.com/satyamsingh5512/croxshare",
    live: "https://croxshare.vercel.app/",
    details: true,
    projectDetailsPageSlug: "/projects/croxshare",
    isWorking: true,
    order: 15,
  },
  {
    title: "Quizo",
    description:
      "Real-time quiz platform with anti-cheat mechanisms including tab-switch detection and copy-paste blocking. Features live leaderboards, timed sessions, admin dashboard for quiz management, and WebSocket-based score updates serving 150+ concurrent users",
    image:
      "https://res.cloudinary.com/dnuxivxnu/image/upload/v1771770060/portfolio/project/quizo.jpg",
    link: "https://quizo.live",
    technologies: tech("React", "Node.js", "Express.js", "MongoDB", "Vercel"),
    github: "https://github.com/satyamsingh5512/quizo",
    live: "https://quizo.live",
    details: true,
    // The case study file is src/data/projects/quizo.mdx. This used to point at
    // /projects/quizo-platform, which does not exist and returned a 404.
    projectDetailsPageSlug: "/projects/quizo",
    isWorking: true,
    order: 16,
  },
  {
    title: "Formlytics",
    description:
      "Google Forms–style form builder with a minimal black-and-white design. Features drag-and-drop form creation, quiz builder, response analytics with Recharts, NextAuth.js authentication, and Prisma ORM with MongoDB for scalable data storage",
    image:
      "https://res.cloudinary.com/dnuxivxnu/image/upload/v1771769873/portfolio/project/formlytics.png",
    preview: {
      src: "/project/formlytics-screen.webp",
      url: "https://formlyticx.vercel.app/",
      width: 1280,
      height: 2292,
    },
    link: "https://formlyticx.vercel.app/",
    technologies: tech("Next.js", "TypeScript", "MongoDB", "React", "Vercel"),
    live: "https://formlyticx.vercel.app/",
    details: true,
    projectDetailsPageSlug: "/projects/formlytics",
    isWorking: true,
    order: 17,
  },
  {
    title: "Ubuntu Clipboard Manager",
    description:
      "A Linux-native clipboard management application with real-time clipboard tracking, persistent history, global shortcuts, system tray integration, and privacy-first local storage, built using Electron, React, and SQLite",
    image:
      "https://res.cloudinary.com/dnuxivxnu/image/upload/v1771770046/portfolio/project/paste-bin.jpg",
    link: "#",
    technologies: tech("Electron.js", "React.js", "Tailwind CSS", "SQLite", "Linux"),
    details: true,
    projectDetailsPageSlug: "/projects/ubuntu-clipboard-manager",
    isWorking: false,
    order: 18,
  },
  {
    title: "Ride-Hailing Backend",
    description:
      "Scalable ride-hailing microservices with geospatial driver matching using PostGIS, dynamic surge pricing algorithm, event-driven architecture with Kafka for real-time updates, Redis caching, and JWT authentication",
    image:
      "https://res.cloudinary.com/dnuxivxnu/image/upload/v1771770096/portfolio/project/ride-handlin-back.jpg",
    link: "https://github.com/satyamsinghpx/ride-hailing-backend",
    technologies: tech("Spring Boot", "PostgreSQL", "Redis", "Kafka", "Docker"),
    github: "https://github.com/satyamsinghpx/ride-hailing-backend",
    details: true,
    projectDetailsPageSlug: "/projects/ride-hailing-backend",
    isWorking: true,
    order: 19,
  },
];
