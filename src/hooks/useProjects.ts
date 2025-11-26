import { useState, useEffect } from "react";

interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  images?: string[];
  link?: string;
}

const defaultUIUXProjects: Project[] = [
  {
    id: "1",
    title: "E-Commerce App Design",
    description: "Modern and intuitive shopping experience",
    image: "/placeholder.svg",
    images: ["/placeholder.svg", "/placeholder.svg"],
  },
  {
    id: "2",
    title: "Banking Dashboard",
    description: "Clean financial management interface",
    image: "/placeholder.svg",
    images: ["/placeholder.svg", "/placeholder.svg"],
  },
  {
    id: "3",
    title: "Social Media Concept",
    description: "Fresh take on social networking",
    image: "/placeholder.svg",
    images: ["/placeholder.svg", "/placeholder.svg"],
  },
];

const defaultWebsiteProjects: Project[] = [
  {
    id: "1",
    title: "Corporate Website",
    description: "Professional business presence",
    image: "/placeholder.svg",
    images: ["/placeholder.svg", "/placeholder.svg"],
    link: "https://example.com",
  },
  {
    id: "2",
    title: "Portfolio Site",
    description: "Creative showcase platform",
    image: "/placeholder.svg",
    images: ["/placeholder.svg", "/placeholder.svg"],
  },
  {
    id: "3",
    title: "E-Learning Platform",
    description: "Interactive educational experience",
    image: "/placeholder.svg",
    images: ["/placeholder.svg", "/placeholder.svg"],
  },
  {
    id: "4",
    title: "Restaurant Website",
    description: "Appetizing digital menu",
    image: "/placeholder.svg",
    images: ["/placeholder.svg"],
  },
];

const defaultAppProjects: Project[] = [
  {
    id: "1",
    title: "Fitness Tracker",
    description: "Health monitoring companion",
    image: "/placeholder.svg",
    images: ["/placeholder.svg", "/placeholder.svg"],
  },
  {
    id: "2",
    title: "Task Manager",
    description: "Productivity powerhouse",
    image: "/placeholder.svg",
    images: ["/placeholder.svg", "/placeholder.svg"],
  },
  {
    id: "3",
    title: "Weather App",
    description: "Beautiful forecasting tool",
    image: "/placeholder.svg",
    images: ["/placeholder.svg"],
  },
];

export const useProjects = (type: "uiux" | "websites" | "apps") => {
  const [projects, setProjects] = useState<Project[]>([]);

  useEffect(() => {
    const key = type === "uiux" ? "uiuxProjects" : type === "websites" ? "websiteProjects" : "appProjects";
    const defaults = type === "uiux" ? defaultUIUXProjects : type === "websites" ? defaultWebsiteProjects : defaultAppProjects;
    
    const stored = localStorage.getItem(key);
    if (stored) {
      const parsed = JSON.parse(stored);
      setProjects(parsed.length > 0 ? parsed : defaults);
    } else {
      setProjects(defaults);
    }
  }, [type]);

  return projects;
};
