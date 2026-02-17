import logo from './logo.webp';
import profileimg from './profileimg.avif'
import { BsLightbulb } from "react-icons/bs";
import { FaPen } from "react-icons/fa";
import { RiCodeSSlashLine } from "react-icons/ri";
import { SiReact } from "react-icons/si";
import { TbBrandHtml5 } from "react-icons/tb";
import { IoLogoCss3 } from "react-icons/io";
import { DiJavascript } from "react-icons/di";
import { TbToolsOff } from "react-icons/tb";
import { RiFileExcelLine } from "react-icons/ri";
import { TbFilePower } from "react-icons/tb";
import product_img from './projectimg.png';
import product_img2 from './projectimg2.png';
import product_img3 from './projectimg3.png';
import product_img4 from './projectimg4.png';
import product_img5 from './projectimg5.png';
import product_img6 from './projectimg6.png';
import product_img7 from './projectimg7.png';
import product_img8 from './projectimg8.png';






export const item = {
    logo,
    profileimg

}


export const aboutInfo = [
    {
        icon: <BsLightbulb />,
        title: 'Innovative',
        description: "My journey into frontend development started with curiosity and turned into passion. Over the past 1.5 years",
        color: 'text-purple'
    },
    {
        icon: <FaPen />,
        title: 'Design Oriented',
        description: "I've built multiple projects from tutorials and expanded them with my own creativity",
        color: 'text-pink'
    },
    {
        icon: <RiCodeSSlashLine />,
        title: 'Clean Code',
        description: "I focus on writing clean code, building responsive layouts, and creating smooth user experiences.",
        color: 'text-purple'
    },
]

export const skills = [
    {
        title: 'Frontend Development',
        description: 'Building responsive, accessible, and user-friendly interfaces using modern web technologies. Focused on clean structure and performance optimization.',
        tags: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'React.js'],
        icon: <SiReact />

    },
    {
        title: 'UI & Responsive Design',
        description: 'Creating pixel-perfect layouts that adapt seamlessly across devices using modern layout techniques and best practices.',
        tags: ['Responsive Design', 'Flexbox', 'CSS Grid', 'Media Queries', 'CSS Animations'],
        icon: <SiReact />

    },
    {
        title: 'Tools & Workflow',
        description: 'Using modern development tools to maintain clean code, version control, and smooth project management.',
        tags: ['Git', 'GitHub', 'npm', 'VS Code'],
        icon: <TbToolsOff />
    },
    {
        title: 'HTML5',
        description: 'Strong knowledge of semantic HTML5 elements to build well-structured, accessible, and SEO-friendly web pages. Experienced in creating clean and maintainable layouts.',
        tags: ['HTML5', 'Semantic Markup', 'Accessibility', 'SEO', 'Web Structure'],
        icon: <TbBrandHtml5 />
    },
    {
        title: 'CSS3',
        description: 'Proficient in designing responsive websites using Flexbox, CSS Grid, media queries, animations, and transitions. Focused on pixel-perfect and cross-browser compatible designs.',
        tags: ['CSS3', 'Flexbox', 'CSS Grid', 'Responsive Design', 'Animations', 'Media Queries'],
        icon: <IoLogoCss3 />
    },
    {
        title: 'JavaScript (ES6+)',
        description: 'Experienced in core JavaScript concepts including DOM manipulation, event handling, asynchronous programming (Promises & async/await), and API integration to create interactive web experiences.',
        tags: ['JavaScript', 'ES6+', 'DOM', 'Manipulation', 'Async/Await', 'APIs'],
        icon: <DiJavascript />
    },
    /*{
        title: 'React.js',
        description: 'Skilled in building dynamic single-page applications using React. Comfortable with functional components, hooks, state management, props, and creating reusable UI components.',
        tags: ['React', 'Hooks', 'Functional Components', 'State Management', 'SPA', 'Reusable Components'],
    },*/
    {
        title: 'Microsoft Excel',
        description: 'Proficient in Excel for data organization, analysis, and reporting. Skilled in formulas, pivot tables, charts, conditional formatting, and dashboard creation.',
        tags: ['Excel', 'Formulas', 'Dashboards', 'Data Visualization'],
        icon: <RiFileExcelLine />
    },
    {
        title: 'Power Query',
        description: 'Experienced in using Power Query for data cleaning, transformation, and automation. Able to import, reshape, merge, and prepare large datasets efficiently for reporting and analysis.',
        tags: ['Power Query', 'Data Cleaning', 'Data Transformation', 'Data Modeling', 'Automation'],
        icon: <TbFilePower />

    },
]

export const projects = [
     
      {
        title: 'Virtuair Website',
        description: 'A responsive food delivery frontend built with React and Tailwind CSS, featuring restaurant browsing, menu selection, and cart management with a smooth and user-friendly interface.',
        tech: ['React', 'Node-js', "Tailwind css"],
        image: product_img
    },
     {
        title: 'Spotify-Clone',
        description: 'A responsive Spotify UI clone built with React and Tailwind CSS, featuring playlist browsing, interactive music controls, and a modern dark-themed design.',
        tech: ['React', 'Node-js', "Tailwind css"],
        image: product_img2
    },
      {
        title: 'Educity Website',
        description: 'A responsive food delivery frontend built with React and Tailwind CSS, featuring restaurant browsing, menu selection, and cart management with a smooth and user-friendly interface.',
        tech: ['React', 'Node-js', "Tailwind css"],
        image: product_img3
    },
    {
        title: 'Food Delivery App',
        description: 'A responsive food delivery frontend built with React and Tailwind CSS, featuring restaurant browsing, menu selection, and cart management with a smooth and user-friendly interface.',
        tech: ['React', 'Node-js', "Tailwind css"],
        image: product_img4
    },
     {
        title: 'E-commerce Platforms',
        description: 'A fully responsive eCommerce web application built with modern frontend technologies. The project includes product listings, category filtering, product detail pages, shopping cart functionality, and a smooth checkout interface.',
        tech: ['React', 'Node-js'],
        image: product_img5
    },
    {
        title: 'Modern Website',
        description: 'A responsive food delivery frontend built with React and Tailwind CSS, featuring restaurant browsing, menu selection, and cart management with a smooth and user-friendly interface.',
        tech: ['React', 'Node-js', "Tailwind css"],
        image: product_img6
    },
    
]
export const projectExtra = [
    {
        title: 'Modern Website',
        description: 'A responsive food delivery frontend built with React and Tailwind CSS, featuring restaurant browsing, menu selection, and cart management with a smooth and user-friendly interface.',
        tech: ['React', 'Node-js', "Tailwind css"],
        image: product_img7
    },
    {
        title: 'Modern Website',
        description: 'A responsive food delivery frontend built with React and Tailwind CSS, featuring restaurant browsing, menu selection, and cart management with a smooth and user-friendly interface.',
        tech: ['React', 'Node-js', "Tailwind css"],
        image: product_img8
    },
    
]

const workData = [
    {
        role: 'Fronted Developer',
        duration: '2024 - present',
        description:'Frontend Developer with hands-on experience building responsive web applications using HTML, CSS, JavaScript, and React. Passionate about creating clean UI and improving user experience. Continuously learning and building real-world projects since 2024.'
    }
]