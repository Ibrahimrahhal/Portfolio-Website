// All copy and data for the page. Edit here, not in the sections.

export const nav = [
  { label: 'Now', href: '#now' },
  { label: 'Wiley', href: '#before' },
  { label: 'The shift', href: '#shift' },
  { label: 'Ventures', href: '#ventures' },
  { label: 'Photos', href: '#photos' },
  { label: 'Notes', href: '#notes' },
  { label: 'Code', href: '#code' },
  { label: 'Speaking', href: '/speaking/' },
  { label: 'Contact', href: '#contact' },
];

export const links = {
  linkedin: 'https://www.linkedin.com/in/ibrahim-rahhal',
  github: 'https://github.com/IbrahimRahhal',
  npm: 'https://www.npmjs.com/~ibrahim.rahhal',
  resume: '/resume.pdf',
};

export const hero = {
  eyebrow: 'Founding engineer · Corgea (YC) · Amman, Jordan',
  name: 'Ibrahim Rahhal.',
  emphasis: 'Rahhal.',
  line: 'I shipped the journals 2.5 million scientists read every morning, then ran the team that built them. Now I build AI that hacks for the good guys.',
  primary: { label: 'See the work', href: '#now' },
  secondary: { label: 'Résumé', href: '/resume.pdf' },
};

export const marquee = ['Corgea', 'Y Combinator', 'Wiley', 'Science.org', 'PNAS', 'SpeakLens', 'Open Mate', 'Leasifier', 'Nomad Quest', 'Bit wa Byte', 'University of Jordan'];

export const now = {
  heading: 'Founding engineer at\u00a0Corgea',
  lead: "Corgea is an AI cybersecurity startup that finds and fixes security problems in code. These are the products I've built and maintained there.",
  products: ['AI SAST', 'AI Pentest', 'Dependency Scanning', 'Secrets Scanning', 'Container Scanning', 'DevX', 'Skills Scanning & Registry'],
  pick: 'AI Pentest',
  pickText: 'Runs a full penetration test with hundreds of AI agents.',
  award: 'IDC Innovator for autonomous penetration testing, 2026',
  facts: [
    ['One of seven', 'vendors in the IDC report'],
    ['7 hours', 'for a full pentest, instead of 7 days'],
    ['Y Combinator', 'Summer 2023 batch'],
  ],
  video: { id: 'wzvUiEr8I2c', title: 'Introducing AI Pentesting', text: 'The launch video, with my demo of a full pentest.' },
  href: 'https://corgea.com/products/ai-pentest',
};

export const wiley = {
  heading: 'Big projects I shipped at\u00a0Wiley',
  lead: 'Four years in the Amman office, 2020 to 2024.',
  // Tallest first.
  projects: [
    { name: 'Science.org', role: 'Lead engineer. 2.5 million readers a day.', src: '/shots/science.jpg', href: 'https://www.science.org' },
    { name: 'PNAS', role: 'Lead developer.', src: '/shots/pnas.jpg', href: 'https://www.pnas.org' },
    { name: 'ASM Journals', src: '/shots/asm.jpg' },
    { name: 'Canadian Science Publishing', src: '/shots/csp.jpg' },
  ],
  extra: { text: 'Plus many other projects and internal optimizations. I also made the webpack builds 95% faster.', label: 'How I did it' },
  manager: {
    heading: 'Then I managed the\u00a0team',
    text: 'Thirty-something engineers in Amman, 2022 to 2024. I hired and coached them, ran the interviews and the training sessions, and still shipped alongside them.',
    cake: 'A cake from my team at Wiley',
  },
  photosHeading: 'The team in Amman',
  photos: [
    { src: '/story/wiley-team-office.webp', alt: 'The Wiley Amman engineering team in the office', caption: 'In the office' },
    { src: '/story/wiley-team-event.webp', alt: 'The team at a Wiley event', caption: 'Team night out' },
  ],
};

