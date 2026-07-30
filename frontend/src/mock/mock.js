// Real data from Bhaskar's latest resume (v4)

export const personal = {
  name: "Bhaskar A Gowda",
  firstName: "Bhaskar",
  lastName: "Gowda",
  role: "Computer Science Engineering Student",
  shortRole: "CSE Student / Developer",
  location: "Bengaluru, India",
  timezone: "Asia/Kolkata",
  email: "bhaskargowda726@gmail.com",
  phone: "+91 78927 71873",
  bio: "Computer Science student — building at the intersection of software, AI/ML and generative systems.",
  longBio: "I love turning code into useful, real-world systems — from AI-powered developer tools and RAG assistants to real-time computer vision and financial ML models. I ship projects, dig into new tech, and get excited about clean systems and thoughtful design. Outside of code I follow sports and campus culture, and I speak five languages.",
  status: "Open to internships & collaborations \u2014 2026",
  socials: [
    { label: "LinkedIn", url: "https://www.linkedin.com/in/bhaskar-a-gowda" },
    { label: "GitHub", url: "https://github.com/bhaski26" },
    { label: "LeetCode", url: "https://leetcode.com/bhaski26" },
    { label: "Email", url: "mailto:bhaskargowda726@gmail.com" },
  ],
};

export const skills = [
  { group: "Languages", items: ["Java", "Python", "C", "SQL"] },
  { group: "Concepts", items: ["Deep Learning", "Computer Vision", "NLP", "Generative AI", "Prompt Engineering", "REST APIs"] },
  { group: "Databases", items: ["MySQL", "MongoDB"] },
  { group: "Tools & Platforms", items: ["Git", "GitHub", "VS Code", "IntelliJ IDEA", "Linux", "AWS"] },
];

export const projects = [
  {
    id: "01",
    title: "CodeGanak",
    client: "Independent Product",
    year: "2026",
    role: "Founder / Engineer",
    summary:
      "An AI-powered software engineering platform that helps developers understand, analyze and navigate complex codebases \u2014 combining repository analysis, semantic code search, architecture visualization and AI-assisted code understanding.",
    tags: ["AI", "Developer Tools", "RAG"],
    image:
      "https://images.unsplash.com/photo-1720962158789-9389a4f399da?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2Mzl8MHwxfHNlYXJjaHwyfHxkYXJrJTIwVUl8ZW58MHx8fGJsYWNrfDE3NzgwNjM2NzZ8MA&ixlib=rb-4.1.0&q=85",
    href: "https://github.com/bhaski26/CodeGanak",
    external: true,
  },
  {
    id: "02",
    title: "Shop Floor SOP Assistant",
    client: "Independent Project",
    year: "2025",
    role: "AI / RAG Engineer",
    summary:
      "An AI-powered manufacturing assistant that answers operator questions strictly from user-uploaded SOPs, work instructions and safety documents \u2014 grounded retrieval with zero hallucinations.",
    tags: ["RAG", "GenAI", "Manufacturing"],
    image:
      "https://images.unsplash.com/photo-1642239817395-6cfe3bada398?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NjZ8MHwxfHNlYXJjaHw0fHwzRCUyMHdlYnxlbnwwfHx8YmxhY2t8MTc3ODA2MzY4OHww&ixlib=rb-4.1.0&q=85",
    href: "https://github.com/bhaski26/shop-floor-sop-assistant",
    external: true,
  },
  {
    id: "03",
    title: "Predictive Stock Modelling",
    client: "Academic Project",
    year: "2025",
    role: "ML / NLP Engineer",
    summary:
      "A hybrid model combining NLP, Deep Learning and FinBERT to forecast stock prices of top Indian banks with sentiment-aware accuracy on real-time financial data.",
    tags: ["NLP", "Deep Learning", "FinBERT"],
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1Mjh8MHwxfHNlYXJjaHwxfHxkYXNoYm9hcmR8ZW58MHx8fGJsYWNrfDE3NzgwNjM2NzZ8MA&ixlib=rb-4.1.0&q=85",
    href: "https://github.com/bhaski26/bank-stock-prediction-lstm-finbert",
    external: true,
  },
  {
    id: "04",
    title: "Real-time Object Detection",
    client: "Academic Project",
    year: "2024",
    role: "Computer Vision",
    summary:
      "A real-time object detection pipeline built with Python, OpenCV and YOLOv8 for fast, accurate identification and tracking of multiple objects across video streams.",
    tags: ["Python", "OpenCV", "YOLOv8"],
    image:
      "https://images.unsplash.com/photo-1614020661596-366a1afbb319?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxODl8MHwxfHNlYXJjaHw0fHxtb2JpbGUlMjBhcHB8ZW58MHx8fGJsYWNrfDE3NzgwNjM2ODh8MA&ixlib=rb-4.1.0&q=85",
    href: null,
    external: false,
  },
];

export const certifications = [
  {
    title: "Google Prompting Essentials",
    issuer: "Google",
    year: "2026",
    url: "https://coursera.org/verify/specialization/SN1EN5B5ROR4",
  },
  {
    title: "Cloud Computing Fundamentals",
    issuer: "IBM",
    year: "2026",
    url: "https://www.credly.com/badges/3cdae79e-9b0a-4ae9-9789-14f7dc2c1245/public_url",
  },
  {
    title: "Microsoft UX Design",
    issuer: "Microsoft",
    year: "2026",
    url: "https://coursera.org/verify/specialization/OAUT3QAEYLAM",
  },
  {
    title: "Google Agile Essentials",
    issuer: "Google",
    year: "2026",
    url: "https://coursera.org/verify/specialization/NSP61AURDAYV",
  },
];

export const achievements = [
  "Built CodeGanak \u2014 an AI-powered platform for understanding and navigating complex codebases.",
  "Shipped a real-time YOLOv8 + OpenCV object detection pipeline for video streams.",
  "Designed a manufacturing-grade RAG assistant grounded strictly on uploaded SOP documents.",
  "Certified across Generative AI, Cloud Computing, UX Design and Agile methodologies.",
];

export const stats = [
  { value: "04", label: "Projects shipped" },
  { value: "04", label: "Certifications" },
  { value: "05", label: "Languages spoken" },
  { value: "06", label: "Focus areas" },
];

export const languages = ["Kannada", "English", "Hindi", "Telugu", "Tamil"];
