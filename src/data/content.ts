export const profile = {
  name: 'Denys Mogyliuk',
  role: 'Front-end engineer',
  url: 'https://denysmogyliuk.github.io',
  greeting: 'Hi, my name is',
  tagline: 'I’m a frontend engineer in love with the Web, electronics, bicycles, and music.',
  intro:
    'I own products from the first idea to release. I bring the implementation ideas, take the decisions, ' +
    'and stay with the work until it ships — the screen, and the pricing, payments, and APIs when the feature needs them. ' +
    'I write most of the code with AI agents. The merge, the release, and anything that moves money stay with me. ' +
    'I am also interested in electronics: designing, building, and programming electronic devices.',
} as const

export type ExperienceProject = {
  summary: string
  highlights: string[]
}

export type Job = {
  company: string
  position: string
  start: string
  end: string
  projects: ExperienceProject[]
}

export const experience: Job[] = [
  {
    company: 'Skylum',
    position: 'Frontend engineer',
    start: 'Jun 2026',
    end: 'Present',
    projects: [
      {
        summary:
          'Print ordering inside Luminar. I owned it from the working idea to production, frontend and backend. People choose a print, pay, and a lab ships it.',
        highlights: [
          'Opened print sales in 230+ countries, in 23 languages, with local pricing.',
          'Checkout checks the price before payment, so a wrong amount cannot be charged.',
          'Made the catalog and checkout fast enough to sell: photo previews dropped from about 31 seconds to about 3, and a large order pays in one or two requests.',
        ],
      },
      {
        summary:
          'Luminar Community. Photographers publish before/after photos with the edits that made them. I owned the frontend from the first idea to the first production accounts in two months.',
        highlights: [
          'Delivered one Community frontend embedded in the web editor and Luminar Neo, and exposed as public post URLs.',
          'A shared post is a normal page, so links and previews work outside the app.',
          'Kept the feed usable as it grows, including on Safari.',
        ],
      },
      // {
      //   summary:
      //     'Enhance AI on skylum.com. A visitor drops in a photo, a model improves it on their own device, and they compare before and after. The photo stays on the device.',
      //   highlights: [
      //     'Took a finished WebAssembly build and made it the product: loading, a worker, memory, saved results, errors, and the page around it.',
      //     'Threaded WASM only runs on an isolated page, and those headers break the rest of the marketing site. Processing lives on its own page, with no third-party scripts — the same path in every browser.',
      //     'On iPhone the tab died with no error. The engine reserves about 1 GB, and a second full-size render finished it off. iOS gets a smaller size and one lighter pass, and a mark set before the risky work reports the crash if the tab never comes back.',
      //     'A short-lived token ties the result to the person who uploaded it, so signing in on a shared computer shows their photo.',
      //   ],
      // },
      {
        summary:
          'Luminar in the browser. I worked with WebAssembly and WebGPU, and built the shared base Community runs on.',
        highlights: [
          'Gave the editor and Community one design system, so the second product could ship without copying the UI.',
          'Fixed sign-in on skylum.com so people land in the editor instead of bouncing back to login.',
        ],
      },
      {
        summary:
          'Most of the code is written with AI agents. I own the decisions, the release, and anything that moves money.',
        highlights: [
          'Agents work from the project rules and the knowledge base.',
          'A finding gets reproduced before it ships. Merge and release stay with me.',
        ],
      },
    ],
  },
  {
    company: 'Niko Technologies',
    position: '',
    start: 'Nov 2025',
    end: 'Jun 2026',
    projects: [
      {
        summary:
          'Three product lines at once: e-commerce, an AI content generator, and an e-learning platform. ' +
          'Mostly frontend architecture, but also picked up NestJS on the backend side.',
        highlights: [
          'Set up the frontend structure for all three products from scratch — clear boundaries, shared utilities, zero copy-paste between teams.',
          'Cut API overhead by ~40% and sped up rendering by ~30% with TanStack Query and route-level code splitting.',
          'Built the AI generation UI start to finish: prompt editor, generation history, preview, and export.',
          'Brought Cursor AI into the team workflow — shaved ~20% off delivery time without touching code review standards.',
          'Wrote NestJS services for the backend: REST endpoints, business logic, and data contracts shared with the frontend.',
          'Did a few technical interviews and helped onboard new devs.',
        ],
      },
    ],
  },
  {
    company: 'Corpsoft',
    position: '',
    start: 'Apr 2024',
    end: 'Nov 2025',
    projects: [
      {
        summary:
          'Language app focused on speaking practice. The tricky part was real-time: live rooms, multi-user sessions, and keeping it all stable.',
        highlights: [
          'Built the frontend on Next.js 15 with SSR and Server Components.',
          'Shipped WebRTC speaking rooms — users practice pronunciation with live feedback.',
          'Added WebSocket-based multi-user sessions for group learning.',
          'Set up i18n and built an admin dashboard with role-based access.',
        ],
      },
      {
        summary:
          'Equipment management platform for an Olympic Games commission — tracking rental gear from warehouse to invoice.',
        highlights: [
          'Built a dashboard to monitor equipment: where it is, what condition it\'s in, and which add-ons are attached.',
          'Implemented the billing module for rentals and additional services.',
          'Ran client demos and led feature discussions to keep the scope on track.',
        ],
      },
      {
        summary:
          'Language-learning platform for travelers — lessons tied to real destinations and trip planning.',
        highlights: [
          'Built location search and selection so learners could pick where they want to study.',
          'Implemented teacher booking and lesson scheduling.',
          'Added hotel search and café ordering as part of the travel flow.',
        ],
      },
    ],
  },
  {
    company: 'Memcrab',
    position: '',
    start: 'Feb 2022',
    end: 'Apr 2024',
    projects: [
      {
        summary:
          'Sportswear e-commerce with 10M+ daily active users. Big catalog, high traffic, and a lot of moving parts on the frontend.',
        highlights: [
          'Built the SPA from the ground up — routing, UI components, forms, product flows.',
          'Wired up Google Analytics to track funnels, conversions, and where users drop off.',
          'Used Hotjar to spot friction in browsing and checkout, then fixed what mattered.',
          'Set up Sentry and frontend logging — made production debugging much less painful.',
          'Tightened up key e-commerce flows and cut perceived load time by ~30%.',
        ],
      },
    ],
  },
  {
    company: 'Progressio agency',
    position: '',
    start: 'Jul 2019',
    end: 'Feb 2022',
    projects: [
      {
        summary:
          'Agency work — different clients, different domains. Shipped a sports manager simulator and a handful of data-heavy apps.',
        highlights: [
          'Took projects from blank repo to production: architecture, dev, release, follow-up.',
          'Built frontend structures other devs could pick up and extend without a long onboarding.',
          'Reworked data-heavy UX flows where clients were losing users in critical steps.',
          'Worked closely with designers to keep decisions consistent across products.',
        ],
      },
    ],
  },
]

