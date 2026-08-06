// ---------------------------------------------------------------------------
// All portfolio content lives here. Edit this file to update the site —
// swap in your real links, dates, and copy without touching any component.
// ---------------------------------------------------------------------------

export const profile = {
  name: 'Varun J',
  roles: ['Full Stack Developer', 'AI Enthusiast', 'Java Developer', 'Problem Solver'],
  tagline:
    "I build products end-to-end — from the interface someone taps to the model or database that makes it work.",
  location: 'Bengaluru, India',
  email: 'tejv241@gmail.com',
  phone: '+91 8095755296',
  resumeUrl: '/resume/Varun-J-Resume.pdf',
  socials: {
    github: 'https://github.com/Varun2146',
    linkedin: 'https://www.linkedin.com/in/varun-j-2982b1301/',
    leetcode: 'https://leetcode.com/u/37pCSXGgd2/',
  },
}

export const about = {
  summary:
    "I'm a Computer Science / Information Science Engineering student who likes taking an idea from a napkin sketch to something people can actually click on. Most of my time goes into React interfaces, Java/Spring backends, and small AI experiments — usually all three in the same weekend.",
  cgpa: '8.99',
  degree: 'B.E. in Information Science & Engineering',
  goal: 'Software Engineering role where I can ship product, not just prototypes',
  passion: 'Turning messy real-world problems into interfaces that feel obvious in hindsight',
  timeline: [
    { year: '2022', title: 'Started Engineering', detail: 'Began B.E. in Information Science & Engineering, VTU.' },
    { year: '2024', title: 'First Full Stack Build', detail: 'Shipped first React + Node project; fell down the frontend-animation rabbit hole.' },
    { year: '2026', title: 'Deloitte Virtual Internship', detail: 'Completed the Deloitte Data Analytics job simulation — dashboards, data storytelling, stakeholder framing.' },
    { year: '2026', title: 'AI + Product Focus', detail: 'Built LearnLens AI and StyleSync; started competitive programming seriously.' },
    { year: '2026', title: 'Job Hunting', detail: 'Open to SDE, Full Stack, Frontend, and AI-adjacent roles.' },
  ],
}

export const stats = [
  { label: 'CGPA', value: 8.99, suffix: '/10' },
  { label: 'Projects Shipped', value: 5, suffix: '+' },
  { label: 'Certifications', value: 5, suffix: '+' },
  { label: 'Technologies', value: 10, suffix: '+' },
  
]

export type SkillCategory = {
  category: string
  icon: string
  skills: { name: string; level: number }[]
}

export const skills: SkillCategory[] = [
  {
    category: 'Programming',
    icon: 'Code2',
    skills: [
      { name: 'Java', level: 90 },
      { name: 'Python', level: 85 },
      { name: 'TypeScript', level: 82 },
      { name: 'C++', level: 75 },
    ],
  },
  {
    category: 'Frontend',
    icon: 'Layout',
    skills: [
      { name: 'React.js', level: 92 },
      { name: 'Tailwind CSS', level: 90 },
      { name: 'Framer Motion', level: 80 },
      { name: 'Next.js', level: 75 },
    ],
  },
  {
    category: 'Backend',
    icon: 'Server',
    skills: [
      { name: 'Node.js / Express', level: 85 },
      { name: 'Spring Boot', level: 78 },
      { name: 'REST APIs', level: 88 },
      { name: 'GraphQL', level: 65 },
    ],
  },
  {
    category: 'Database',
    icon: 'Database',
    skills: [
      { name: 'MongoDB', level: 85 },
      { name: 'MySQL', level: 82 },
      { name: 'PostgreSQL', level: 74 },
      { name: 'Firebase', level: 80 },
    ],
  },
  {
    category: 'Tools',
    icon: 'Wrench',
    skills: [
      { name: 'Git / GitHub', level: 90 },
      { name: 'Docker', level: 68 },
      { name: 'Figma', level: 78 },
      { name: 'Postman', level: 85 },
    ],
  },
  {
    category: 'Concepts',
    icon: 'BrainCircuit',
    skills: [
      { name: 'DSA', level: 85 },
      { name: 'System Design', level: 68 },
      { name: 'Machine Learning', level: 72 },
      { name: 'OOP & Design Patterns', level: 84 },
    ],
  },
]




  export const experience =[ 


  { 
  id: 'deloitte',
  company: 'Deloitte',
  role: 'Data Analytics Job Simulation',
  period: 'Jan 2026',
  type: 'Forage Virtual Experience',
  summary:
    'Completed Deloitte’s Data Analytics Job Simulation, analyzing business data to generate insights and support evidence-based decision-making through practical industry scenarios.',
  details: [
    'Performed data cleaning and analysis on business datasets to identify key trends and patterns',
    'Generated data-driven insights and recommendations to support business decision-making',
    'Applied analytical and problem-solving skills to solve realistic business case studies',
    'Strengthened business communication by presenting findings in a clear and structured manner',
  ],
},

  {
    id: '1m1b',
    company: '1M1B',
    role: 'AI Skills & Career Readiness Program',
    period: '2026',
    type: 'Industry Learning Program',
    summary:
      'Completed the 1M1B AI Skills & Career Readiness Program, gaining practical knowledge of Artificial Intelligence, Generative AI, and responsible AI while developing industry-ready professional skills.',
    details: [
      'Learned AI fundamentals, Generative AI concepts, and responsible AI practices',
      'Explored prompt engineering and practical AI applications across industries',
      'Developed critical thinking, collaboration, and communication skills',
      'Completed industry-oriented learning activities focused on career readiness',
    ],
  },
];

