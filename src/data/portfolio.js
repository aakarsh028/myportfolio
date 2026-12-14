/**
 * ============================================================================
 *  EDITABLE PORTFOLIO CONFIGURATION
 *  ----------------------------------------------------------------------------
 *  Update this single file to customize your entire portfolio.
 *  After editing, commit & push to GitHub and Vercel will auto-deploy.
 * ============================================================================
 */

export const portfolioData = {
  // 1. Personal Profile & Contact
  profile: {
    name: 'Aakarsh Kr. Jindal',
    initials: 'AJ',
    role: 'Full-Stack Web Developer',
    tagline:
      'Building and deploying full-stack web applications with JavaScript, Next.js, Tailwind CSS, Supabase, and PostgreSQL.',
    about:
      'Full-stack web developer focused on turning everyday workflows into clean, reliable web applications—experienced across backend integration, Google OAuth, PostgreSQL Row-Level Security, and product QA testing through personal projects and an internship.',
    location: 'Kolkata · Open to Remote',
    availability: {
      active: true,
      label: 'Open to opportunities',
    },
    email: 'akkuaakarsh28@gmail.com',
    resumeUrl:
      'https://drive.google.com/file/d/1iu_PnwO2kaXvTgHP3m4HfIFInpP6bG8L/view?usp=drivesdk',
  },

  // 2. Social & Developer Links
  socials: {
    github: {
      label: 'GitHub',
      handle: '@aakarsh028',
      url: 'https://github.com/aakarsh028',
    },
    linkedin: {
      label: 'LinkedIn',
      handle: 'in/aakarsh10',
      url: 'https://www.linkedin.com/in/aakarsh10',
    },
    // Optional extra link (leave url empty "" to hide)
    website: {
      label: 'X / Twitter',
      handle: '',
      url: '',
    },
  },

  // 3. Projects (Main Focus — ordered top to bottom)
  // Set `featured: true` for a wide 2-column Bento showcase card on desktop.
  // Set `category` to one of: 'Full-Stack' | 'Frontend' | 'Backend'
  projects: [
    {
      id: 'drive-vault',
      title: 'DriveVault',
      subtitle: 'Event Photo Link Organizer & Cloud Vault',
      featured: true,
      category: 'Full-Stack',
      year: '2026',
      accent: 'indigo', // 'indigo' | 'emerald' | 'slate'
      problem:
        'Event photo Drive links get buried in group chats and lost across devices, while forcing sign-up upfront adds friction when someone just wants to save a link quickly.',
      solution:
        'Built a guest-first Drive link vault where anyone can save and search albums immediately, with optional email/password or Google OAuth sync backed by a cloud database on Vercel.',
      summary:
        'A full-stack vault for Google Drive event photo links with instant Guest Mode and cross-device cloud backup.',
      highlights: [
        'Instant Guest Mode with seamless migration to permanent accounts',
        'Email/password and Google OAuth authentication for cross-device backup',
        'Structured category filtering, search, and Drive link validation deployed on Vercel',
      ],
      stack: ['HTML', 'CSS', 'JavaScript', 'Google OAuth', 'Vercel'],
      githubUrl: 'https://github.com/aakarsh028/memoriesvault',
      liveUrl: 'https://memoriesvault.vercel.app',
      previewLines: [
        'GET  /api/links        -> 200 OK (synced)',
        'POST /api/auth/login   -> session verified',
        'MODE guest -> account  -> links preserved',
      ],
    },
    {
      id: 'hackmatch',
      title: 'HackMatch',
      subtitle: 'Full-Stack Teammate-Finding Application',
      featured: false,
      category: 'Full-Stack',
      year: '2026',
      accent: 'indigo',
      problem:
        'Finding reliable hackathon teammates by required skills, event mode, or team constraints across scattered group chats is slow and disorganized.',
      solution:
        'Built a full-stack teammate-finding platform with Google OAuth sign-in, team join requests and invitations, team-capacity rules, PostgreSQL Row-Level Security, and Cloudflare Turnstile validation.',
      summary:
        'A student hackathon platform for finding teammates, managing teams, and enforcing access constraints securely.',
      highlights: [
        'Google OAuth sign-in with team creation, join requests, invitations & capacity rules',
        'PostgreSQL Row-Level Security (RLS) and database rules enforcing membership constraints',
        'Cloudflare Turnstile bot protection with frontend input and URL validation',
      ],
      stack: [
        'HTML',
        'CSS',
        'JavaScript',
        'Supabase',
        'PostgreSQL',
        'Google OAuth',
        'Cloudflare Turnstile',
        'Vercel',
      ],
      githubUrl: 'https://github.com/aakarsh028/hackmatch',
      liveUrl: 'https://hackmatch-me.vercel.app',
    },
    {
      id: 'campus-hub',
      title: 'Campus Hub',
      subtitle: 'Clubs, Events Timeline & Exam Notice Portal',
      featured: false,
      category: 'Frontend',
      year: '2026',
      accent: 'emerald',
      problem:
        'Students had to chase scattered physical notice boards and separate club Instagram pages with no unified timeline to anticipate when recurring events happen each year.',
      solution:
        'Built a single event-first hub pairing upcoming club timelines with prior-year reference dates, lightweight exam reminders, and a multi-user admin portal for club leads.',
      summary:
        'A unified campus events and clubs portal with chronological timelines, exam reminders, and role-based updates.',
      highlights: [
        'Event-first timeline sorting upcoming & past-year club activities',
        'Dedicated exam notice strip and interactive reminder modal',
        'Role-based multi-user admin portal with persistent theme & state',
      ],
      stack: ['HTML', 'CSS', 'JavaScript', 'Netlify'],
      githubUrl: '',
      liveUrl: 'https://technobuzz.netlify.app',
    },
    {
      id: 'scroll-based-car',
      title: 'Scroll-Driven Hero Animation',
      subtitle: 'Interactive Car Showcase',
      featured: false,
      category: 'Frontend',
      year: '2026',
      accent: 'slate',
      problemLabel: 'Hobby Project',
      problem:
        'Personal exploration into turning static hero sections into responsive, scroll-driven product storytelling without choppy animations.',
      solution:
        'Created scroll-responsive animation sequences using the GSAP animation library inside a Next.js and Tailwind CSS showcase deployed on GitHub Pages.',
      summary:
        'An interactive scroll-driven car animation website built as a personal frontend motion experiment.',
      highlights: [
        'Scroll-responsive animation sequences built with GSAP',
        'Responsive hero layout styled with Tailwind CSS in Next.js',
        'Built and deployed through GitHub Pages',
      ],
      stack: ['Next.js', 'GSAP', 'Tailwind CSS', 'GitHub Pages'],
      githubUrl: 'https://github.com/aakarsh028/scroll-based-car',
      liveUrl: 'https://aakarsh028.github.io/scroll-based-car/',
    },
    {
      id: 'local-issue-tracker',
      title: 'Local Issue Tracker',
      subtitle: 'Civic Reporting & Status Workflow',
      featured: false,
      category: 'Frontend',
      year: '2026',
      accent: 'emerald',
      problem:
        'Local civic complaints often lack transparent tracking once submitted, leaving residents unsure whether an issue is being addressed.',
      solution:
        'Built interactive reporting and issue-tracking workflows with dedicated citizen and authority views tracking Pending -> In Progress -> Resolved statuses.',
      summary:
        'A civic issue-reporting and tracking platform built for transparent local problem resolution.',
      highlights: [
        'Citizen submission workflow with category, location, and description',
        'Authority dashboard to manage Pending -> In Progress -> Resolved states',
        'Live status visibility for submitted reports',
      ],
      stack: ['HTML', 'CSS', 'JavaScript', 'GitHub Pages'],
      githubUrl: 'https://github.com/aakarsh028/local-issue-tracker',
      liveUrl: 'https://aakarsh028.github.io/local-issue-tracker/',
    },
  ],

  // Shows a balanced "More on GitHub" Bento card when a filtered grid has an odd count
  showGithubMoreCard: true,

  // 4. Experience
  experience: [
    {
      period: 'Aug 2026 · 1 month',
      role: 'Product Testing Intern',
      company: 'FlashSkool Edu Pvt. Ltd.',
      highlights: [
        'Identified and reported 30–40+ product issues across UI and functionality, including incorrect AI chatbot responses and failures to retrieve relevant data; most were fixed or incorporated.',
        'Proposed 3+ new product features, all accepted for implementation.',
        'Documented and tracked reported issues through GitHub, communicating findings for review and follow-up by the product team.',
      ],
    },
    {
      period: '2025 — Present',
      role: 'Full-Stack Web Developer',
      company: 'Independent Projects',
      highlights: [
        'Built and deployed 5+ web applications across Vercel, Netlify, and GitHub Pages using HTML, CSS, JavaScript, Next.js, Tailwind CSS, Supabase, and PostgreSQL.',
        'Implemented authentication flows (Google OAuth), PostgreSQL Row-Level Security, and spam protection via Cloudflare Turnstile.',
      ],
    },
  ],

  // 5. Technical Stack (Strictly matching resume skills & tools used)
  skills: [
    {
      group: 'Languages & Frontend',
      items: ['JavaScript', 'Java', 'C', 'C++', 'HTML', 'CSS', 'Next.js', 'Tailwind CSS', 'GSAP'],
    },
    {
      group: 'Backend, Auth & Security',
      items: [
        'Supabase',
        'Firebase',
        'PostgreSQL',
        'PostgreSQL RLS',
        'Google OAuth',
        'Cloudflare Turnstile',
        'Input Validation',
      ],
    },
    {
      group: 'Tools & Deployment',
      items: ['Git', 'GitHub', 'VS Code', 'Vercel', 'Netlify', 'GitHub Pages'],
    },
  ],

  // 6. Education (Details section)
  education: [
    {
      period: 'Ongoing',
      degree: 'Bachelor of Technology (B.Tech)',
      institution: 'Techno India, Salt Lake, Kolkata',
      details:
        'Undergraduate engineering degree focused on software systems, databases, testing, and full-stack web development.',
    },
    {
      period: '2023 · 2025',
      degree: 'ISC — Class XII (2025) & ICSE — Class X (2023)',
      institution: 'Douglas Memorial Higher Secondary School',
      details: 'Completed secondary and higher secondary education.',
    },
  ],
};
