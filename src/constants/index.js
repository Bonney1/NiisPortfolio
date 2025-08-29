import {
  sql,
  python,
  js,
  cpp,
  javascript,
  html,
  css,
  reactjs,
  tailwind,
  nodejs,
  git,
  weatherpedia,
  termpw,
  payloadmaster,
  threejs,
  mhft,
  sketcher,
  ipmc,
  CompileVortex,
  huawei,
  php,
  go, 
  r,
  noguchi,
  waccbip,
  wordpress,
  enabit,
  w3s
} from "../assets";

export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "work",
    title: "Work",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

export const services = [
  { title: "Php", icon: php },
  { title: "C++", icon: cpp },
  { title: "Python", icon: python },
  { title: "Javascript", icon: js },
  { title: "SQL", icon: sql },
  { title: "R", icon: r },
  { title: "Go", icon: go },
  { title: "Wordpress", icon: wordpress },
];

export const technologies = [
  { name: "HTML 5", icon: html },
  { name: "CSS 3", icon: css },
  { name: "JavaScript", icon: javascript },
  { name: "Rect JS", icon: reactjs },
  { name: "Tailwind CSS", icon: tailwind },
  { name: "Node JS", icon: nodejs },
  { name: "Three JS", icon: threejs },
  { name: "git", icon: git },
];

export const experiences = [
  {
    title: "Software Developer",
    company_name: "W3S Ltd.",
    location: 'Shell Filling Station, New Town Road, Accra',
     icon: w3s,
     iconBg: "#161329",
    date: "March 2025- Present",
   
    points: [
      "Developed and Banking Systems in leading financial institutions in Ghana as part of a consultancy team.",
      "Collaborated with cross-functional teams to deliver secure, scalable and compliant software solutions tailored to banking operations",
      "Participated in system integration, testing and deployment phases supporting critical banking services.",
      "Worked with modern technologies to enhance core banking functionalities, optimize performance and ensure regulatory alignment",
      


    ],
  },
  {
    title: "Software Developer",
    company_name: "Intercom Programming and Manufacturing Company(IPMC).",
    location: 'Tanbu Ln, East Legon, Accra.',
     icon: ipmc,
     iconBg: "#161329",
    date: "October 2024- February 2025",
   
    points: [
      "An Airbnb website with Wordpress.",
      "A Hospital Management System using React",
      "Redesigned and managed the company's E-commerce site.",


    ],
  },
  {
    title: "Software Developer || Cybersecurity Engineer",
    company_name: "Enable It Ghana Ltd",
    location: '19 Kofi Annan Street, Airport Residential Area, Accra.',
     icon: enabit ,
    iconBg: "#161329",
    date: "March 2024- September 2024",
    points: [
      "Built an E-Commerce Website.",
      "Developed and implemented a comprehensive security awareness training program for all employees.",
      "Managed and maintained security-related hardware and software, ensuring all systems were up-to-date and in compliance with industry standards and regulations.",
    ],
  },
  {
    title: "Transmission Engineer",
    company_name: "Huawei Technologies Ghana.",
    location: 'Rangoon Ln, Cantonments, Accra',
     icon: huawei,
     iconBg: "#161329",
    date: "October 2022 - November 2023",
    points: [
      "Responsible for organising and managing field engineers to solve fiber issues.",
      "Monitoring microwave sites, fiber links and troubleshooting solutions.",
    ],
  },
  {
    title: "IT Intern",
    company_name: "Noguchi Memorial Institute for Medical Research",
    location:'S Legon Dr, Accra.',
     icon: noguchi,
     iconBg: "#161329",
    date: "June 2020 - August 2020",
    points: [
      "Managed company network, resolved software and hardware issues, managed company’s database.",
      
    ],
  },
  {
    title: "Biomed Intern",
    company_name: "West African Centre For Cell Biology of Infectious Pathogens (WACCBIP)",
    location: 'University of Ghana, Accra.',
     icon: waccbip,
     iconBg: "#161329",
    date: "July 2019 - August 2019",
    points: [
      "Bioinformatics, Homology Modeling, Molecular Dynamics Simulations, Molecular Docking, Nano Modelling.",
      
    ],
  },
];

export const projects = [
  {
    name: "WeatherPedia",
    description:
      "Web-based platform that allows users to access weather information for their location by entering it in the search field",
    tags: [
      { name: "Javascript", color: "blue-text-gradient" },
      { name: "HTML", color: "green-text-gradient" },
      { name: "bootstrap 5.3.0", color: "pink-text-gradient" },
      { name: "Weather API by API Ninjas", color: "yellow-text-gradient" },
    ],
    image: weatherpedia,
    source_code_link: "https://github.com/lohitkolluri/WeatherPedia",
  },
  {
    name: "Terminal Like Portfolio Website",
    description:
      "A terminal themed portfolio website that allows users to type into the terminal and use commands like a real terminal.",
    tags: [
      { name: "HTML", color: "blue-text-gradient" },
      { name: "css", color: "green-text-gradient" },
      { name: "Javascript", color: "pink-text-gradient" },
    ],
    image: termpw,
    source_code_link: "https://github.com/lohitkolluri/lohitkolluri.github.io",
  },
  {
    name: "Mental Health Fitness Tracker",
    description:
      "ML model that utilizes regression techniques to provide insights into mental health and make predictions based on the available data.",
    tags: [
      { name: "Machine Learning", color: "blue-text-gradient" },
      { name: "Jupyter Notebook", color: "green-text-gradient" },
      { name: "Regression Algorithms", color: "pink-text-gradient" },
    ],
    image: mhft,
    source_code_link:
      "https://github.com/lohitkolluri/mental_health_fitness_tracker",
  },
  {
    name: "PayloadMaster",
    description:
      "Tool to automate payload creation using the Metasploit framework",
    tags: [
      { name: "shell", color: "blue-text-gradient" },
    ],
    image: payloadmaster,
    source_code_link: "https://github.com/lohitkolluri/PayloadMaster",
  },
  {
    name: "CompileVortex",
    description:
      "Tool to automate payload creation using the Metasploit framework",
    tags: [
      { name: "Javascript", color: "blue-text-gradient" },
      { name: "CSS", color: "green-text-gradient" },
      { name: "HTML", color: "pink-text-gradient" },
    ],
    image: CompileVortex,
    source_code_link: "https://github.com/lohitkolluri/CompileVortex",
  },
  {
    name: "Sketcher",
    description:
      "Convert an input image to a pencil sketch using OpenCV and Matplotlib libraries.",
    tags: [
      { name: "OpenCV", color: "blue-text-gradient" },
      { name: "Matplotlib", color: "green-text-gradient" },
      { name: "Python", color: "pink-text-gradient" },
    ],

    image: sketcher,
    source_code_link: "https://github.com/lohitkolluri/Image_to_Pencil_Sketch_App",
  },
];
