
export const profile = {
  name: 'Harsh Shankar Kumar',
  initials: 'HK',
  role: 'Full Stack Developer',
  tagline: 'React.js — Next.js — TypeScript — Python',
  eyebrow: 'SOFTWARE DEVELOPER · FULL STACK',
  location: 'India',
  email: 'harshshankar92@gmail.com',
  phone: '+91 7980669132',
  github: '#',
  linkedin: '#',

  summary:
    'Full Stack Developer with 3+ years of experience building scalable web applications using JavaScript, TypeScript, React.js, Next.js, and Python (FastAPI). Experienced in component-driven frontend architecture, REST API development, microservices, authentication, role-based access control, form validation, and database integration. Familiar with Docker and CI/CD workflows for reliable application development and deployment.',

  heroIntro:
    'I build scalable, product-focused web applications — from modern React and Next.js interfaces to Python-powered REST APIs and microservices. I focus on clean architecture, reusable components, performance, and reliable application delivery.',

  yearsExperience: '3+ Years Experience',
}

export const highlights = [
  {
    title: 'Frontend Engineering',
    description:
      'Building scalable, component-driven applications using React.js, Next.js, TypeScript, Redux, and reusable UI architecture.',
  },
  {
    title: 'Backend & API Development',
    description:
      'Developing Python FastAPI REST APIs, microservices, request validation, and backend integrations for business applications.',
  },
  {
    title: 'State Management & Validation',
    description:
      'Managing application state with Redux Toolkit, Redux Saga, and Zustand while implementing form validation with Zod and React Hook Form.',
  },
  {
    title: 'Application Delivery',
    description:
      'Working with Docker, Git, GitHub, Jest, and CI/CD workflows to support consistent development, testing, and deployment.',
  },
]

export const skillGroups = [
  {
    title: 'Frontend Development',
    skills: [
      'React.js',
      'Next.js',
      'TypeScript',
      'JavaScript (ES6+)',
      'HTML5',
      'CSS3',
    ],
  },
  {
    title: 'State Management & Forms',
    skills: [
      'Redux',
      'Redux Toolkit',
      'Redux Saga',
      'Zustand',
      'React Hook Form',
      'TanStack Query',
      'Zod',
    ],
  },
  {
    title: 'Backend Development',
    skills: [
      'Python',
      'FastAPI',
      'REST APIs',
      'Microservices Architecture',
    ],
  },
  {
    title: 'Database',
    skills: [
      'MongoDB',
    ],
  },
  {
    title: 'Cloud, Testing & DevOps',
    skills: [
      'Amazon S3',
      'Socket.IO',
      'Docker',
      'Jest',
      'Cloudflare Turnstile',
      'CI/CD',
      'Git',
      'GitHub',
    ],
  },
]

export const experience = [
  {
    range: 'Aug 2024 — Present',
    title: 'Full Stack Developer',
    company: 'PANGROW (Product-Based)',
    location: 'India',
    points: [
      'Building enterprise-facing features using React.js, Next.js, TypeScript, and Python (FastAPI).',
      'Developing REST APIs and microservices using FastAPI and integrating them with frontend applications.',
      'Designing modular frontend architecture with reusable components and centralized state management.',
      'Implementing application workflows, API integrations, and backend functionality for product applications.',
      'Collaborating with product managers, designers, and QA engineers to deliver features in Agile sprints.',
      'Using Docker to maintain consistent development environments and support application deployment workflows.',
    ],
    tags: [
      'React.js',
      'Next.js',
      'TypeScript',
      'Python',
      'FastAPI',
      'Docker',
    ],
  },
  {
    range: 'Oct 2023 — Aug 2024',
    title: 'Web Developer',
    company: 'Grand View Research',
    location: 'India',
    points: [
      'Built and maintained product-based web applications using React.js, Next.js, TypeScript, and JavaScript.',
      'Developed real-time application features using Socket.IO.',
      'Managed application state using Redux for consistent data handling across components.',
      'Integrated Amazon S3 for secure application file and media storage, uploads, and retrieval.',
      'Implemented frontend functionality and API integrations for web applications.',
    ],
    tags: [
      'React.js',
      'Next.js',
      'TypeScript',
      'Redux',
      'Socket.IO',
      'Amazon S3',
    ],
  },
]

export const projects = [
  {
    title: 'Horizon',
    subtitle: 'Full Stack Application',
    company: 'PANGROW',
    description:
      'A full-stack application developed using Next.js, React, and TypeScript, featuring REST APIs, MongoDB integration, schema validation, shared state management, automated testing, and CAPTCHA-based security.',
    stack: [
      'Next.js',
      'React',
      'TypeScript',
      'MongoDB',
      'Zod',
      'Zustand',
      'Jest',
      'Cloudflare Turnstile',
    ],
    points: [
      'Built a full-stack application using Next.js, React, and TypeScript with REST APIs, application routing, and reusable components.',
      'Implemented Zod request and response validation for reliable API data handling.',
      'Integrated MongoDB for data storage and implemented pagination.',
      'Managed shared client-side state using Zustand.',
      'Developed Jest tests for application logic and API behavior.',
      'Secured forms and API workflows using Cloudflare Turnstile CAPTCHA against automated and abusive requests.',
    ],
  },
  {
    title: 'PANGROW CRM',
    subtitle: 'Customer Relationship Management',
    company: 'PANGROW',
    description:
      'A CRM application with a modular React frontend, centralized Redux state management, reusable form components, and Python FastAPI backend integration.',
    stack: [
      'React.js',
      'TypeScript',
      'Redux',
      'Python',
      'FastAPI',
      'Redux Saga',
      'React Hook Form',
      'Docker',
    ],
    points: [
      'Built a modular frontend architecture using React.js and TypeScript with reusable components.',
      'Implemented centralized, slice-based state management using Redux.',
      'Developed end-to-end CRUD workflows with reusable form components.',
      'Integrated frontend workflows with Python FastAPI backend services.',
      'Used Redux Saga for API handling and asynchronous application workflows.',
    ],
  },
  {
    title: 'Time Tracking',
    subtitle: 'Microservice Application',
    company: 'PANGROW',
    description:
      'A microservice-based employee management and time-tracking application supporting login/logout tracking, role management, and project assignment.',
    stack: [
      'React.js',
      'TypeScript',
      'Python',
      'REST APIs',
      'Docker',
    ],
    points: [
      'Built employee management features for login/logout tracking, role management, and project assignment.',
      'Developed Python REST APIs to manage employee activities and project assignments.',
      'Dockerized frontend and backend services for consistent development and deployment.',
    ],
  },
  {
    title: 'Chat Web Application',
    subtitle: 'Real-Time Communication',
    company: 'Grand View Research',
    description:
      'A real-time chat application featuring Socket.IO communication, Redux-based global state management, and Amazon S3 media storage.',
    stack: [
      'Next.js',
      'Redux',
      'Socket.IO',
      'Amazon S3',
    ],
    points: [
      'Built real-time chat features using Socket.IO.',
      'Managed application state using Redux.',
      'Integrated Amazon S3 for media uploads, storage, and retrieval.',
    ],
  },
]

export const education = {
  degree: 'Bachelor of Technology (B.Tech) in Information Technology',
  school: 'Netaji Subhash Engineering College (MAKAUT)',
  location: 'Kolkata',
  year: '2017',
}

export const resumeFile = '/Harsh_Shankar_Kumar_Resume.pdf'
