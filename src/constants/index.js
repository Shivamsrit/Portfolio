import { javascript } from "../assets";
import { rentifyV, snackdashV, trackflowV, sigmanextV, codeblocksV, fitjourneyV } from "../assets";

export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "experience",
    title: "Experience",
  },
  {
    id: "projects",
    title: "Projects",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const technologies = [
  {
    name: "git",
    icon:  "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-plain-wordmark.svg",
  },
  {
    name: "HTML 5",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original-wordmark.svg", 
  },
  {
    name: "CSS 3",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original-wordmark.svg",   
  },
  {
    name: "JavaScript",
    icon: javascript,
  },
  {
    name: "React JS",
    icon: "https://devicon-website.vercel.app/api/react/original-wordmark.svg",
  },
  {
    name: "Tailwind CSS",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg",
  },
  {
    name: "Node JS",
    icon: "https://devicon-website.vercel.app/api/nodejs/original.svg"
  },
  {
    name: "Express JS",
    icon: "https://devicon-website.vercel.app/api/express/original-wordmark.svg?color=%23FFFFFF"
  },
  {
    name: "Java",
    icon: "https://devicon-website.vercel.app/api/java/original-wordmark.svg",
  },
  {
    name: "spring",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/spring/spring-original-wordmark.svg",
  },
  {
    name: "junit5",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/junit/junit-original-wordmark.svg",
  },
  {
    name: "Docker",
    icon: "https://devicon-website.vercel.app/api/docker/original-wordmark.svg",
  },
  {
    name: "Redis",
    icon: "https://devicon-website.vercel.app/api/redis/original-wordmark.svg"
  },
  {
    name: "Apache Kafka",
    icon: "https://devicon-website.vercel.app/api/apachekafka/original-wordmark.svg?color=%23FFFCFD"
  },
  {
    name: "MySQL",
    icon: "https://devicon-website.vercel.app/api/mysql/original-wordmark.svg",
  },
  {
    name: "MongoDB",
    icon: "https://devicon-website.vercel.app/api/mongodb/original-wordmark.svg",
  }
];

const experiences = [
  {
    title: "FullStack Developer",
    company_name: "Zethic Technologies",
    icon: "https://rest.techbehemoths.com/storage/images/companies/51955/zethic-logo-new-min.png",
    iconBg: "#CBC3E3",
    date: "June 2025 - Present",
    points: [
      "Led the frontend setup for JobsCo using Next.js, ShadCN, and utility-first libraries, establishing a standardized component library and charting system that accelerated feature development by 25%.",
      "Built and optimized multiple dashboards and complex form for the PinPoint project, including business user request flows and forms, ensuring responsive design",
      "Assisted in designing the database schema and implemented rolebased access guards on the client side",
      "Refactored and modularized shared UI components and requesthandling hooks in PinPoint, reducing code redundancy by 40%.",
      "Enhanced Qyrus data source management experience by implementing dynamic input rendering and request body caching logic, improving API request efficiency and form responsiveness for end users.",
      "Integrated RESTful APIs using React Query (TanStack) and implemented Zustand for scalable client-side state management."
    ]
  },
  {
    title: "Software Developer",
    company_name: "E1 Consulting",
    icon: "https://media.licdn.com/dms/image/v2/D560BAQEFX9q77L0pkg/company-logo_200_200/company-logo_200_200/0/1718343735792/e1_consulting_logo?e=2147483647&v=beta&t=eUSuuuTH44a-qCGCxOTkRK-0rx_Kd5WLfyBYqAPu2f8",
    iconBg: "#000000",
    date: "October 2024 - May 2025",
    points: [
      "Built Edge, an internal administration dashboard built with React.js, Express.js, MySQL, and Sequelize. The platform is used to manage surveys, forms, and questionnaires, track employee exit interactions, monitor event data, and handle email notifications.",
      "Led the entire development lifecycle, including feature implementation, bug fixes, performance tuning, and deployment to AWS App Runner. Also created comprehensive technical & API documentation.",
      "Integrated Workday APIs with full-stack applications to sync employee data, automate event-driven workflows, and enable secure real-time interactions with enterprise systems.",
      "Led the development and maintenance of the Recognition Admin Application using React.js and Tailwind UI, building a dynamic UI with modular reusable components. Integrated role-based secure routing",
    ],
  }, 
  {
    title: "Full Stack Developer",
    company_name: "Freelance",
    icon: "https://www.citypng.com/public/uploads/preview/upwork-round-logo-icon-png-7017516949686332n4bo69bd8.png",
    iconBg: "#00A36C",
    date: "January 2023 - July 2025",
    points: [
      "Designed and developed dynamic landing pages and marketing sites using React.js, Bootstrap, and Swiper.js, based on provided Figma designs, enhancing user engagement and conversion rates.",
      "Built a reusable modular UI component library to maintain design consistency and accelerate development across multiple client projects.",
      "Migrated legacy static pages (HTML, CSS, JS) to modern Reactbased implementations, improving maintainability, SEO, and load times by more than 40%.",
      "Integrated RESTful APIs in the front-end and custom hooks, enabling efficient data caching, pagination, and role-based conditional rendering.",
      "Contributed to back-end logic and issue resolution in existing Spring Boot applications, including Maven multimodule packaging and optimizing controller layer performance for faster response times."
    ]
  },
];


const projects = [ 
  {
    name: "Sigma Next",
    description: "Sigma Next is an e-learning platform that helps students improve their skills in DSA, competitive programming, quizzes, and code snippets. It features progress tracking, categorized challenges, and a scalable microservices architecture for seamless learning",
    video: sigmanextV,
    tags: ["Java", "React JS", "Spring Boot"],
    source_code_link: "https://sigmanext.netlify.app/"
  },
  {
    name: "Code Blocks",
    description: "A customizable React UI library offering reusable components categorized for easy access. Integrate directly into projects to streamline development and focus on business logic.",
    video: codeblocksV,
    tags: ["JavaScript", "React JS", "Tailwind CSS"],
    source_code_link: "https://github.com/vivekanand-vr/code_blocks",
  },
  {
    name: "Fit Journey",
    description: "Fit Journey is a fitness tracking app that records workouts, displays progress graphs, and manages exercise stats. It features a personalized dashboard with user insights and top workout records.",
    video: fitjourneyV,
    tags: ["Java", "React JS", "Spring Boot", "MySQL"],
    source_code_link: "https://github.com/vivekanand-vr/fit_journey",
  },
  {
    name: "Rentify",
    description: "A platform that streamlines the rental process by connecting property owners with tenants based on their needs. Designed to enhance efficiency in high-demand urban real estate markets, especially in the post-pandemic era.",
    video: rentifyV,
    tags: ["Java", "React JS", "Spring Boot"],
    source_code_link: "https://github.com/vivekanand-vr/Rentify",
  },
  {
    name: "TrackFlow",
    description: "A job application management platform with a clean interface for tracking and organizing applications. Features personalized dashboards and secure authentication for a tailored user experience.",
    video: trackflowV,
    tags: ["JavaScript", "React JS", "Tailwind CSS"],
    source_code_link: "https://github.com/vivekanand-vr/trackFlow",
  },
  {
    name: "Snack Dash",
    description: "A restaurant browsing platform with login, cart functionality, and efficient data management. Inspired by Swiggy, it enhances user interactions and continues to evolve with new features for added convenience and variety.",
    video: snackdashV,
    tags: ["JavaScript", "React JS", "Tailwind CSS"],
    source_code_link: "https://github.com/vivekanand-vr/snackdash.git",
  },
 
];

export { technologies, experiences, projects };