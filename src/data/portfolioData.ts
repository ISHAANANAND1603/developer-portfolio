import { PortfolioProfile, Project, SkillCategory, Experience, Testimonial, Certification, Education } from '../types';

export const initialProfile: PortfolioProfile = {
  name: "Ishaan Anand",
  title: "Full Stack Developer",
  tagline: "Building modern, responsive, and scalable web applications with React, Node.js, Express, and MongoDB.",
  bio: "I'm a B.Tech Computer Science (IoT & Intelligent Systems) student at Manipal University Jaipur and an aspiring Full-Stack Software Engineer. I specialize in building modern, responsive, and scalable web applications using React, Node.js, Express.js, MongoDB, and JavaScript. From designing intuitive user interfaces to developing secure back-end services, I enjoy transforming ideas into reliable digital solutions.",
  location: "Jaipur, India",
  email: "ishaananand0316@gmail.com",
  availability: "Available for Full-time Roles & Senior Consulting",
  isAvailableForHire: true,
  socialLinks: {
    github: "https://github.com",
    linkedin: "https://www.linkedin.com/in/ishaan-anand-733a0027b/",
    leetcode: "https://leetcode.com/u/ISHAANANAND1603/",
    email: "mailto:ishaananand0316@gmail.com"
  },
  avatarUrl: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=800&q=80",
  resumeUrl: "#",
  stats: {
    yearsExperience: "4+",
    projectsCompleted: "28+",
    contributions: "1.2k+",
    satisfactionRate: "99%"
  }
};

export const initialProjects: Project[] = [
  {
    id: "cyberflix",
    title: "CyberFlix",
    subtitle: "Multimedia Content Review & Recommendation System",
    description: "A full-stack web application delivering customized multimedia content recommendations (movies, series, anime) based on a genre-weighted match score algorithm and user rating vectors.",
    fullDescription: "CyberFlix is a complete multimedia discovery platform featuring a weighted genre preference engine, interactive slider controls, personalized watchlist management (MyList), dynamic multi-criteria user ratings, aggregated rating visual analytics, and secure OTP email authentication. Built with React.js, Node.js, Express.js, and MongoDB.",
    category: "fullstack",
    tags: ["React.js", "Node.js", "Express.js", "MongoDB", "Chart.js", "REST API", "Tailwind CSS"],
    imageUrl: "https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?auto=format&fit=crop&w=1200&q=80",
    demoUrl: "https://cyberflx-2-client.onrender.com",
    githubUrl: "https://github.com",
    featured: true,
    status: "Completed",
    metrics: [
      { label: "Recommendation Model", value: "Weighted Genre Match" },
      { label: "Authentication", value: "OTP Email Verification" },
      { label: "Database Layer", value: "MongoDB NoSQL" }
    ],
    keyFeatures: [
      "Genre-weighted preference sliders for personalized content match scoring",
      "OTP-based secure email verification and authentication system",
      "Interactive watchlist (MyList) item saving, sorting, and management",
      "Multi-criteria percentage ratings across Action, Comedy, Horror, Thriller, and Emotional genres",
      "Aggregated user rating computations and Chart.js genre distribution visual analytics",
      "Dynamic search functionality with category and title query filtering"
    ],
    architecture: "Three-tier architecture with a React.js single-page application frontend, Node.js and Express.js REST backend, and MongoDB database managing user schemas, watchlists, and multimedia content metadata."
  }
];

export const initialSkillCategories: SkillCategory[] = [
  {
    name: "Programming Languages",
    iconName: "Code2",
    skills: [
      { name: "C / C++", level: 90, experience: "3 years", featured: true },
      { name: "Python", level: 92, experience: "4 years", featured: true },
      { name: "JavaScript", level: 96, experience: "4 years", featured: true },
      { name: "TypeScript", level: 94, experience: "4 years", featured: true }
    ]
  },
  {
    name: "Frontend & UI Engineering",
    iconName: "Layout",
    skills: [
      { name: "React.js", level: 95, experience: "4 years", featured: true },
      { name: "Tailwind CSS", level: 95, experience: "4 years", featured: true },
      { name: "HTML5 & CSS3", level: 95, experience: "5 years" },
      { name: "Chart.js Data Visualization", level: 88, experience: "3 years" }
    ]
  },
  {
    name: "Backend & Systems",
    iconName: "Server",
    skills: [
      { name: "Node.js & Express.js", level: 92, experience: "4 years", featured: true },
      { name: "MongoDB & Mongoose", level: 90, experience: "3 years", featured: true },
      { name: "REST APIs & Middleware", level: 92, experience: "4 years", featured: true },
      { name: "OTP Authentication & Security", level: 88, experience: "3 years" }
    ]
  }
];

export const initialExperiences: Experience[] = [];

export const initialTestimonials: Testimonial[] = [];

export const initialEducation: Education[] = [
  {
    id: "edu-1",
    degree: "B. Tech CSE - (IoT and Intelligent Systems)",
    institution: "Manipal University Jaipur",
    location: "Jaipur, India",
    period: "2023 - 2027",
    coursework: ["Data Structures & Algorithms", "C++ Programming", "Web Development", "IoT & Intelligent Systems", "Database Management"]
  }
];

export const initialCertifications: Certification[] = [
  {
    id: "cert-1",
    name: "C Programming",
    issuer: "University of California (Coursera)",
    date: "Certified"
  },
  {
    id: "cert-2",
    name: "C++ Programming Part A",
    issuer: "University of California (Coursera)",
    date: "Certified"
  },
  {
    id: "cert-3",
    name: "C++ Programming Part B",
    issuer: "University of California (Coursera)",
    date: "Certified"
  }
];

export const defaultChatPrompts = [
  "What are Ishaan's key technical strengths?",
  "Tell me about Ishaan's CyberFlix recommendation system project",
  "Is Ishaan available for full-time full-stack roles?",
  "How can I schedule a call with Ishaan?"
];
