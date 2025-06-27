import { Github, Linkedin, Mail, Phone, MapPin } from 'lucide-react';

export const profileName = "Swetabh Suman"
export const professionName = "Full Stack Software Engineer"
export const profileAddress = "Bangalore, IN"
export const yearOfExperience = "3+"
export const socialMedia = [
    { icon: Github, href: 'https://github.com/swtbhsmn', label: 'GitHub' },
    { icon: Linkedin, href: 'https://linkedin.com/in/swetabhsuman', label: 'LinkedIn' },
    { icon: Mail, href: 'mailto:contact@swetabh.com', label: 'Email' },
]
export const projects = [
    {
        title: 'Bio link',
        description: 'Create your personalized link-in-bio page in minutes.',
        image: '/images/onelink.png',
        tags: ['React', 'Node.js', 'MongoDB'],
        url: 'https://link.pixareon.com',
        category: 'Web Apps',
        github: 'https://github.com',
        demo: 'https://link.pixareon.com',
        featured: true,
    },
    {
        title: 'Exam Management App',
        description: 'Collaborative task management tool with real-time updates and team features.',
        image: '/images/examaii.png',
        tags: ['React', 'Node.js', 'MongoDB', "TypeScript", "GenAI"],
        url: 'https://examaii.pixareon.com',
        category: 'Web Apps',
        github: 'https://github.com',
        demo: 'https://examaii.pixareon.com',
        featured: true,
    },
    {
        title: 'Wisdom Quotes',
        description: 'Discover and share the best wisdom quotes. Stay inspired with daily motivational sayings from philosophers, thinkers, and leaders.',
        image: '/images/quotes.png',
        tags: ['React', 'Redis', 'Node.js', 'Express.js'],
        url: 'https://quotes.pixareon.com',
        category: 'Web Apps',
        github: 'https://github.com',
        demo: 'https://quotes.pixareon.com',
        featured: true,
    },
    
    {
        title: 'GitHub Compare',
        description: 'Searches GitHub users and filters them by followers and number of repositories',
        image: '/images/githubcmp.png',
        tags: ['React'],
        url: 'https://63b6da495870820952462ad3--effervescent-pie-544798.netlify.app',
        category: 'Web Apps',
        github: 'https://github.com',
        demo: 'https://63b6da495870820952462ad3--effervescent-pie-544798.netlify.app',
        featured: true,
    },

    {
        title: 'String case utils',
        description: 'A lightweight TypeScript utility library for common string manipulation tasks, including case conversions, whitespace removal, numeric checks, and more.',
        image: '/images/strnpm.png',
        tags: ['Node, Typescript', 'Npm'],
        url: 'https://www.npmjs.com/package/string-case-utils',
        category: 'Open Source',
        github: 'https://github.com/swtbhsmn/string-case-utils.git',
        demo: 'https://github.com/swtbhsmn/string-case-utils.git',
        featured: true,
    },
]

export const contactInfo = [
    {
        icon: Mail,
        title: 'Email',
        value: 'contact@swetabh.com',
        href: 'mailto:contact@swetabh.com',
    },
    {
        icon: Phone,
        title: 'Phone',
        value: '+91 7903385534',
        href: 'tel:+917903385534',
    },
    {
        icon: MapPin,
        title: 'Location',
        value: 'Bangalore, IN',
        href: 'https://maps.google.com',
    },
]

export const aboutMe = [
    "I'm a passionate full-stack software engineer with over 3+ years of experience building web applications that solve real-world problems. My journey in tech started with curiosity and has evolved into a deep love for creating elegant, efficient solutions.",

    "I specialize in modern JavaScript frameworks, cloud technologies, and have a strong foundation in computer science fundamentals. I believe in writing clean, maintainable code and following best practices to deliver exceptional user experiences.",

    "When I'm not coding, you'll find me exploring new technologies, contributing to open-source projects, or enjoying the great outdoors with my camera in hand."
]

export const timeline = [
    {
        year: 'January, 2022 - June, 2025',
        title: 'Software Engineer',
        company: 'DataGrokr Analytics Pvt. Ltd.',
        description: 'Built and maintained multiple client projects using React, Node.js, Python and cloud services.',
    },
    {
        year: 'July, 2021',
        title: 'Software Engineer, Intern',
        company: 'DataGrokr Analytics Pvt. Ltd.',
        description: 'Specialized in creating responsive and interactive user interfaces.',
    },
    {
        year: '2021',
        title: 'Computer Science Graduate (B.Tech)',
        company: 'Lovely Professional University',
        description: 'Bachelor\'s degree in Computer Science with focus on software engineering.',
    },
];