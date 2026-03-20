import { links } from "@/config";

export const navItems = [
  { name: "About", link: "#about" },
  { name: "Projects", link: "#projects" },
  { name: "Testimonials", link: "#testimonials" },
  { name: "Contact", link: "#contact" },
] as const;

export const gridItems = [
  {
    id: 1,
    title: "",
    description: "I am a second-year B.Sc Computer Science student with a strong passion for software development and problem-solving. I focus on creating efficient, user-friendly solutions and am always eager to tackle complex challenges.",
    className: "lg:col-span-3 md:col-span-6 md:row-span-4 lg:min-h-[60vh]",
    imgClassName: "w-full h-full",
    titleClassName: "justify-end",
    img: "/b1.svg",
    spareImg: "",
  },
  {
    id: 2,
    title: "Global reach and flexible tech implementations",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-2",
    imgClassName: "",
    titleClassName: "justify-start",
    img: "",
    spareImg: "",
  },
  {
    id: 3,
    title: "My tech stack",
    description: "I constantly try to improve",
    className: "lg:col-span-2 md:col-span-3 md:row-span-2",
    imgClassName: "",
    titleClassName: "justify-center",
    img: "",
    spareImg: "",
  },
  {
    id: 4,
    title: "I continuously learn new technologies to improve my technical skills.",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-1",
    imgClassName: "",
    titleClassName: "justify-start",
    img: "/grid.svg",
    spareImg: "/b4.svg",
  },

  {
    id: 5,
    title: "My goal is to contribute to innovative projects and grow.",
    description: "The Inside Scoop",
    className: "md:col-span-3 md:row-span-2",
    imgClassName: "absolute right-0 bottom-0 md:w-96 w-60",
    titleClassName: "justify-center md:justify-start lg:justify-center",
    img: "/b5.svg",
    spareImg: "/grid.svg",
  },
  {
    id: 6,
    title: "Do you want to start a project together?",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-1",
    imgClassName: "",
    titleClassName: "justify-center md:max-w-full max-w-60 text-center",
    img: "",
    spareImg: "",
  },
] as const;

export const projects = [
  {
    id: 1,
    title: "Shopify (E-commerce App)",
    des: "Developed an e-commerce web application that allows users to browse products, add items to cart, and manage shopping activities. Implemented product listing, category management, user interaction, and CRUD operations. Focused on backend development and scalable architecture.",
    img: "/shopify-v4.svg",
    iconLists: ["/php.svg", "/lar.svg", "/tail.svg", "/git.svg"],
    link: "#",
    sourceCode: "#",
  },
  {
    id: 2,
    title: "Debug Helper",
    des: "Built a full-stack debugging support platform where users can submit coding errors and receive solutions. Implemented REST APIs, MongoDB for data storage, and React for interactive UI.",
    img: "/debug-v4.svg",
    iconLists: ["/re.svg", "/node.svg", "/exp.svg", "/mdb.svg", "/git.svg"],
    link: "#",
    sourceCode: "#",
  },
  {
    id: 3,
    title: "Expense Tracker",
    des: "Developed a full-stack expense tracking application to manage income and expenses. Implemented CRUD operations, REST APIs, and MongoDB integration for efficient financial data management.",
    img: "/tracker-v4.svg",
    iconLists: ["/re.svg", "/node.svg", "/exp.svg", "/mdb.svg", "/git.svg"],
    link: "#",
    sourceCode: "#",
  },
] as const;

export const testimonials = [
  {
    quote: `Collaborating with ${links.ownerName} was an absolute pleasure. His professionalism, promptness, and dedication to delivering exceptional results were evident throughout our project. ${links.ownerName}'s enthusiasm for every facet of development truly stands out. If you're seeking to elevate your website and elevate your brand, ${links.ownerName} is the ideal partner.`,
    name: "Michael Johnson",
    title: "Director of AlphaStream Technologies",
  },
  {
    quote: `Collaborating with ${links.ownerName} was an absolute pleasure. His professionalism, promptness, and dedication to delivering exceptional results were evident throughout our project. ${links.ownerName}'s enthusiasm for every facet of development truly stands out. If you're seeking to elevate your website and elevate your brand, ${links.ownerName} is the ideal partner.`,
    name: "Michael Johnson",
    title: "Director of AlphaStream Technologies",
  },
  {
    quote: `Collaborating with ${links.ownerName} was an absolute pleasure. His professionalism, promptness, and dedication to delivering exceptional results were evident throughout our project. ${links.ownerName}'s enthusiasm for every facet of development truly stands out. If you're seeking to elevate your website and elevate your brand, ${links.ownerName} is the ideal partner.`,
    name: "Michael Johnson",
    title: "Director of AlphaStream Technologies",
  },
  {
    quote: `Collaborating with ${links.ownerName} was an absolute pleasure. His professionalism, promptness, and dedication to delivering exceptional results were evident throughout our project. ${links.ownerName}'s enthusiasm for every facet of development truly stands out. If you're seeking to elevate your website and elevate your brand, ${links.ownerName} is the ideal partner.`,
    name: "Michael Johnson",
    title: "Director of AlphaStream Technologies",
  },
  {
    quote: `Collaborating with ${links.ownerName} was an absolute pleasure. His professionalism, promptness, and dedication to delivering exceptional results were evident throughout our project. ${links.ownerName}'s enthusiasm for every facet of development truly stands out. If you're seeking to elevate your website and elevate your brand, ${links.ownerName} is the ideal partner.`,
    name: "Michael Johnson",
    title: "Director of AlphaStream Technologies",
  },
] as const;

export const companies = [
  {
    id: 1,
    name: "cloudinary",
    img: "/cloud.svg",
    nameImg: "/cloudName.svg",
  },
  {
    id: 2,
    name: "docker.",
    img: "/dock.svg",
    nameImg: "/dockerName.svg",
  },
  {
    id: 3,
    name: "github",
    img: "/git.svg",
    nameImg: "/git.svg", // Using git icon as logo placeholder
  },
] as const;

export const workExperience = [
  {
    id: 1,
    title: "B.Sc Computer Science",
    desc: "Birla Institute of Technology and Science (2024–2027)",
    className: "md:col-span-2",
    thumbnail: "/exp1.svg",
  },
  {
    id: 2,
    title: "Intermediate (MPC)",
    desc: "Alphores Junior College (CGPA: 9.5)",
    className: "md:col-span-2",
    thumbnail: "/exp2.svg",
  },
  {
    id: 3,
    title: "SSC",
    desc: "Brilliant Model School (CGPA: 9.7)",
    className: "md:col-span-2",
    thumbnail: "/exp3.svg",
  },
] as const;

export const socialMedia = [
  {
    name: "GitHub",
    img: "/git.svg",
    link: "https://github.com/",
  },
  {
    name: "Instagram",
    img: "/insta.svg",
    link: "https://www.instagram.com/",
  },
  {
    name: "LinkedIn",
    img: "/link.svg",
    link: "https://www.linkedin.com/feed/",
  },
] as const;

export const techStack = {
  stack1: ["React.js", "JavaScript", "Node.js"],
  stack2: ["PHP", "Laravel", "MongoDB"],
} as const;
