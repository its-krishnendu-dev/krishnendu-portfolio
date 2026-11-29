import {
  SiHtml5,
  SiJavascript,
  SiReact,
  SiTailwindcss,
  SiRedux,
  SiReactrouter,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiGit,
  SiGithub,
  SiPostman,
  SiVite,
  SiVercel,
} from "react-icons/si";

import { FaCss3Alt } from "react-icons/fa";
import { VscCode } from "react-icons/vsc";

const skills = [
  {
    category: "Frontend",
    items: [
      { name: "HTML5", icon: SiHtml5, color: "#E34F26" },
      { name: "CSS3", icon: FaCss3Alt, color: "#1572B6" },
      { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
      { name: "React.js", icon: SiReact, color: "#61DAFB" },
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
      { name: "Redux Toolkit", icon: SiRedux, color: "#764ABC" },
      { name: "React Router", icon: SiReactrouter, color: "#CA4245" },
    ],
  },
  {
    category: "Backend",
    items: [
      { name: "Node.js", icon: SiNodedotjs, color: "#339933" },
      { name: "Express.js", icon: SiExpress, color: "#808080" },
      { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
    ],
  },
  {
    category: "Tools",
    items: [
      { name: "Git", icon: SiGit, color: "#F05032" },
      { name: "GitHub", icon: SiGithub, color: "#181717" },
      { name: "Postman", icon: SiPostman, color: "#FF6C37" },
      { name: "Vite", icon: SiVite, color: "#646CFF" },
      { name: "Vercel", icon: SiVercel, color: "var(--foreground)" },
      { name: "VS Code", icon: VscCode, color: "#007ACC" },
    ],
  },
];

export default skills;
