export const profile = {
  name: 'Aryan Kumar Barnwal',
  firstName: 'Aryan',
  profileName: 'Mr. ARB',
  role: 'Frontend Developer',
  batch: "B.Tech CSE '27",
  location: 'Pathankot, Punjab, India',
  email: 'erbarnwal.work@gmail.com',
  phone: '+91 6207833491',
  phoneHref: 'tel:+916207833491',
  github: 'https://github.com/Aryan8915s',
  linkedin: 'https://www.linkedin.com/in/aryan-kumar-barnwal-09336a3b6/',
  resume: '/resume.pdf',
  emsLive: 'https://ems-0dda.onrender.com',
  emsRepo: 'https://github.com/Aryan8915s/EMS',
}

export const navLinks = [
  { label: 'home', href: '#home' },
  { label: 'projects', href: '#projects' },
  { label: 'skills', href: '#skills' },
  { label: 'about', href: '#about' },
  { label: 'contact', href: '#contact' },
]

export const ems = {
  title: 'Employee Management System',
  subtitle: 'Role-based task management web app',
  year: '2026',
  description:
    'A frontend-only employee management app with separate Admin and Employee dashboards. Admins create tasks and assign them to team members; employees accept, complete, or mark tasks as failed — with live status counts updating on both dashboards.',
  features: [
    'Separate Admin & Employee dashboards with role-based login and routing',
    'Admins create tasks and assign them to employees',
    'Employees accept, complete, or mark tasks as failed',
    'Live task counters — New, Active, Completed, Failed',
    'State and session persist in the browser via localStorage',
  ],
  tech: ['React 19', 'Vite 8', 'Tailwind CSS 4', 'Context API', 'React Router', 'localStorage'],
  demo: 'admin@me.com / 123  ·  employee1@gmail.com / 12345',
  live: 'https://ems-0dda.onrender.com',
  repo: 'https://github.com/Aryan8915s/EMS',
  shots: [
    {
      src: '/projects/ems-admin-dashboard.png',
      label: 'Admin dashboard',
      alt: 'Employee Management System admin dashboard with task counts and a create task form',
    },
    {
      src: '/projects/ems-employee-dashboard.png',
      label: 'Employee dashboard',
      alt: 'Employee Management System employee dashboard with assigned task counts and task list',
    },
    {
      src: '/projects/ems-login.png',
      label: 'Login screen',
      alt: 'Employee Management System login screen with an admin and employee role toggle',
    },
  ],
}

export const otherProjects = [
  {
    title: 'AI Chatbot',
    description:
      'RocketBot is a conversational AI chatbot built with Python, LangChain, OpenRouter and Streamlit. It keeps session-based conversation history and returns real-time AI-generated replies through a clean, interactive chat interface.',
    tech: ['Python', 'LangChain', 'OpenRouter', 'Streamlit'],
    links: [
      { label: 'Live Demo', href: 'https://chatbot-rocketbot.streamlit.app/',icon:'streamlit' },
      { label: 'Source code', href: 'https://github.com/Aryan8915s/ChatBot' },

    ],
  },
  {
    title: 'Notes App',
    description:
      'A responsive note-taking app with a split-screen layout. Add notes with a title and details, view them as cards, and delete notes — built with React state and Tailwind CSS.',
    tech: ['React 19', 'Vite', 'Tailwind CSS 4'],
    links: [
      { label: 'Source code', href: 'https://github.com/Aryan8915s/notes-app' },
    ],
  },
  {
    title: 'React Gallery',
    description:
      'A responsive image gallery that fetches paginated photos from the Picsum API with Axios, showing a loading state and Prev / Next page controls.',
    tech: ['React 19', 'Vite', 'Tailwind CSS 4', 'Axios'],
    links: [
      { label: 'Source code', href: 'https://github.com/Aryan8915s/react-gallery' },
    ],
  }
]

export const skillGroups = [
  {
    title: 'Frontend',
    accent: 'from-emerald-400 to-cyan-400',
    skills: [
      'React.js',
      'JavaScript (ES6+)',
      'Tailwind CSS',
      'HTML5',
      'CSS3',
      'Vite',
      'React Router',
      'Context API',
    ],
  },
  {
    title: 'Tools & workflow',
    accent: 'from-cyan-400 to-sky-400',
    skills: ['Git', 'GitHub', 'VS Code', 'Chrome DevTools', 'REST APIs', 'localStorage'],
  },
  {
    title: 'Python & AI',
    accent: 'from-violet-400 to-fuchsia-400',
    skills: ['Python', 'LangChain', 'OpenRouter', 'Streamlit'],
  },
]