export type Project = {
  id: string
  name: string
  tagline: string
  cover: string
  timeline: string
  stack: string[]
  problem: string
  solution: string
  features: string[]
  architecture: string
  challenges: string
  lessons: string
  future: string
  demoUrl?: string
  githubUrl: string
}

export const projects: Project[] = [
  {
    id: 'stylesync',
    name: 'StyleSync',
    tagline: 'Smart Salon Appointment & Management Platform',
    cover: 'salon',
    timeline: '2026',
    stack: [
      'HTML',
      'CSS',
      'JavaScript',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Nodemailer',
    ],
    problem:
      'Traditional salon appointment booking is often managed manually, leading to scheduling conflicts, missed appointments, and inefficient customer management.',

    solution:
      'Developed a full-stack salon appointment management platform that enables customers to book appointments online while providing administrators with a secure dashboard to manage bookings and customer records efficiently.',

    features: [
      'Online salon appointment booking system',
      'Secure admin authentication with environment-based credentials',
      'Real-time appointment management',
      'Automated booking confirmation emails using Nodemailer',
      'Responsive user interface for desktop and mobile devices',
    ],

    architecture:
      'Built using HTML, CSS and JavaScript for the frontend, with Node.js and Express.js powering the backend REST APIs. MongoDB stores customer and appointment data, while Nodemailer handles automated email notifications.',

    challenges:
      'Implementing secure administrator authentication, handling appointment scheduling efficiently, and integrating reliable email notifications for customer confirmations.',

    lessons:
      'Strengthened full-stack development skills, REST API design, authentication, MongoDB database management, and backend integration with third-party email services.',

    future:
      'Planned features include online payment integration, customer reviews, SMS notifications, appointment reminders, and analytics dashboard.',

    githubUrl: 'https://github.com/Varun2146/salon-appointment-system-mongodb-enhanced',
    demoUrl: 'https://salon-appointment-system-mongodb.onrender.com/',
  },

  {
    id: 'learnlens-ai',
    name: 'LearnLens AI',
    tagline: 'AI-Powered Learning Resource Discovery Platform',
    cover: 'study',
    timeline: '2026',
    stack: [
      'React.js',
      'Node.js',
      'Express.js',
      'SQLite',
      'JavaScript',
      'HTML',
      'CSS',
      'REST APIs',
    ],

    problem:
      'Students often spend significant time searching across multiple platforms for quality educational resources and relevant learning materials.',

    solution:
      'Developed an AI-powered full-stack web application that enables users to discover curated learning resources and educational videos through an intuitive search experience.',

    features: [
      'AI-powered learning resource discovery',
      'Advanced search and resource categorization',
      'Responsive React.js user interface',
      'REST API-based resource management',
      'Fast SQLite database for resource storage',
    ],

    architecture:
      'Built with a React.js frontend communicating with a Node.js and Express.js backend through REST APIs. SQLite provides lightweight and efficient data storage for learning resources.',

    challenges:
      'Designing an efficient search experience, organizing educational resources effectively, and building scalable REST APIs while maintaining fast application performance.',

    lessons:
      'Improved expertise in React.js, API development, database design, responsive UI development, and full-stack application architecture.',

    future:
      'Future enhancements include AI-based personalized recommendations, bookmarking, user authentication, learning progress tracking, and support for multiple educational platforms.',

    githubUrl: 'https://github.com/Varun2146/LearnLensAI',
    demoUrl: 'https://plad.onrender.com/',
  },

  {
    id: 'weather-dashboard',
    name: 'Weather Dashboard',
    tagline: 'Real-Time Weather Monitoring Platform',
    cover: 'weather',
    timeline: '2026',
    stack: [
      'HTML',
      'CSS',
      'JavaScript',
      'OpenWeatherMap API',
    ],

    problem:
      'Users require quick and reliable access to real-time weather information with an intuitive interface and location-based forecasting.',

    solution:
      'Developed a responsive weather dashboard that provides real-time weather updates using the OpenWeatherMap API with automatic location detection and an interactive user experience.',

    features: [
      'Real-time weather updates',
      'Automatic geolocation support',
      'Dark mode interface',
      'Interactive weather animations',
      'Responsive design for all devices',
    ],

    architecture:
      'Built using HTML, CSS, and JavaScript with the OpenWeatherMap API for fetching live weather information. Browser geolocation is used to retrieve the user current location automatically.',

    challenges:
      'Managing API responses efficiently, handling geolocation permissions gracefully, and designing a responsive user interface with smooth user interactions.',

    lessons:
      'Strengthened skills in REST API integration, asynchronous JavaScript, responsive web design, and external API handling.',

    future:
      'Planned improvements include weather alerts, hourly and weekly forecasting, historical weather analysis, and Progressive Web App (PWA) support.',

    githubUrl: 'https://github.com/Varun2146/Weather-dashboard',
    demoUrl: 'https://weather-dashboard-jet-pi.vercel.app/',
  },
];

