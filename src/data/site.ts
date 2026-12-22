export const site = {
  url: 'https://luchrv.dev',
  name: 'Evers Rivero',
  logo: 'ER',
  role: 'Senior Software Architect & Full Stack Engineer',
  title: 'Evers Rivero — Senior Software Architect & Full Stack Engineer',
  description:
    'Evers Rivero is a Senior Software Architect and Full Stack Engineer with 20+ years of experience building scalable systems, cloud architectures and reliable digital products.',
  availability: 'Open to freelance projects & full-time roles',
  location: 'Lima, Peru',
  yearsOfExperience: '20+ years of experience',
  hero: {
    eyebrow: 'Open to freelance projects & full-time roles',
    titleBefore: 'I build software that ',
    titleAccent: 'moves businesses',
    titleAfter: ' forward.',
    subtitleBefore: 'Senior Software Architect & Full Stack Engineer. ',
    subtitle:
      '20+ years designing and building scalable systems, cloud architectures and digital products that teams can rely on.',
    primaryCta: { label: 'Get in touch', href: '#contact' },
    secondaryCta: { label: 'About me', href: '#about' },
    stats: [
      { value: '20+', label: 'Years of experience' },
      { value: 'Go · NestJS', label: 'Core stack' },
      { value: 'Full Stack', label: 'End-to-end delivery' },
    ],
  },
  expertise: [
    {
      icon: 'code',
      title: 'Product Engineering',
      description:
        'Web applications, APIs, integrations and business systems — from database design to interfaces people actually enjoy using.',
    },
    {
      icon: 'cloud',
      title: 'Cloud Architecture',
      description:
        'Scalable architectures, containerized deployments and cloud infrastructure with Kubernetes, Docker and leading cloud providers.',
    },
    {
      icon: 'automation',
      title: 'Intelligent Automation',
      description:
        'Process automation, system integrations and AI-assisted solutions that remove manual work and connect the tools your business already uses.',
    },
  ],
  stack: [
    { category: 'Backend', items: ['Go', 'NestJS', 'Node.js', 'PHP', 'Laravel', 'Symfony', 'Python', 'Java'] },
    { category: 'Frontend', items: ['TypeScript', 'React', 'Angular', 'JavaScript', 'Flutter', 'HTML / CSS'] },
    { category: 'Databases', items: ['PostgreSQL', 'MySQL', 'MongoDB', 'SQL Server'] },
    {
      category: 'Cloud & DevOps',
      items: ['Kubernetes', 'Docker', 'Google Cloud', 'AWS', 'Azure', 'Git', 'Linux'],
    },
  ],
  about: {
    headingBefore: 'A bit about ',
    headingAccent: 'who I am',
    paragraphs: [
      'I’m Evers Rivero, a Senior Software Architect and Full Stack Engineer based in Lima, Peru, with more than 20 years building software systems. I started in IT infrastructure and application development in 2004 and have since worked across public health, telecom, consulting and product teams.',
      'Today I lead and build web applications and services with Go, NestJS, TypeScript, Angular and PHP, backed by Docker, Kubernetes and a strong focus on reliable, maintainable systems. I enjoy working with teams that value good engineering practices, continuous learning and respect for people.',
    ],
    experience: [
      { company: 'Amaris Consulting', role: 'Full Stack Developer', period: '2022 — Present' },
      { company: 'Freyresoft', role: 'Research & Development Manager', period: '2018 — Present' },
      { company: 'Telecomunicaciones & Tracker', role: 'Software Development Manager', period: '2016 — 2018' },
      { company: 'Corporación 4RS', role: 'Senior Software Developer', period: '2014 — 2016' },
      { company: 'INPSASEL', role: 'Development Analyst', period: '2007 — 2014' },
    ],
  },
  contact: {
    eyebrow: 'Get in touch',
    headingLine1: 'Let’s work',
    headingLine2: 'together',
    text: 'I’m open to freelance projects and full-time opportunities. Whether you need a scalable backend, a cloud architecture review or end-to-end product engineering, let’s talk.',
    email: 'luchrv@gmail.com',
    github: 'https://github.com/luchrv',
    githubLabel: 'github.com/luchrv',
    linkedin: 'https://www.linkedin.com/in/eversrivero/',
    linkedinLabel: 'linkedin.com/in/eversrivero',
  },
  analytics: {
    enabled: true,
    gaId: 'G-87R5B38JX4',
  },
} as const;