export const before = {
  numeral: '02',
  eyebrow: 'BEFORE · WILEY · 2020 TO 2024',
  heading: 'Four years at Wiley. Lead engineer, then engineering manager.',
  emphasis: 'manager.',
  lead: 'I joined Wiley\'s Amman office as a senior engineer, led the Science.org rebuild, and ended up running the engineering team behind some of the most-read scientific publishers on the web.',
  counter: { value: 2500000, label: 'daily readers on science.org alone', format: (n) => (n >= 1000000 ? (n / 1000000).toFixed(1) + 'M' : Math.round(n / 1000) + 'K') },
  facts: [
    { value: '95%', label: 'faster webpack builds' },
    { value: 'EM', label: 'engineering manager of the Amman team' },
    { value: '4', label: 'years, one platform' },
  ],
  sites: [
    { title: 'Science.org', year: '2021', role: 'Lead engineer', text: 'The flagship rebuild, matched to the Figma files and shipped on time. 2.5 million people read it every day.', stack: ['Node', 'Java', 'Spring', 'TypeScript'], shot: { src: '/shots/science.jpg', url: 'science.org', href: 'https://www.science.org' } },
    { title: 'PNAS', year: '2022', role: 'Lead developer', text: 'One of the most-cited journals in the world, moved onto the platform on a short deadline.', stack: ['Node', 'Spring', 'TypeScript'], shot: { src: '/shots/pnas.jpg', url: 'pnas.org', href: 'https://www.pnas.org' } },
  ],
  more: { label: 'And on the same platform:', items: ['ASM Journals', 'Canadian Science Publishing', 'and a dozen more publishers'] },
  team: {
    label: 'Engineering manager, 2022 to 2024',
    heading: 'I managed the thirty-something engineers behind the journals.',
    text: 'I hired and coached the Amman engineers who kept Science.org, PNAS and the rest online. I ran the interviews and the training sessions, and I still shipped alongside them.',
    quote: { text: 'Best manager & friend', by: 'Written on a cake by the team. I did not bake it, but I kept the plaque.' },
    headcount: { solid: 30, faint: 6, caption: 'Thirty-something engineers, one dot each. The faint ones are the "something".' },
    photos: [
      { src: '/story/wiley-team-office.webp', alt: 'The Wiley Amman engineering team in the office', caption: 'The team, Wiley Amman', wide: true },
      { src: '/story/wiley-team-event.webp', alt: 'The team at a Wiley event', caption: 'Team night out' },
      { src: '/story/wiley-cake.webp', alt: 'A blueberry cake reading Best manager & friend', caption: '"Best manager & friend"' },
    ],
  },
};

export const shift = {
  eyebrow: 'THE SHIFT',
  from: 'Engineering manager',
  to: 'Founding engineer',
  lines: [
    { from: 'optimise the build', to: 'decide what to build' },
    { from: 'match the Figma', to: 'own it end to end, demo included' },
    { from: '2.5M readers a day', to: 'findings a security team can act on' },
  ],
  commit: {
    hash: '0xYC',
    meta: 'Ibrahim · 2024',
    message: 'feat: join Corgea as founding engineer',
    deletions: ['title: Engineering Manager, Wiley'],
    additions: ['title: Founding Engineer, Corgea', 'location: Amman → everywhere'],
  },
};

