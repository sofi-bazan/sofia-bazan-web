// Site texts in English. Same structure as es.js.
const en = {
  meta: {
    title: 'Sofía Bazán · Software Developer',
    description:
      'Portfolio of Sofía Bazán, a software developer from Mendoza, Argentina, focused on data analysis and testing / QA automation.',
  },

  skipLink: 'Skip to content',

  nav: {
    label: 'Main navigation',
    home: 'Home',
    about: 'About',
    projects: 'Projects',
    contact: 'Contact',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
  },

  theme: {
    toLight: 'Switch to light mode',
    toDark: 'Switch to dark mode',
  },

  lang: {
    switch: 'Cambiar a español',
  },

  common: {
    downloadCv: 'Download CV',
    pendingLink: 'Link coming soon',
    newTab: '(opens in a new tab)',
  },

  hero: {
    greeting: 'Hi there!',
    iam: "I'm",
    role: 'Software Developer · Data & QA',
    tagline:
      "I focus on data analysis and testing / QA automation. I'm looking for my first role as a Data Analyst or QA Trainee / Junior.",
    location: 'Mendoza, Argentina · Available for remote work',
    ctaProjects: 'See projects',
    statsLabel: 'Quick facts',
    stats: {
      projects: 'projects',
      english: 'English',
    },
  },

  about: {
    eyebrow: 'Who am I?',
    title: 'About me',
    photoAlt: 'Photo of Sofía Bazán',
    p1: "I'm a software developer from Mendoza, Argentina. I studied the University Technical Degree in Software Development at ITU – UNCuyo: I've passed all my courses and only the professional internship is left.",
    p2: "I'm interested in data analysis and testing / QA automation. Right now I'm learning advanced SQL, Python for data (pandas) and pytest.",
    info: {
      location: 'Location',
      locationValue: 'Mendoza, Argentina',
      email: 'Email',
      languages: 'Languages',
      languagesValue: 'Spanish (native) · English (B2)',
      availability: 'Availability',
      availabilityValue: 'Remote work',
    },
  },

  skills: {
    eyebrow: 'What I use',
    title: 'Skills',
    groups: {
      main: 'Core',
      extra: 'Extras',
      learning: 'Currently learning',
    },
    inProgress: 'in progress',
    items: {
      advancedSql: 'Advanced SQL',
      pandas: 'Python for data (pandas)',
    },
  },

  projects: {
    eyebrow: 'What we built',
    title: 'Projects',
    team: 'Team',
    solo: 'Solo',
    repo: 'Repository',
    demo: 'Demo',
    site: 'Visit site',
    techLabel: 'Technologies',
    myRole: 'My role',
    items: {
      nacar: {
        title: 'Nacar Atelier',
        description:
          'Online store with WhatsApp inquiries and an admin panel for an accessories brand from Mendoza. Built for a real client.',
        aiNote: 'Built with AI assistance (Claude Code)',
        role: [
          'Requirements gathering and documentation',
          'Review and testing of every stage',
          'Defect reporting',
          'Deployment',
        ],
      },
      farmastock: {
        title: 'FarmaStock',
        aiNote: 'The Playwright test suite was written with AI assistance.',
        description:
          'Capstone project for the Metodología y Testing course (ITU – UNCuyo). We built a web-based stock management system for pharmacies, with expiry and minimum-stock alerts, total inventory value and integration with the public OpenFDA API. It includes an automated Playwright test suite (UI, API, mocking and regression).',
      },
      tallerya: {
        title: 'TallerYa',
        description: 'We built an Android marketplace app for auto parts, using an MVVM architecture.',
      },
      secureInventory: {
        title: 'Secure Inventory Ecosystem',
        description:
          "Capstone project for the EGI course: a system to keep an inventory of the computers in ITU's computer labs, with centralized authentication. We built a Flask backend deployed on Kubernetes (Minikube) with Docker, in an environment with MongoDB, SQL Server, Active Directory and pfSense.",
      },
      taskManager: {
        title: 'React Task Manager',
        description:
          'Solo final project for the UTN FRBA React course: a task management app built with React, React Router, Context API and Firebase.',
      },
    },
  },

  experience: {
    eyebrow: 'My path',
    title: 'Experience & education',
    types: {
      work: 'Work',
      education: 'Education',
    },
    items: {
      consultancy: {
        period: 'Feb 2025 – Jul 2026',
        title: 'Consulting Assistant (remote)',
        org: 'Consulting firm',
        description:
          'Information management and digital support using Excel, Google Drive, Canva, Genially and generative AI.',
      },
      itu: {
        period: '2023 – 2026',
        title: 'University Technical Degree in Software Development',
        org: 'ITU – UNCuyo',
        description: 'All courses passed. Only the professional internship is left.',
      },
    },
  },

  certifications: {
    eyebrow: 'What I studied',
    title: 'Courses & certifications',
    // Course names live in src/data/certifications.js (kept in Spanish, as on the certificates).
  },

  contact: {
    eyebrow: "Let's talk",
    title: 'Contact',
    text: 'Have an opportunity or just want to chat? Reach out through whichever channel you prefer.',
    bubble: 'Say hi!',
  },

  footer: {
    madeWith: 'Built with React and Tailwind CSS',
    backToTop: 'Back to top',
    social: 'Social',
  },
}

export default en
