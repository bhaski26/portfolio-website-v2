// Real data from Bhaskar's resume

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
  bio: "B.Tech Computer Science student at Dayananda Sagar University, building things at the intersection of software, machine learning and computer vision.",
  longBio: "I'm an undergrad CSE student passionate about turning code into useful, real-world systems — from healthcare databases to real-time computer vision and financial ML models. I love shipping projects, learning relentlessly, and collaborating with people who care about craft. Outside of code I follow sports, fitness and campus culture, and I speak five languages.",
  status: "Open to internships & collaborations \u2014 2026",
  socials: [
    { label: "LinkedIn", url: "https://www.linkedin.com/in/bhaskar-a-gowda" },
    { label: "GitHub", url: "https://github.com" },
    { label: "Email", url: "mailto:bhaskargowda726@gmail.com" },
    { label: "Phone", url: "tel:+917892771873" },
  ],
};

export const skills = [
  { group: "Languages", items: ["Python", "Java", "C"] },
  { group: "Frameworks", items: ["Django", "TensorFlow", "OpenCV"] },
  { group: "Databases", items: ["MySQL", "MongoDB"] },
  { group: "Tools", items: ["GitHub", "VS Code", "IntelliJ", "MATLAB", "Power BI"] },
];

export const projects = [
  {
    id: "01",
    title: "Predictive Stock Modelling",
    client: "Academic Project",
    year: "2025",
    role: "ML / NLP Engineer",
    summary:
      "A hybrid model combining NLP, Deep Learning and FinBERT to forecast stock prices of top Indian banks with sentiment-aware accuracy.",
    tags: ["NLP", "Deep Learning", "FinBERT"],
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1Mjh8MHwxfHNlYXJjaHwxfHxkYXNoYm9hcmR8ZW58MHx8fGJsYWNrfDE3NzgwNjM2NzZ8MA&ixlib=rb-4.1.0&q=85",
    href: "#",
  },
  {
    id: "02",
    title: "Real-time Object Detection",
    client: "Computer Vision Lab",
    year: "2025",
    role: "Computer Vision",
    summary:
      "A real-time object detection system using OpenCV and YOLO for fast, accurate identification and tracking of multiple objects.",
    tags: ["OpenCV", "YOLO", "Python"],
    image:
      "https://images.unsplash.com/photo-1642239817395-6cfe3bada398?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NjZ8MHwxfHNlYXJjaHw0fHwzRCUyMHdlYnxlbnwwfHx8YmxhY2t8MTc3ODA2MzY4OHww&ixlib=rb-4.1.0&q=85",
    href: "#",
  },
  {
    id: "03",
    title: "Fall Detection System",
    client: "Independent",
    year: "2024",
    role: "ML / Healthcare",
    summary:
      "A real-time fall detection system for the elderly and differently abled, built with computer vision and MediaPipe to support safer independent living.",
    tags: ["MediaPipe", "CV", "Healthcare"],
    image:
      "https://images.unsplash.com/photo-1614020661596-366a1afbb319?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxODl8MHwxfHNlYXJjaHw0fHxtb2JpbGUlMjBhcHB8ZW58MHx8fGJsYWNrfDE3NzgwNjM2ODh8MA&ixlib=rb-4.1.0&q=85",
    href: "#",
  },
  {
    id: "04",
    title: "Hospital Management System",
    client: "DBMS Coursework",
    year: "2024",
    role: "Database Engineer",
    summary:
      "A MySQL-backed system to manage patients, appointments, staff and billing \u2014 built with normalized schema design and stored procedures for streamlined hospital operations.",
    tags: ["MySQL", "DBMS", "Backend"],
    image:
      "https://images.unsplash.com/photo-1720962158789-9389a4f399da?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2Mzl8MHwxfHNlYXJjaHwyfHxkYXJrJTIwVUl8ZW58MHx8fGJsYWNrfDE3NzgwNjM2NzZ8MA&ixlib=rb-4.1.0&q=85",
    href: "#",
  },
];

export const education = [
  {
    year: "2023 \u2014 2027",
    role: "B.Tech in Computer Science & Engineering",
    company: "Dayananda Sagar University",
    location: "Bengaluru South, Karnataka",
    score: "CGPA 8.03 / 10",
    note: "Coursework across DBMS, ML, computer vision, data structures and software engineering. Currently in 3rd year.",
  },
  {
    year: "2021 \u2014 2023",
    role: "Pre-University Course (PCM + CS)",
    company: "Navkis Residential PU College",
    location: "Bengaluru, Karnataka",
    score: "98.5%",
    note: "Top of cohort. Strong foundation in mathematics, physics and computer science fundamentals.",
  },
  {
    year: "2021",
    role: "Secondary School Leaving Certificate",
    company: "Karnataka School Examination Board",
    location: "Bengaluru, Karnataka",
    score: "98.4%",
    note: "Distinction across all subjects with consistent academic excellence.",
  },
];

export const certifications = [
  {
    title: "Introduction to Generative AI",
    issuer: "Google Cloud",
    year: "2025",
    url: "https://coursera.org/verify/HA81Q40V6M12",
  },
  {
    title: "Start Writing Prompts like a Pro",
    issuer: "Google",
    year: "2025",
    url: "https://coursera.org/verify/LXZ4VWY7TC87",
  },
  {
    title: "Power BI for Business Professionals",
    issuer: "Infosys Springboard",
    year: "2024",
    url: "https://verify.onwingspan.com",
  },
  {
    title: "Machine Learning Techniques in MATLAB",
    issuer: "MATLAB Academy",
    year: "2024",
    url: "https://matlabacademy.mathworks.com/progress/share/learningpath/certificate.html?id=6a9d49a9-7209-4744-a0cf-423e8f9deb68",
  },
];

export const achievements = [
  "Secured 98.5% in PUC and 98.4% in SSLC \u2014 among top performers in cohort.",
  "Maintained 8.03 CGPA across B.Tech CSE coursework at Dayananda Sagar University.",
  "Built and deployed a real-time YOLO + OpenCV object detection pipeline.",
  "Designed a normalized MySQL schema for end-to-end hospital operations.",
  "Certified across Generative AI, Power BI and ML in MATLAB.",
];

export const stats = [
  { value: "8.03", label: "B.Tech CGPA" },
  { value: "04", label: "Projects shipped" },
  { value: "05", label: "Languages spoken" },
  { value: "04", label: "Certifications" },
];

export const languages = ["Kannada", "English", "Hindi", "Telugu", "Tamil"];