export type SkillGroup = { title: string; summary?: string; items: string[] }

export const skills: SkillGroup[] = [
  {
    title: 'AI Architecture',
    summary:
      'I write most of my code with AI agents, and I build the system that keeps their output safe to ship. ' +
      'Agents read a three-level knowledge base and a skill for the task. CI fails on a broken boundary, ' +
      'a missing translation, or a secret in a log. An agent’s finding gets reproduced before it ships. ' +
      'The commit, the release, and anything that moves money stay with me.',
    items: [
      'Context hierarchy',
      'AGENTS.md',
      'Agent skills',
      'Multi-agent review',
      'CI quality gates',
      'Human merge gates',
      'Claude Code',
      'Cursor',
      'MCP',
    ],
  },
  { title: 'Frontend Architecture', items: ['React', 'Next.js', 'TypeScript', 'JavaScript (ES6+)', 'HTML5', 'CSS3'] },
  { title: 'Backend', items: ['Node.js', 'NestJS', 'Medusa', 'PostgreSQL', 'Railway', 'AWS S3', 'REST API', 'Stripe'] },
  { title: 'Messaging', items: ['Iterable'] },
  { title: 'Styling & UI', items: ['Tailwind CSS', 'Sass/SCSS', 'CSS Modules', 'Bootstrap', 'Material UI'] },
  { title: 'State & Data Layer', items: ['TanStack Query', 'Zustand', 'Redux', 'Axios'] },
  { title: 'Performance & Scalability', items: ['SSR', 'React Server Components', 'Code Splitting', 'Rendering Optimization', 'Web Vitals', 'WebAssembly', 'WebGPU'] },
  { title: 'Real-time Systems', items: ['WebSocket', 'Socket.IO', 'SSE', 'WebRTC'] },
  { title: 'Testing', items: ['Jest', 'React Testing Library', 'Playwright'] },
  { title: 'Observability', items: ['Sentry', 'Google Analytics', 'Hotjar'] },
  { title: 'DevOps & Tooling', items: ['Docker', 'CI/CD', 'GitHub Actions', 'Git', 'Vite', 'Webpack'] },
]

