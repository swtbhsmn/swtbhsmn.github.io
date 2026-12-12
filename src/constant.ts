import { Github, Linkedin, Mail, Phone, MapPin } from 'lucide-react';

export const profileName = "Swetabh Suman"
export const professionName = "Full-Stack & Generative AI Engineer"
export const profileAddress = "Bangalore, IN"
export const yearOfExperience = "5+"
export const socialMedia = [
    { icon: Github, href: 'https://github.com/swtbhsmn', label: 'GitHub' },
    { icon: Linkedin, href: 'https://linkedin.com/in/swetabhsuman', label: 'LinkedIn' },
    { icon: Mail, href: 'mailto:contact@swetabh.com', label: 'Email' },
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
    "I'm a full-stack and Generative AI engineer with 5+ years of experience building and improving web applications that solve real-world problems. I work across the stack, from responsive React interfaces to secure APIs, AI-powered features, and cloud deployments.",

    "My core toolkit includes React, TypeScript, Node.js, Python, FastAPI, databases, AWS, and Docker. I care about measurable performance, maintainable code, reliable delivery, and user experiences that feel effortless.",

    "I also build independent products, AI-assisted experiences, and open-source utilities—turning practical ideas into useful, production-minded software while continuously learning and sharing what I discover."
]

export const timeline = [
    {
        year: 'October, 2026 - Present',
        title: 'Senior Software Design Engineer',
        company: 'WinWire',
        description: 'Working as a Senior Software Design Engineer.',
    },
    {
        year: 'August, 2025 - August, 2026',
        title: 'Software Engineer',
        company: 'MapleLabs (A Xoriant Company)',
        description: 'Delivered secure full-stack features and cloud-native services using React, TypeScript, Node.js, Python, and AWS.',
    },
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

export const currentRole = timeline[0]

export const heroTagline =
    "Building scalable products, cloud-native platforms, and AI-powered solutions that make a difference."

export const certification = {
    title: 'AWS Developer Certified',
    href: 'https://www.credly.com/badges/26613f24-ca0b-4687-b0bb-396d49eb230f/linked_in_profile',
}

// Logos live in /public/icons. `mono` logos are dark-on-transparent and get inverted in dark mode.
export const techStack = [
    { name: 'React', icon: '/icons/react.svg' },
    { name: 'TypeScript', icon: '/icons/typescript.svg' },
    { name: 'Node.js', icon: '/icons/nodejs.svg' },
    { name: 'Python', icon: '/icons/python.svg' },
    { name: 'AWS', icon: '/icons/aws.svg', mono: true, wide: true },
    { name: 'Docker', icon: '/icons/docker.svg' },
    { name: 'Kubernetes', icon: '/icons/kubernetes.svg' },
    { name: 'PostgreSQL', icon: '/icons/postgresql.svg' },
    { name: 'MongoDB', icon: '/icons/mongodb.svg' },
    { name: 'GitHub', icon: '/icons/github.svg', mono: true },
    { name: 'FastAPI', icon: '/icons/fastapi.svg' },
    { name: 'Redis', icon: '/icons/redis.svg' },
]

export const heroTech = techStack.filter((t) => ['React', 'Node.js', 'Python', 'AWS'].includes(t.name))

export const heroStats = [
    { value: yearOfExperience, label: 'Years Experience', icon: 'rocket' },
    { value: 'AWS', label: 'Certified Developer', icon: 'cloud' },
    { value: 'Bengaluru', label: 'Based', icon: 'globe' },
] as const
