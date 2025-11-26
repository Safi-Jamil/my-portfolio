// Apps Projects
import roamTogetherAppMain from "@/assets/projects/apps/roam-together-main.jpeg";
import roamTogetherApp1 from "@/assets/projects/apps/roam-together-1.jpeg";
import roamTogetherApp2 from "@/assets/projects/apps/roam-together-2.jpeg";
import roamTogetherApp3 from "@/assets/projects/apps/roam-together-3.jpeg";
import roamTogetherApp4 from "@/assets/projects/apps/roam-together-4.jpeg";
import roamTogetherApp5 from "@/assets/projects/apps/roam-together-5.jpeg";
import roamTogetherApp6 from "@/assets/projects/apps/roam-together-6.jpeg";

// UI/UX Projects
import mixedTasksMain from "@/assets/projects/uiux/mixed-tasks-main.png";
import mixedTasks1 from "@/assets/projects/uiux/mixed-tasks-1.png";
import mixedTasks2 from "@/assets/projects/uiux/mixed-tasks-2.png";
import mixedTasks3 from "@/assets/projects/uiux/mixed-tasks-3.png";

import carFinanceMain from "@/assets/projects/uiux/car-finance-main.png";
import carFinance1 from "@/assets/projects/uiux/car-finance-1.png";
import carFinance2 from "@/assets/projects/uiux/car-finance-2.png";

import roamTogetherUIMain from "@/assets/projects/uiux/roam-together-main.png";
import roamTogetherUI1 from "@/assets/projects/uiux/roam-together-1.png";
import roamTogetherUI2 from "@/assets/projects/uiux/roam-together-2.png";
import roamTogetherUI3 from "@/assets/projects/uiux/roam-together-3.png";
import roamTogetherUI4 from "@/assets/projects/uiux/roam-together-4.png";

// Websites Projects
import carpoolAdminMain from "@/assets/projects/websites/carpool-admin-main.png";
import carpoolAdmin1 from "@/assets/projects/websites/carpool-admin-1.png";

import ecommerceAdminMain from "@/assets/projects/websites/ecommerce-admin-main.png";
import ecommerceAdmin1 from "@/assets/projects/websites/ecommerce-admin-1.png";
import ecommerceAdmin2 from "@/assets/projects/websites/ecommerce-admin-2.png";
import ecommerceAdmin3 from "@/assets/projects/websites/ecommerce-admin-3.png";

import hammadTravelMain from "@/assets/projects/websites/hammad-travel-main.png";
import hammadTravel1 from "@/assets/projects/websites/hammad-travel-1.png";
import hammadTravel2 from "@/assets/projects/websites/hammad-travel-2.png";

import bloodlinkMain from "@/assets/projects/websites/bloodlink-main.png";
import bloodlink1 from "@/assets/projects/websites/bloodlink-1.png";
import bloodlink2 from "@/assets/projects/websites/bloodlink-2.png";

export interface Project {
  id: string;
  title: string;
  description: string;
  category: "uiux" | "websites" | "apps";
  main_image: string;
  additional_images: string[];
  external_link?: string;
}

export const appsProjects: Project[] = [
  {
    id: "d247247e-6778-4456-9e27-94de6d245a58",
    title: "Roam Together (Carpool App)",
    description: "Roam Together is a modern ride-sharing mobile application built using the MERN stack, designed to connect individuals traveling in the same direction to promote affordable, convenient, and eco-friendly transportation. The app allows users to offer or request carpools, communicate with fellow travelers, and seamlessly split fares, making shared travel efficient and reliable. Powered by MongoDB, Express.js, React, and Node.js, the system ensures smooth data flow, secure authentication, and real-time interaction between users.",
    category: "apps",
    main_image: roamTogetherAppMain,
    additional_images: [
      roamTogetherApp1,
      roamTogetherApp2,
      roamTogetherApp3,
      roamTogetherApp4,
      roamTogetherApp5,
      roamTogetherApp6,
    ],
  },
];