export const languages = ['English — Upper-Intermediate (B2)']

export const education = [
  { year: '2013', name: 'Odessa National Polytechnic University' },
  { year: '', name: 'HTML Academy' },
]

export type ContactLink = {
  label: string
  value: string
  href: string
}

export const contacts: ContactLink[] = [
  { label: 'Email', value: 'denysmogyliuk@gmail.com', href: 'mailto:denysmogyliuk@gmail.com' },
  { label: 'Telegram', value: '@DenysMogyliuk', href: 'https://t.me/DenysMogyliuk' },
  { label: 'GitHub', value: 'DenysMogyliuk', href: 'https://github.com/DenysMogyliuk' },
  { label: 'LinkedIn', value: 'denis-moghiliuc', href: 'https://www.linkedin.com/in/denis-moghiliuc' },
]

export type Project = {
  name: string
  url: string
  description: string
  image: string
}

export const projects: Project[] = [
  {
    name: 'Luminar Printing',
    url: 'https://skylum.com/luminar/photo-printing',
    description: 'An order starts in Luminar and ends at a print lab. I owned it from the product idea to a live flow: setup, checkout, country pricing, and payment.',
    image: '/projects/luminar-printing.webp',
  },
  {
    name: 'Luminar Community',
    url: 'https://luminar.skylum.com/community',
    description: 'Photographers publish before/after photos with the edits that made them. The same frontend runs in the web editor and Luminar Neo. I owned it from the first idea to production.',
    image: '/projects/luminar-community.webp',
  },
  {
    name: 'Luminar on Web',
    url: 'https://luminar.skylum.com/home',
    description: 'Luminar in the browser. I worked with WebAssembly and WebGPU in the editor, and set up the shared base that Community runs on.',
    image: '/projects/luminar-web.webp',
  },
  {
    name: 'ArtGenix',
    url: 'https://art-genix.com',
    description: 'AI art platform — generative tools, image gallery, and a UI that had to match the creative vibe of the product.',
    image: '/projects/artgenix.webp',
  },
  {
    name: 'Aivanta',
    url: 'https://aivanta.uk',
    description: 'AI image and video from a prompt. Image Studio, Video Studio, and a place to keep the results.',
    image: '/projects/aivanta.webp',
  },
  {
    name: 'Megasport',
    url: 'https://megasport.ua',
    description: 'Ukraine\'s biggest sports retailer. Built the catalog, filtering, and checkout flows — a lot of moving parts under high traffic.',
    image: '/projects/megasport.webp',
  },
  {
    name: 'OlaLingo',
    url: 'https://www.olalingo.com/en',
    description: 'Online language school with live classes from native speakers. Built the scheduling flow and the e-learning platform.',
    image: '/projects/olalingo.webp',
  },
  // {
  //   name: 'Enhance AI',
  //   url: 'https://skylum.com/luminar/enhance-ai',
  //   description: 'In-browser photo enhancer on skylum.com. The picture stays on the device — WebAssembly, a before/after compare, and the page around it.',
  //   image: '/projects/enhance-ai.webp',
  // },
  // {
  //   name: 'Peak Gear',
  //   url: 'https://peak-gear.com',
  //   description: 'Outdoor gear store. Clean catalog, solid filtering, and a checkout that doesn\'t get in the way.',
  //   image: '/projects/peak-gear.webp',
  // },
  // {
  //   name: 'Thrive Store',
  //   url: 'https://thrivestore.co.uk',
  //   description: 'UK health & wellness store. Product pages, cart, and payments — kept the UX clean and conversion-focused.',
  //   image: '/projects/thrive-store.webp',
  // },
  // {
  //   name: 'Learn IT Hub',
  //   url: 'https://learnithub.uk',
  //   description: 'IT course platform from the UK. Course catalog, progress tracking, and an interface that doesn\'t feel like a textbook.',
  //   image: '/projects/learn-it-hub.webp',
  // },
  // {
  //   name: 'Boxelio',
  //   url: 'https://boxelio.com',
  //   description: 'Subscription box service. The fun part was the product discovery flow — had to feel engaging, not just functional.',
  //   image: '/projects/boxelio.webp',
  // },
  // {
  //   name: 'Readiverses',
  //   url: 'https://readiverses.com',
  //   description: 'Reading platform with a focus on keeping things readable and out of the way. Accessibility was a real priority here.',
  //   image: '/projects/readiverses.webp',
  // },
  // {
  //   name: 'Softora',
  //   url: 'https://softora.eu',
  //   description: 'Software company site for the EU market. Straightforward design, clear service pages, nothing unnecessary.',
  //   image: '/projects/softora.webp',
  // },
  // {
  //   name: 'Echo Gold',
  //   url: 'https://echo-gold.com',
  //   description: 'Gold & jewelry store where the design had to carry the premium feel. Product presentation was the main challenge.',
  //   image: '/projects/echo-gold.webp',
  // },
  // {
  //   name: 'Trek Supplies',
  //   url: 'https://treksupplies.com',
  //   description: 'Adventure gear store built for people who actually go outside. Fast filtering, no checkout friction.',
  //   image: '/projects/trek-supplies.webp',
  // },
  // {
  //   name: 'Inspire',
  //   url: 'https://ai-inspire.com',
  //   description: 'AI inspiration tool — helps creatives get unstuck. Built around fast, low-friction idea discovery.',
  //   image: '/projects/inspire.webp',
  // },
  // {
  //   name: 'Jubiva',
  //   url: 'https://jubiva.com',
  //   description: 'General e-commerce store. Dynamic catalog with a smooth browsing experience and a clean cart flow.',
  //   image: '/projects/jubiva.webp',
  // },
  // {
  //   name: 'The Cardix',
  //   url: 'https://thecardix.com',
  //   description: 'Digital card builder with customizable templates. The editor had to be simple enough for non-technical users.',
  //   image: '/projects/the-cardix.webp',
  // },
  // {
  //   name: 'Sportive Stores',
  //   url: 'https://sportivestores.com',
  //   description: 'Multi-brand sports retail — lots of products, lots of filters, lots of edge cases. Kept the catalog fast and searchable.',
  //   image: '/projects/sportive-stores.webp',
  // },
]

export const resumeUrl = '/Denys-Mogyliuk-CV.pdf'

export const photo = {
  webp: '/denys.webp',
  alt: 'Denys Mogyliuk',
  width: 700,
  height: 700,
}

export type Credit = { text: string; href?: string }

export const credits: Credit[] = [
  { text: 'Handcrafted by me' },
  { text: `© ${new Date().getFullYear()}, Denys Mogyliuk` },
]

export const allSkills = skills.flatMap((group) => group.items)
