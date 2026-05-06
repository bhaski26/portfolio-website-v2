// Mock data for portfolio - replace with real data when integrating backend

export const personal = {
  name: "Kai Mercer",
  firstName: "Kai",
  lastName: "Mercer",
  role: "Software Engineer & Designer",
  shortRole: "Designer / Developer",
  location: "Berlin, Germany",
  timezone: "Europe/Berlin",
  email: "hello@kaimercer.dev",
  bio: "I craft digital experiences at the intersection of engineering and design — building products that feel as good as they look. Currently freelancing for design-led startups.",
  longBio: "For the last seven years I've been shipping software with a designer's obsession for detail and an engineer's love for systems. I've worked with venture-backed startups, indie founders and creative studios across Europe and the US — turning ambiguous ideas into production-ready interfaces. When I'm not in front of a screen you'll find me in a darkroom, on a bike, or hunting for the perfect espresso.",
  status: "Available for select projects — Q3 2025",
  socials: [
    { label: "GitHub", url: "https://github.com" },
    { label: "LinkedIn", url: "https://linkedin.com" },
    { label: "Read.cv", url: "https://read.cv" },
    { label: "X / Twitter", url: "https://x.com" },
  ],
};

export const skills = [
  { group: "Engineering", items: ["TypeScript", "React", "Next.js", "Node.js", "Python", "FastAPI", "PostgreSQL", "GraphQL"] },
  { group: "Design", items: ["Figma", "Framer", "Webflow", "After Effects", "Blender", "Rive"] },
  { group: "Motion & 3D", items: ["Framer Motion", "GSAP", "Three.js", "WebGL", "Lottie"] },
  { group: "Tooling", items: ["Vercel", "Docker", "Linear", "Notion", "Storybook", "Playwright"] },
];

export const projects = [
  {
    id: "01",
    title: "Helix Analytics",
    client: "Helix Labs",
    year: "2025",
    role: "Lead Design Engineer",
    summary: "A real-time analytics platform built for product teams who care about typography.",
    tags: ["SaaS", "Dashboard", "Design System"],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1Mjh8MHwxfHNlYXJjaHwxfHxkYXNoYm9hcmR8ZW58MHx8fGJsYWNrfDE3NzgwNjM2NzZ8MA&ixlib=rb-4.1.0&q=85",
    href: "#",
  },
  {
    id: "02",
    title: "Nocturne OS",
    client: "Independent",
    year: "2024",
    role: "Designer & Engineer",
    summary: "A keyboard-first interface system for creative professionals working after dark.",
    tags: ["Product", "OS", "Interaction"],
    image: "https://images.unsplash.com/photo-1720962158789-9389a4f399da?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2Mzl8MHwxfHNlYXJjaHwyfHxkYXJrJTIwVUl8ZW58MHx8fGJsYWNrfDE3NzgwNjM2NzZ8MA&ixlib=rb-4.1.0&q=85",
    href: "#",
  },
  {
    id: "03",
    title: "Resonance",
    client: "Studio Drift",
    year: "2024",
    role: "Creative Developer",
    summary: "Generative audio-reactive site built with WebGL shaders and the Web Audio API.",
    tags: ["WebGL", "Generative", "Audio"],
    image: "https://images.unsplash.com/photo-1720962158858-5fb16991d2b8?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2Mzl8MHwxfHNlYXJjaHwzfHxkYXJrJTIwVUl8ZW58MHx8fGJsYWNrfDE3NzgwNjM2NzZ8MA&ixlib=rb-4.1.0&q=85",
    href: "#",
  },
  {
    id: "04",
    title: "After Hours",
    client: "Field Magazine",
    year: "2023",
    role: "Art Direction & Build",
    summary: "An editorial microsite chronicling the architecture of nightlife in seven cities.",
    tags: ["Editorial", "Storytelling"],
    image: "https://images.unsplash.com/photo-1649061658110-b239d2cd1a51?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzB8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGRpZ2l0YWx8ZW58MHx8fGJsYWNrfDE3NzgwNjM2NzZ8MA&ixlib=rb-4.1.0&q=85",
    href: "#",
  },
  {
    id: "05",
    title: "Loop Wallet",
    client: "Loop Inc.",
    year: "2023",
    role: "Product Designer",
    summary: "A privacy-first mobile wallet with a focus on intentional spending and tactile motion.",
    tags: ["Mobile", "Fintech", "Motion"],
    image: "https://images.unsplash.com/photo-1614020661596-366a1afbb319?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxODl8MHwxfHNlYXJjaHw0fHxtb2JpbGUlMjBhcHB8ZW58MHx8fGJsYWNrfDE3NzgwNjM2ODh8MA&ixlib=rb-4.1.0&q=85",
    href: "#",
  },
  {
    id: "06",
    title: "Atlas 3D",
    client: "Atlas Studio",
    year: "2022",
    role: "Creative Engineer",
    summary: "An interactive 3D portfolio engine that lets studios sculpt their narrative in space.",
    tags: ["Three.js", "R3F", "Tooling"],
    image: "https://images.unsplash.com/photo-1642239817395-6cfe3bada398?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NjZ8MHwxfHNlYXJjaHw0fHwzRCUyMHdlYnxlbnwwfHx8YmxhY2t8MTc3ODA2MzY4OHww&ixlib=rb-4.1.0&q=85",
    href: "#",
  },
];

export const experience = [
  { year: "2024 — Now", role: "Independent Design Engineer", company: "Freelance", note: "Partnering with seed-to-Series-B teams on product, brand and motion." },
  { year: "2022 — 2024", role: "Senior Product Engineer", company: "Helix Labs", note: "Led the design system, motion language and core dashboard surface." },
  { year: "2020 — 2022", role: "Design Engineer", company: "North Studio", note: "Shipped award-winning sites for Nike, Bose and Vitra." },
  { year: "2018 — 2020", role: "Frontend Developer", company: "Field & Co.", note: "Editorial publishing, custom CMS work and obsessive typography." },
];

export const testimonials = [
  {
    quote: "Kai is the rare engineer who can hold a Figma file and a webpack config with equal grace. The bar lifts whenever he ships.",
    name: "Marta Lindqvist",
    title: "Head of Design, Helix Labs",
  },
  {
    quote: "He treats motion like a writer treats punctuation — quietly, precisely, and only when it earns its place.",
    name: "Jonah Park",
    title: "Founder, Studio Drift",
  },
  {
    quote: "Working with Kai felt like adding three senior people to the team. Twice the speed, half the meetings.",
    name: "Sara Okafor",
    title: "CTO, Loop Inc.",
  },
];

export const stats = [
  { value: "7+", label: "Years shipping" },
  { value: "40+", label: "Projects delivered" },
  { value: "12", label: "Countries collaborated from" },
  { value: "03", label: "Awwwards SOTD" },
];
