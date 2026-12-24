export const PROFILE = {
  name: 'Vaibhav Ramesh Kurhewar',
  shortName: 'Vaibhav',
  initials: 'VK',
  roles: ['Java Backend Developer', 'Full Stack Developer', 'Software Engineer'],
  location: 'Based in India',
  availability: 'Available for Software Developer Opportunities',
  heroHeading: 'Building Digital Experiences & Scalable Backend Systems.',
  heroSubheading:
    "I'm Vaibhav, a Computer Science graduate and software developer passionate about building efficient backend systems, REST APIs and full-stack applications.",
  aboutIntro:
    "I'm a Computer Science graduate with a strong interest in backend development and full-stack engineering. I enjoy solving problems, designing REST APIs, working with databases and developing scalable applications. I'm continuously improving my skills in Java, Spring Boot, Python and modern web technologies.",
  socials: {
    // Replace these placeholders with your actual profile URLs and email address
    github: 'https://github.com/Vab02',
    linkedin: 'https://www.linkedin.com/in/vaibhav-kurhewar-b46452246/',
    leetcode: 'https://leetcode.com/u/vaibhav_kurhewar/',
    email: 'vaibhavkurhewar@gmail.com',
  },
  // Set your Formspree endpoint (e.g., "https://formspree.io/f/your_form_id") to enable live form submissions
  contactFormEndpoint: 'https://formspree.io/f/mwlbaewp',
};

