export const profile = {
  origin: 'https://luchrv.dev',
  person: {
    name: 'Evers Rivero',
    initials: 'ER',
    role: 'Senior Software Architect & Full Stack Engineer',
  },
  seo: {
    title: 'Evers Rivero — Senior Software Architect & Full Stack Engineer',
    description:
      'Evers Rivero is a Senior Software Architect and Full Stack Engineer with 20+ years of experience building scalable systems, cloud architectures and reliable digital products.',
    image: 'https://luchrv.dev/og-image.png',
    locale: 'en_US',
  },
  hero: {
    availability: 'Open to freelance projects & full-time roles',
    titleStart: 'I build software that ',
    titleAccent: 'moves businesses',
    titleEnd: ' forward.',
    roleLead: 'Senior Software Architect & Full Stack Engineer. ',
    summary:
      '20+ years designing and building scalable systems, cloud architectures and digital products that teams can rely on.',
    actions: [
      { label: 'Get in touch', anchor: '#contact', style: 'solid' },
      { label: 'About me', anchor: '#about', style: 'outline' },
    ],
    facts: [
      { value: '20+', label: 'Years of experience' },
      { value: 'Go · NestJS', label: 'Core stack' },
      { value: 'Full Stack', label: 'End-to-end delivery' },
    ],
    badge: 'Based in Lima, Peru',
  },
  capabilities: {
    eyebrow: 'What I do',
    heading: 'Expertise',
    items: [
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
  },
  toolbox: {
    eyebrow: 'Toolbox',
    heading: 'Tech stack',
    groups: [
      { name: 'Backend', tools: ['Go', 'NestJS', 'Node.js', 'PHP', 'Laravel', 'Symfony', 'Python', 'Java'] },
      { name: 'Frontend', tools: ['TypeScript', 'React', 'Angular', 'JavaScript', 'Flutter', 'HTML / CSS'] },
      { name: 'Databases', tools: ['PostgreSQL', 'MySQL', 'MongoDB', 'SQL Server'] },
      {
        name: 'Cloud & DevOps',
        tools: ['Kubernetes', 'Docker', 'Google Cloud', 'AWS', 'Azure', 'Git', 'Linux'],
      },
    ],
  },
  background: {
    eyebrow: 'About me',
    headingStart: 'A bit about ',
    headingAccent: 'who I am',
    story: [
      'I’m Evers Rivero, a Senior Software Architect and Full Stack Engineer based in Lima, Peru, with more than 20 years building software systems. I started in IT infrastructure and application development in 2004 and have since worked across public health, telecom, consulting and product teams.',
      'Today I lead and build web applications and services with Go, NestJS, TypeScript, Angular and PHP, backed by Docker, Kubernetes and a strong focus on reliable, maintainable systems. I enjoy working with teams that value good engineering practices, continuous learning and respect for people.',
    ],
    timelineTitle: 'Experience',
    timeline: [
      { role: 'Full Stack Developer', company: 'Amaris Consulting', period: '2022 — Present' },
      { role: 'Research & Development Manager', company: 'Freyresoft', period: '2018 — Present' },
      { role: 'Software Development Manager', company: 'Telecomunicaciones & Tracker', period: '2016 — 2018' },
      { role: 'Senior Software Developer', company: 'Corporación 4RS', period: '2014 — 2016' },
      { role: 'Development Analyst', company: 'INPSASEL', period: '2007 — 2014' },
    ],
  },
  contact: {
    eyebrow: 'Get in touch',
    headingLines: ['Let’s work', 'together'],
    message:
      'I’m open to freelance projects and full-time opportunities. Whether you need a scalable backend, a cloud architecture review or end-to-end product engineering, let’s talk.',
    email: 'luchrv@gmail.com',
    profiles: [
      {
        label: 'linkedin.com/in/eversrivero',
        url: 'https://www.linkedin.com/in/eversrivero/',
        network: 'linkedin',
      },
      {
        label: 'github.com/luchrv',
        url: 'https://github.com/luchrv',
        network: 'github',
      },
    ],
  },
  structuredDataTopics: [
    'Software Architecture',
    'Full Stack Development',
    'Cloud Architecture',
    'Kubernetes',
    'Go',
    'NestJS',
    'TypeScript',
    'Automation',
  ],
  analytics: {
    enabled: true,
    measurementId: 'G-87R5B38JX4',
  },
} as const;
