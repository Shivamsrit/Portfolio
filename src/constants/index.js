import { javascript } from "../assets";
import { rentifyV, snackdashV, trackflowV, sigmanextV, codeblocksV, fitjourneyV } from "../assets";

export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "certificates",
    title: "Certificates",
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

const certificates = [
  {
    title: "Java J2EE",
    company_name: "Wipro",
    icon: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a0/Wipro_Primary_Logo_Color_RGB.svg/220px-Wipro_Primary_Logo_Color_RGB.svg.png",
    iconBg: "#FFFFFF",
    date: "Issued: September 2023",
    points: [
      "Completed comprehensive training in Core Java and advanced J2EE technologies.",
      "Gained expertise in Servlets, JSP, JDBC, Hibernate, and the Spring Framework.",
      "Developed skills in building and consuming Webservices and working with Spring Boot.",
    ],
  },
  {
    title: "The Complete 2023 Web Development Bootcamp",
    company_name: "Udemy",
    icon: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e3/Udemy_logo.svg/2560px-Udemy_logo.svg.png",
    iconBg: "#FFFFFF",
    date: "Issued: July 2023",
    points: [
      "Mastered front-end development with HTML, CSS, JavaScript, and React.",
      "Learned back-end development using Node.js and Express.js.",
      "Gained experience with databases like MongoDB and explored Web3 and DApps.",
    ],
  },
  {
    title: "The Complete SQL Bootcamp: Go from Zero to Hero",
    company_name: "Udemy",
    icon: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e3/Udemy_logo.svg/2560px-Udemy_logo.svg.png",
    iconBg: "#FFFFFF",
    date: "Issued: May 2023",
    points: [
      "Acquired in-depth knowledge of SQL and PostgreSQL.",
      "Learned to perform complex queries and manage databases effectively.",
      "Covered topics from basic syntax to advanced commands for data analysis.",
    ],
  },
];


const projects = [
  // {
  //   name: "Sigma Next",
  //   description: "Sigma Next is an e-learning platform that helps students improve their skills in DSA, competitive programming, quizzes, and code snippets. It features progress tracking, categorized challenges, and a scalable microservices architecture for seamless learning",
  //   video: sigmanextV,
  //   tags: ["Java", "React JS", "Spring Boot"],
  //   source_code_link: "https://sigmanext.netlify.app/"
  // },
  // {
  //   name: "Code Blocks",
  //   description: "A customizable React UI library offering reusable components categorized for easy access. Integrate directly into projects to streamline development and focus on business logic.",
  //   video: codeblocksV,
  //   tags: ["JavaScript", "React JS", "Tailwind CSS"],
  //   source_code_link: "https://github.com/vivekanand-vr/code_blocks",
  // },
  // {
  //   name: "Fit Journey",
  //   description: "Fit Journey is a fitness tracking app that records workouts, displays progress graphs, and manages exercise stats. It features a personalized dashboard with user insights and top workout records.",
  //   video: fitjourneyV,
  //   tags: ["Java", "React JS", "Spring Boot", "MySQL"],
  //   source_code_link: "https://github.com/vivekanand-vr/fit_journey",
  // },
  {
    name: "Rentify",
    description: "A platform that streamlines the rental process by connecting property owners with tenants based on their needs. Designed to enhance efficiency in high-demand urban real estate markets, especially in the post-pandemic era.",
    video: rentifyV,
    tags: ["Java", "React JS", "Spring Boot"],
    source_code_link: "https://github.com/Shivamsrit/rentify",
  },
  // {
  //   name: "TrackFlow",
  //   description: "A job application management platform with a clean interface for tracking and organizing applications. Features personalized dashboards and secure authentication for a tailored user experience.",
  //   video: trackflowV,
  //   tags: ["JavaScript", "React JS", "Tailwind CSS"],
  //   source_code_link: "https://github.com/vivekanand-vr/trackFlow",
  // },
  // {
  //   name: "Snack Dash",
  //   description: "A restaurant browsing platform with login, cart functionality, and efficient data management. Inspired by Swiggy, it enhances user interactions and continues to evolve with new features for added convenience and variety.",
  //   video: snackdashV,
  //   tags: ["JavaScript", "React JS", "Tailwind CSS"],
  //   source_code_link: "https://github.com/vivekanand-vr/snackdash.git",
  // },

];

export { technologies, certificates, projects };