export const ventures = {
  numeral: '03',
  eyebrow: 'VENTURES',
  heading: 'Things I build on the side.',
  emphasis: 'side.',
  lead: 'A podcast and four products, built in the evenings and on weekends.',
  podcast: {
    label: 'Arabic tech podcast. I co-host it.',
    name: 'Bit wa Byte',
    arabic: 'بت وبايت',
    text: 'Episodes for people starting out and for people who have been at it for years. We record wherever the lighting is strangest.',
    platforms: 'On Apple Podcasts, Spotify, YouTube, Pocket Casts and RSS.',
    bits: { word: 'BIT WA BYTE', caption: 'The name, one byte at a time.' },
    photos: [
      { src: '/story/podcast-show.webp', alt: 'The Bit wa Byte podcast website, with both hosts', caption: 'The show\'s website' },
      { src: '/story/podcast-neon.webp', alt: 'Recording an episode under neon lights', caption: 'On set, under the neon' },
      { src: '/story/podcast-cave.webp', alt: 'Recording an episode in a cave-like studio', caption: 'On set, in the cave' },
    ],
  },
  products: [
    {
      name: 'SpeakLens', status: 'My own product, in early access',
      headline: 'Your meetings are your English lessons.',
      text: 'A desktop app that listens to your real calls with no bot in the room. Afterwards it shows what you were trying to say, the mistakes you repeat and how your level moves from one meeting to the next.',
      meta: 'For Mac and Windows. Tracks your level on the CEFR scale.',
      cta: 'Visit SpeakLens', href: 'https://www.speaklens.si',
      site: { src: '/story/speaklens.jpg', url: 'speaklens.si', alt: 'The SpeakLens website: your meetings are your English lessons' },
      theme: { bg: '#0c0b1d', ink: '#f3f2fb', muted: '#aaa8c4', accent: '#93a4ff', onAccent: '#0c0b1d', line: 'rgba(243, 242, 251, 0.14)', raised: '#15142b' },
    },
    {
      name: 'Open Mate', status: 'My own product, in early access',
      headline: 'Hire a team, not a chatbot.',
      text: 'Five specialist AI helpers for training, meals, money, mood and trips. They remember what you tell them, keep count of what you log and check in on a schedule.',
      meta: 'For iOS, Android and the web.',
      cta: 'Visit Open Mate', href: 'https://openmate.si',
      site: { src: '/story/openmate.jpg', url: 'openmate.si', alt: 'The Open Mate website: hire a team, not a chatbot' },
      theme: { bg: '#241710', ink: '#f6efe6', muted: '#b9aa9c', accent: '#e59a7b', onAccent: '#24120b', line: 'rgba(246, 239, 230, 0.14)', raised: '#2e1f17' },
    },
    {
      name: 'Leasifier', status: 'Co-founded, in beta',
      headline: 'Renting in Jordan, without the phone calls.',
      text: 'AI-ranked listings and a map search for tenants. Contracts signed online, rent collected online, tenant screening and legal representation for landlords.',
      meta: 'A rental platform for landlords and tenants in Jordan.',
      cta: 'Visit Leasifier', href: 'https://leasifier.com',
      site: { src: '/story/leasifier.jpg', url: 'leasifier.com', alt: 'The Leasifier website', align: 'center' },
      theme: { bg: '#0c1d38', ink: '#f4f6fa', muted: '#a9b6cc', accent: '#ff7a75', onAccent: '#1a0706', line: 'rgba(244, 246, 250, 0.14)', raised: '#13284a' },
    },
    {
      name: 'Nomad Quest', status: 'My own product, live on iOS and Android',
      headline: 'Every country you have set foot in, stamped.',
      text: 'Log a trip and it lights up gold on a 3D globe. You start as a Dreamer and work up to Atlas, with a leaderboard for settling arguments with friends.',
      meta: 'Free on the App Store and Google Play.',
      cta: 'Visit Nomad Quest', href: 'https://nomadquest.app',
      site: { src: '/story/nomadquest.jpg', url: 'nomadquest.app', alt: 'The Nomad Quest website: your world, your story', align: 'center' },
      theme: { bg: '#0a0907', ink: '#f7f3ea', muted: '#b0a898', accent: '#f5b83d', onAccent: '#1a1204', line: 'rgba(247, 243, 234, 0.14)', raised: '#15130f' },
    },
  ],
  speaking: {
    heading: 'I also speak at\u00a0events',
    text: 'In Amman or online, in English or Arabic.',
    label: 'Invite me to speak', href: '/speaking/',
    photo: { src: '/story/speaking.webp', small: '/story/speaking-small.webp', alt: 'Ibrahim on stage with a microphone, pointing at the audience' },
  },
};

export const photos = {
  numeral: '04',
  eyebrow: 'OFF THE CLOCK',
  heading: 'A camera and a boarding pass.',
  emphasis: 'camera',
  lead: 'I travel when I can and shoot what I see. Some of it from Italy and Austria, some from a 360 camera held at arm\'s length.',
  items: [
    { src: '/photos/rome-kiss.jpg', alt: 'A couple kissing in front of St Peter\'s Basilica at dusk', caption: 'Rome, at dusk', size: 'wide' },
    { src: '/photos/tiny-planet-alps.jpg', alt: 'A 360 tiny-planet photo on a mountain deck in the Alps', caption: 'The Alps, from above', size: 'tall' },
    { src: '/photos/varenna.jpg', alt: 'Varenna on Lake Como', caption: 'Varenna, Lake Como' },
    { src: '/photos/swiss-guard.jpg', alt: 'Two Swiss Guards talking to a child', caption: 'Vatican, two guards and a question' },
    { src: '/photos/hallstatt.jpg', alt: 'Hallstatt across the lake, framed by branches', caption: 'Hallstatt', size: 'wide' },
    { src: '/photos/tiny-planet-venice.jpg', alt: 'A 360 tiny-planet photo over the Grand Canal in Venice', caption: 'Venice, from above', size: 'tall' },
    { src: '/photos/lake-bench.jpg', alt: 'A person on a bench facing a lake and mountains', caption: 'A bench with a view', size: 'wide' },
    { src: '/photos/rgb-shadows.jpg', alt: 'Three coloured shadows of one person on a wall', caption: 'Three shadows, one me' },
    { src: '/photos/blue-arch.jpg', alt: 'A portrait under a blue vaulted light installation', caption: 'After hours' },
    { src: '/photos/cobblestones.jpg', alt: 'A street scene on cobblestones in Rome', caption: 'Street, Rome', size: 'wide' },
  ],
};