export const NAV_LINKS = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'leetcode', label: 'LeetCode' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export const SKILL_CATEGORIES = [
  {
    id: 'programming',
    title: 'Programming',
    description: 'Core languages for algorithmic problem solving and system logic.',
    accent: 'blue',
    items: [
      { name: 'Java', tag: 'Core & OOP' },
      { name: 'Python', tag: 'Scripting & Web' },
      { name: 'JavaScript', tag: 'ES6+ / Frontend' },
      { name: 'SQL', tag: 'Relational Queries' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    description: 'Frameworks and architectures for secure, scalable server-side services.',
    accent: 'violet',
    items: [
      { name: 'Spring Boot', tag: 'Microservices' },
      { name: 'Spring MVC', tag: 'Web Layer' },
      { name: 'Hibernate', tag: 'ORM / JPA' },
      { name: 'Flask', tag: 'Python Microframework' },
      { name: 'FastAPI', tag: 'Async APIs' },
      { name: 'REST APIs', tag: 'API Design' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    description: 'Modern UI libraries and responsive web standards.',
    accent: 'cyan',
    items: [
      { name: 'React.js', tag: 'Component UI' },
      { name: 'HTML5', tag: 'Semantic Markup' },
      { name: 'CSS3', tag: 'Responsive Layout' },
      { name: 'Bootstrap', tag: 'UI Toolkit' },
    ],
  },
  {
    id: 'database',
    title: 'Database',
    description: 'Relational data modeling, indexing, and persistence.',
    accent: 'blue',
    items: [
      { name: 'MySQL', tag: 'Production RDBMS' },
      { name: 'SQLite', tag: 'Embedded DB' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    description: 'Version control, containerization, API testing, and IDEs.',
    accent: 'violet',
    items: [
      { name: 'Git', tag: 'Version Control' },
      { name: 'GitHub', tag: 'Collaboration' },
      { name: 'Docker', tag: 'Containers' },
      { name: 'Postman', tag: 'API Testing' },
      { name: 'VS Code', tag: 'Code Editor' },
      { name: 'IntelliJ IDEA', tag: 'Java IDE' },
    ],
  },
];

export const CORE_CONCEPTS = [
  'OOP',
  'DSA',
  'JWT Authentication',
  'Microservices',
  'MVC Architecture',
];

export const PROJECTS = [
  {
    id: 'job-portal',
    title: 'Job Portal Application',
    subtitle: 'Full-Stack Recruitment Platform',
    description:
      'Developed a job portal application supporting candidate, recruiter and administrator roles. Implemented authentication, job management, job applications and resume management.',
    tech: ['Java', 'Spring Boot', 'React.js', 'MySQL', 'Microservices', 'JWT'],
    features: [
      'Role-based authentication',
      'JWT security',
      'Job posting and management',
      'Candidate application management',
      'Resume upload and download',
      'Microservices architecture',
    ],
    // Replace with actual GitHub repository URL when available
    githubUrl: 'https://github.com/vaibhav-kurhewar-placeholder/job-portal-application',
    isPlaceholderUrl: true,
    accent: 'from-blue-500/20 via-violet-500/10 to-transparent',
    badge: 'Featured Architecture',
  },
  {
    id: 'task-manager',
    title: 'Flask Task Management System',
    subtitle: 'Productivity & Workflow Web App',
    description:
      'Developed a task management web application with CRUD functionality, task status tracking, search and filtering.',
    tech: ['Python', 'Flask', 'SQLite', 'SQLAlchemy', 'Bootstrap'],
    features: [
      'Create and manage tasks',
      'Update and delete tasks',
      'Pending and completed status',
      'Search and filter functionality',
    ],
    // Replace with actual GitHub repository URL when available
    githubUrl: 'https://github.com/vaibhav-kurhewar-placeholder/task-management-system',
    isPlaceholderUrl: true,
    accent: 'from-violet-500/20 via-cyan-500/10 to-transparent',
    badge: 'Python & Flask',
  },
  {
    id: 'employee-manager',
    title: 'Employee Management System',
    subtitle: 'Enterprise Directory & Records App',
    description:
      'Developed an employee management application supporting employee CRUD operations with backend API integration.',
    tech: ['Java', 'Spring Boot', 'React.js', 'MySQL'],
    features: [
      'Full employee CRUD operations',
      'Spring Boot REST API integration',
      'MySQL relational persistence',
      'Responsive React.js interface',
    ],
    // Replace with actual GitHub repository URL when available
    githubUrl: 'https://github.com/vaibhav-kurhewar-placeholder/employee-management-system',
    isPlaceholderUrl: true,
    accent: 'from-cyan-500/20 via-blue-500/10 to-transparent',
    badge: 'Spring Boot + React',
  },
];

export const LEETCODE = {
  // Username and profile URL linked to PROFILE.socials.leetcode
  username: 'vaibhav_kurhewar',
  profileUrl: PROFILE.socials.leetcode,
  isPlaceholder: false,
  primaryLanguage: 'Java',
  // Public CORS-enabled endpoint for real-time browser updates (falls back to snapshot below)
  liveStatsEndpoint: 'https://leetcode-api-faisalshohag.vercel.app/vaibhav_kurhewar',
  stats: {
    easy: { solved: 72, total: 982 },
    medium: { solved: 41, total: 2166 },
    hard: { solved: 0, total: 1004 },
  },
  highlights: [
    { id: 'ranking', label: 'Global Ranking', value: '#1,573,914' },
    { id: 'streak', label: 'Max Streak', value: '15 Days' },
    { id: 'activeDays', label: 'Active Days', value: '62' },
  ],
  languages: [
    { name: 'Java', count: 105 },
    { name: 'MySQL', count: 6 },
    { name: 'C#', count: 2 },
    { name: 'JavaScript', count: 2 },
  ],
  topics: [
    { name: 'Array', count: 48 },
    { name: 'String', count: 25 },
    { name: 'Two Pointers', count: 24 },
    { name: 'Hash Table', count: 21 },
    { name: 'Tree', count: 15 },
    { name: 'Math', count: 13 },
    { name: 'Sorting', count: 13 },
    { name: 'DFS', count: 12 },
    { name: 'Linked List', count: 11 },
    { name: 'Stack', count: 9 },
    { name: 'Backtracking', count: 8 },
    { name: 'Dynamic Programming', count: 8 },
    { name: 'Binary Search', count: 8 },
    { name: 'BFS', count: 7 },
    { name: 'Sliding Window', count: 7 },
    { name: 'Bit Manipulation', count: 7 },
  ],
  recentSolved: [
    { title: 'Minimum Size Subarray Sum', slug: 'minimum-size-subarray-sum', lang: 'Java' },
    { title: 'Container With Most Water', slug: 'container-with-most-water', lang: 'Java' },
    { title: 'Subarray Sum Equals K', slug: 'subarray-sum-equals-k', lang: 'Java' },
    { title: 'Sort Colors', slug: 'sort-colors', lang: 'Java' },
    { title: 'Longest Consecutive Sequence', slug: 'longest-consecutive-sequence', lang: 'Java' },
    { title: 'Two Sum', slug: 'two-sum', lang: 'Java' },
  ],
};

export const EDUCATION_TIMELINE = [
  {
    id: 'cdac',
    period: '2026',
    degree: 'CDAC Advanced Computing',
    institution: 'Centre for Development of Advanced Computing (CDAC)',
    status: 'Advanced Computing',
    description:
      'Intensive postgraduate training focused on enterprise software engineering, Java, Spring Boot, microservices architecture, RESTful web services, relational databases, and full-stack application development.',
    highlights: ['Enterprise Java & Spring Boot', 'Full-Stack Web Engineering', 'Database Design & SQL'],
  },
  {
    id: 'btech',
    period: '2023',
    degree: 'B.Tech – Computer Science Engineering',
    institution: 'Bachelor of Technology in Computer Science',
    status: 'Undergraduate Degree',
    description:
      'Built a strong academic foundation in core computer science fundamentals including Data Structures & Algorithms, Object-Oriented Programming, Database Management Systems, Operating Systems, and Software Engineering.',
    highlights: ['Data Structures & Algorithms', 'Object-Oriented Programming', 'DBMS & Software Engineering'],
  },
];

export const SERVICES = [
  {
    id: 'backend',
    title: 'Backend Development',
    description:
      'Designing resilient, maintainable server-side architectures and secure APIs built for performance.',
    points: [
      'REST API development',
      'Spring Boot applications',
      'Database integration',
      'Authentication and authorization',
    ],
    accent: 'blue',
  },
  {
    id: 'fullstack',
    title: 'Full Stack Development',
    description:
      'Bridging clean, responsive frontend interfaces with robust backend services for seamless user experiences.',
    points: [
      'React.js interfaces',
      'Backend integration',
      'Responsive web applications',
    ],
    accent: 'violet',
  },
  {
    id: 'database-api',
    title: 'REST API and Database Development',
    description:
      'Structuring relational schemas, optimizing queries, and validating endpoints for reliable data flow.',
    points: [
      'MySQL database design',
      'SQL queries',
      'API development and testing',
    ],
    accent: 'cyan',
  },
];

export const INSPIRATION_QUOTES = [
  {
    id: 'zoro',
    character: 'Roronoa Zoro',
    anime: 'One Piece',
    quote: 'There is nothing in this world that I cannot cut.',
    quoteType: 'Paraphrased Translation',
    sourceNote:
      'Shortened popular translation of Zoro’s Dressrosa "Sanzen Sekai" speech ("Over the nine mountains and eight seas... there’s nothing I can’t cut!").',
    themes: ['Discipline', 'Determination', 'Strength'],
    image: '/images/inspiration/zoro.jpg',
    imageAlt: 'Original anime-inspired silhouette artwork of a swordsman beneath a full moon surrounded by emerald wind',
    featured: true,
    accent: {
      border: 'hover:border-emerald-400/45',
      glow: 'from-emerald-500/20 via-teal-500/5 to-transparent',
      badge: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300',
      quoteIcon: 'text-emerald-400',
      tag: 'border-emerald-500/20 bg-emerald-500/[0.08] text-emerald-200',
    },
  },
  {
    id: 'luffy',
    character: 'Monkey D. Luffy',
    anime: 'One Piece',
    quote: "I'm gonna be King of the Pirates!",
    quoteType: 'Official Translation',
    sourceNote: 'Standard English dub/translation of Luffy’s signature declaration ("Kaizoku-ō ni ore wa naru!").',
    themes: ['Ambition', 'Freedom', 'Dreams'],
    image: '/images/inspiration/luffy.jpg',
    imageAlt: 'Original anime-inspired silhouette artwork of an adventurer at a ship bow facing a golden sunset ocean',
    featured: false,
    accent: {
      border: 'hover:border-amber-400/45',
      glow: 'from-amber-500/20 via-rose-500/5 to-transparent',
      badge: 'border-amber-500/30 bg-amber-500/10 text-amber-300',
      quoteIcon: 'text-amber-400',
      tag: 'border-amber-500/20 bg-amber-500/[0.08] text-amber-200',
    },
  },
  {
    id: 'naruto',
    character: 'Naruto Uzumaki',
    anime: 'Naruto',
    quote: "I'm not gonna run away. I never go back on my word!",
    quoteType: 'Translation Excerpt',
    sourceNote: 'Excerpt from Naruto’s iconic vow: "...I never go back on my word! That’s my nindō, my ninja way!"',
    themes: ['Perseverance', 'Never Giving Up'],
    image: '/images/inspiration/naruto.jpg',
    imageAlt: 'Original anime-inspired silhouette artwork of a determined shinobi overlooking a misty valley at dusk',
    featured: false,
    accent: {
      border: 'hover:border-orange-400/45',
      glow: 'from-orange-500/20 via-amber-500/5 to-transparent',
      badge: 'border-orange-500/30 bg-orange-500/10 text-orange-300',
      quoteIcon: 'text-orange-400',
      tag: 'border-orange-500/20 bg-orange-500/[0.08] text-orange-200',
    },
  },
  {
    id: 'levi',
    character: 'Levi Ackerman',
    anime: 'Attack on Titan',
    quote:
      "The only thing we're allowed to do is believe that we won't regret the choice we made.",
    quoteType: 'Paraphrased Translation',
    sourceNote:
      'Widely quoted paraphrase from Season 1, Ep. 19 (subtitle wording: "No one ever knows how it will turn out. So choose for yourself, whichever decision you’ll regret the least.").',
    themes: ['Courage', 'Responsibility'],
    image: '/images/inspiration/levi.jpg',
    imageAlt: 'Original anime-inspired silhouette artwork of a scout captain on a misty forest branch under moonlight',
    featured: false,
    accent: {
      border: 'hover:border-cyan-400/45',
      glow: 'from-cyan-500/20 via-slate-500/5 to-transparent',
      badge: 'border-cyan-500/30 bg-cyan-500/10 text-cyan-300',
      quoteIcon: 'text-cyan-400',
      tag: 'border-cyan-500/20 bg-cyan-500/[0.08] text-cyan-200',
    },
  },
  {
    id: 'itachi',
    character: 'Itachi Uchiha',
    anime: 'Naruto',
    quote:
      'Self-sacrifice... A nameless shinobi who protects peace within its shadow. That is a true shinobi.',
    quoteType: 'English Translation',
    sourceNote: 'Commonly cited English translation reflecting Itachi’s philosophy of quiet sacrifice and duty.',
    themes: ['Sacrifice', 'Wisdom'],
    image: '/images/inspiration/itachi.jpg',
    imageAlt: 'Original anime-inspired silhouette artwork of a cloaked shinobi with crows under a crimson twilight moon',
    featured: false,
    accent: {
      border: 'hover:border-rose-400/45',
      glow: 'from-rose-500/20 via-violet-500/5 to-transparent',
      badge: 'border-rose-500/30 bg-rose-500/10 text-rose-300',
      quoteIcon: 'text-rose-400',
      tag: 'border-rose-500/20 bg-rose-500/[0.08] text-rose-200',
    },
  },
];

export const MORE_INSPIRATION_QUOTES = [
  {
    id: 'itachi-perception',
    character: 'Itachi Uchiha',
    anime: 'Naruto',
    quote:
      "People live their lives bound by what they accept as correct and true. That's how they define 'reality.'",
    quoteType: 'English Translation',
    themes: ['Perspective', 'Understanding'],
  },
  {
    id: 'levi-subtitle',
    character: 'Levi Ackerman',
    anime: 'Attack on Titan',
    quote: 'No one knows what the outcome will be. So choose whatever you’ll regret the least.',
    quoteType: 'Subtitle Translation',
    themes: ['Judgment', 'Resolve'],
  },
  {
    id: 'zoro-full',
    character: 'Roronoa Zoro',
    anime: 'One Piece',
    quote:
      'The nine mountains and eight seas constitute one world! A thousand of them form a small chiliocosm!',
    quoteType: 'Translation Excerpt',
    themes: ['Focus', 'Mastery'],
  },
];