export const uiuxProjects: Project[] = [
  {
    id: "4c834524-de5a-4153-816d-17ad7ef83f79",
    title: "Mixed Tasks (Consisting of a training Program and Internship Tasks)",
    description: "This project showcases a collection of mixed tasks completed during a structured training program and internship, all designed and executed using Figma. It includes practical design exercises, UI exploration, and real-world task implementations that reflect the learning process and professional exposure gained throughout the program. The work demonstrates growth in design thinking, layout structuring, consistency in visual elements, and the ability to adapt to diverse design requirements in a collaborative environment.",
    category: "uiux",
    main_image: mixedTasksMain,
    additional_images: [mixedTasks1, mixedTasks2, mixedTasks3],
    external_link: "https://www.figma.com/design/NfJt8ElANQ58OOacwEFTd0/Skipzy-Task?node-id=1437-363&t=X80xWId3Bbh1WlWJ-1",
  },
  {
    id: "34fb9d7f-3b93-444f-8084-acbb50f203f7",
    title: "Car Finance (Website)",
    description: "This Figma project presents a visually structured single-page website for CarFinance, designed as part of a company evaluation task and developed by cloning the original layout. The design focuses on a specified responsive bento grid system, prominently implemented on the Step 3 section to ensure clarity, balance, and adaptability across different screen sizes. The interface maintains a clean, modern aesthetic while demonstrating precise layout replication, grid consistency, and responsive design principles suitable for real-world financial service platforms.",
    category: "uiux",
    main_image: carFinanceMain,
    additional_images: [carFinance1, carFinance2],
    external_link: "https://www.figma.com/design/NfJt8ElANQ58OOacwEFTd0/Skipzy-Task?node-id=1150-3&t=X80xWId3Bbh1WlWJ-1",
  },
  {
    id: "0abe6d50-f359-440c-921a-e80af0231b00",
    title: "carpool App (Roam Together)",
    description: "Roam Together is a modern, community-driven carpooling application designed to make daily travel smarter, safer, and more affordable.\nIn this project, I created a complete end-to-end UI/UX design system, including high-fidelity screens, user flows, component libraries, and interactive prototypes, all crafted in Figma with a clean, user-centered approach.",
    category: "uiux",
    main_image: roamTogetherUIMain,
    additional_images: [roamTogetherUI1, roamTogetherUI2, roamTogetherUI3, roamTogetherUI4],
    external_link: "https://www.figma.com/design/gDG4jAG5xgP2t9JK30epOX/Roam-Together?node-id=0-1&t=tdwzK6Tv0YslpKz9-1",
  },
];

export const websitesProjects: Project[] = [
  {
    id: "830a501e-1fd7-4f71-9696-dcc1f4b8b2a8",
    title: "Web Based Admin Dashboard for Carpool App (Connected To App)",
    description: "The Roam Together web-based admin module is a powerful management system developed using the MERN stack (MongoDB, Express.js, React, and Node.js) to efficiently oversee and control the core operations of the ride-sharing platform. This module enables administrators to manage users, monitor carpools, handle reservations, track trips, and oversee system activities through a secure and intuitive interface.",
    category: "websites",
    main_image: carpoolAdminMain,
    additional_images: [carpoolAdmin1],
  },
  {
    id: "eb9de094-4ac6-4f63-8bd1-446af5546bbb",
    title: "e-Commerce Admin Dashboard (Website)",
    description: "Web-Based Admin Dashboard – Centralized Control & Real-Time Management. This web-based admin dashboard is designed to provide a centralized interface for monitoring, managing, and analyzing system operations efficiently.",
    category: "websites",
    main_image: ecommerceAdminMain,
    additional_images: [ecommerceAdmin1, ecommerceAdmin2, ecommerceAdmin3],
    external_link: "https://shopping-website-admin-eosin.vercel.app/",
  },
  {
    id: "f18a6f5a-b915-4882-959c-54176eae353e",
    title: "Hammad Travel (Tourism Website)",
    description: "This travel and tour website is designed to inspire exploration and simplify trip planning by offering a seamless and engaging user experience. It provides users with detailed tour packages, destination highlights, and easy booking features to help travelers discover new places with confidence. The platform blends appealing visuals with clear navigation, creating an immersive digital experience that reflects the spirit of adventure and convenience.",
    category: "websites",
    main_image: hammadTravelMain,
    additional_images: [hammadTravel1, hammadTravel2],
    external_link: "https://hammadtravel.com",
  },
  {
    id: "62642c12-f10b-405f-b714-ee9cee8b34d7",
    title: "Pakistan BloodLink",
    description: "Pakistan BloodLink is a web platform developed using TypeScript with the mission to connect blood donors with individuals in urgent need across Pakistan. The site streamlines the process of finding compatible donors by providing an efficient, user-friendly interface where users can register as donors or request blood in critical situations.",
    category: "websites",
    main_image: bloodlinkMain,
    additional_images: [bloodlink1, bloodlink2],
    external_link: "https://pakistan-blood-link.vercel.app",
  },
];