export const code = {
  numeral: '06',
  eyebrow: 'OPEN SOURCE',
  heading: 'Small tools, still maintained.',
  emphasis: 'still',
  repos: [
    { name: 'react-image-curves-editor', text: 'Photoshop-style curves and levels for images, as React components.', stat: '300+ weekly', href: 'https://www.npmjs.com/package/react-image-curves-editor' },
    { name: 'babel-plugin-minify-mangle-names', text: 'A fork that mangles JSX variable names too.', stat: '300+ weekly', href: 'https://www.npmjs.com/package/babel-plugin-minify-mangle-names' },
    { name: 'jordan-cities-geojson', text: 'GeoJSON for every city in Jordan.', stat: '300+ weekly', href: 'https://www.npmjs.com/package/jordan-cities-geojson' },
    { name: 'inject-global-sass', text: 'Inject Sass files globally into every loaded stylesheet.', stat: '200+ weekly', href: 'https://www.npmjs.com/package/inject-global-sass' },
    { name: 'webpack-file-inherit', text: 'Extend any file and override one block, like Pug extends.', stat: '100+ weekly', href: 'https://www.npmjs.com/package/webpack-file-inherit' },
    { name: 'webpack-extend-json', text: 'A loader that lets JSON files extend each other.', stat: '100+ weekly', href: 'https://www.npmjs.com/package/webpack-extend-json' },
    { name: 'css-lens', text: 'A model that spots sites with their CSS missing, from a screenshot.', stat: 'Deep learning', href: 'https://github.com/IbrahimRahhal' },
    { name: 'broken-sites-screenshots-dataset', text: '20K labelled screenshots of broken and working sites.', stat: 'Dataset', href: 'https://github.com/IbrahimRahhal' },
  ],
};

export const notes = {
  numeral: '05',
  eyebrow: 'WRITING',
  heading: 'Notes from the road.',
  emphasis: 'road',
  lead: 'Eight pieces on Medium, mostly about build tooling, React and getting better at the job.',
  medium: 'https://medium.com/@ibrahim.rahhal',
  posts: [
    { title: 'The software engineer\'s survival guide to 2025\'s competitive job market', dek: 'AI is changing engineering jobs. What to learn so you stay useful, from the tools to the soft skills.', topic: 'Career', date: 'Jan 2025', read: '6 min', href: 'https://medium.com/@ibrahim.rahhal/the-software-engineers-survival-guide-to-2025-s-competitive-job-market-993748f3ee1e' },
    { title: 'ReactJS: beginner to senior-level developer, part 1', dek: 'What React gives you and what it costs, plus the idea it is built on: keep state and view in sync.', topic: 'React', date: 'Dec 2024', read: '5 min', href: 'https://medium.com/@ibrahim.rahhal/reactjs-beginner-to-senior-level-developer-part-1-getting-started-32948b762e28' },
    { title: 'This could have been an email', dek: 'How to spot the meeting that should not exist, and how to decline it without making enemies.', topic: 'Leadership', date: 'Dec 2024', read: '6 min', href: 'https://medium.com/@ibrahim.rahhal/this-could-have-been-an-email-4d417e74a9ee' },
    { title: 'Ninja your way to the top: 7 tips I wish I knew for your tech career', dek: 'Prioritise impact, build soft skills, switch jobs on purpose, take initiative, ship in the open.', topic: 'Career', date: 'Mar 2023', read: '9 min', href: 'https://medium.com/@ibrahim.rahhal/ninja-your-way-to-the-top-10-tips-i-wish-i-knew-for-crushing-it-in-your-tech-career-4960b7d58b44' },
    { title: 'Speeding up webpack: our story of 95% faster builds', dek: 'Cache the dependencies and parallelise across CPU cores. Our builds got 95% faster.', topic: 'Build tooling', date: 'Mar 2023', read: '6 min', href: 'https://medium.com/@ibrahim.rahhal/speeding-up-webpack-build-times-our-success-story-of-95-faster-builds-55a4742d6ad3' },
    { title: 'Why algorithms are equally important for front-end engineers', dek: 'Where data structures and algorithms turned up in real front-end projects, and what to study.', topic: 'Fundamentals', date: 'Jan 2023', read: '7 min', href: 'https://medium.com/@ibrahim.rahhal/why-algorithms-are-equally-important-for-front-end-engineers-10938a2aa568' },
    { title: 'Unleashing the power of JavaScript ASTs', dek: 'What an abstract syntax tree is, and how it powers Babel plugins, ESLint rules and codemods.', topic: 'JavaScript', date: 'Jan 2023', read: '8 min', href: 'https://medium.com/@ibrahim.rahhal/unleashing-the-power-of-javascript-asts-fb727d9fe34f' },
    { title: 'The complete webpack guide for beginners', dek: 'Loaders, plugins and a first config file, explained from zero.', topic: 'Build tooling', date: 'Jan 2023', read: '6 min', href: 'https://medium.com/@ibrahim.rahhal/the-complete-webpack-guide-for-beginners-9a15838bc6d3' },
  ],
};

export const contact = {
  heading: 'Build something worth breaking.',
  emphasis: 'breaking.',
  lead: 'I\'m in Amman and online everywhere. Founders, security teams, publishers with a front end on fire: say hi.',
};