export type Certification = {
  id: string
  name: string
  issuer: string
  date: string
  demoUrl:string
  
}

export const certifications: Certification[] = [
  {
    id: 'microsoft-ai',
    name: 'Explore AI Basics and Generative AI',
    issuer: 'Microsoft Learn',
    date: '2026',
    demoUrl:'https://drive.google.com/file/d/1_NuSNzPJPpoIsFlyzvivxCLeFRkkCnt5/view?usp=sharing',
    
  },
  {
    id: 'forage-software-engineering',
    name: 'Advanced Software Engineering Job Simulation',
    issuer: 'Forage',
    date: '2026',
    demoUrl:'https://drive.google.com/file/d/1KOMMJClWtqQMhN0KoZ5rimiJVsxcg00a/view?usp=drive_link',
    
  },
  {
    id: 'deloitte-data-analytics',
    name: 'Data Analytics Job Simulation',
    issuer: 'Deloitte × Forage',
    date: '2026',
    demoUrl:'https://drive.google.com/file/d/1GcTSBf7h6LYs8WJvSLP4Hh4etz_zsJCv/view?usp=drive_link',
    
  },
  {
    id: 'tata-genai-data-analytics',
    name: 'GenAI Powered Data Analytics Job Simulation',
    issuer: 'Tata iQ × Forage',
    date: '2026',
    demoUrl:'https://drive.google.com/file/d/1BbdPfx9qahNsT3k4Y_bbow66Z6273zvI/view?usp=drive_link',
    
  },
  {
    id: 'coursera-research-design',
    name: 'Research Design: Inquiry and Discovery',
    issuer: 'Coursera',
    date: '2025',
    demoUrl:'https://drive.google.com/file/d/1CKNtc3jyQCUdkErB-OEqhWFDF7g_Znc5/view?usp=drive_link',
    
  },
  {
    id: 'vtu-social-networks',
    name: 'Elite Gold Certificate in Social Networks',
    issuer: 'VTU',
    date: '2025',
    demoUrl:'https://drive.google.com/file/d/1M9Iahvt_Dm9D8EY8omo6bZEydNzMNNXD/view?usp=drive_link',
    
  },
  {
    id: 'infosys-frontend',
    name: 'Front End Web Developer',
    issuer: 'Infosys Springboard',
    date: '2025',
    demoUrl:'https://drive.google.com/file/d/1_cSy2Dxna8ko6JnbvIO8VuL0d-26m5cf/view?usp=drive_link',
    
  },
];

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Resume', href: '#resume' },
  { label: 'Contact', href: '#contact' },
]
