// Copy for /speaking/.
import { links, now, notes } from './content.js';

export const speaking = {
  updated: 'December 2026',
  hero: {
    heading: 'Invite me to speak.',
    lead: 'I talk about building AI that attacks software for a living, and about the years of engineering and management at Wiley that came before it.',
    where: 'Based in Amman, Jordan. In person or online, in English or Arabic.',
    photo: { src: '/story/speaking.webp', alt: 'Ibrahim on stage with a microphone, pointing at the audience', caption: 'On stage, mid-talk.' },
    second: { src: '/story/podcast-neon.webp', alt: 'Ibrahim and his co-host recording an episode of Bit wa Byte under neon lights', caption: 'Recording Bit wa Byte, the Arabic tech podcast I co-host.' },
  },
  bio: {
    heading: 'Who is Ibrahim Rahhal?',
    note: 'Written in the third person so you can paste it into a programme.',
    text: 'Ibrahim Rahhal is a founding engineer at Corgea, a Y Combinator-backed application security company, where he built the AI pentester: hundreds of agents that map an application, attack it in parallel and write the report. Before Corgea he was at Wiley in Amman from 2020 to 2024, first as lead engineer on the Science.org rebuild and then as engineering manager of the thirty-something engineers behind Science.org, PNAS and other journals. He co-hosts Bit wa Byte, an Arabic-language tech podcast, and builds products on the side, including SpeakLens, Open Mate, Leasifier and Nomad Quest.',
    facts: [
      { label: 'Based in', value: 'Amman, Jordan' },
      { label: 'Languages', value: 'Arabic and English' },
      { label: 'Topics', value: 'AI agents, application security, front-end platforms and engineering management' },
      { label: 'Formats', value: 'Talk, panel, fireside chat, podcast guest' },
      { label: 'Where', value: 'In person in Amman, online anywhere. Other cities, ask.' },
    ],
  },
  watch: {
    heading: 'See how I present before you ask',
    lead: 'I have no recordings of my talks to share yet. These are the closest thing.',
    video: { id: now.video.id, title: now.video.title, caption: 'The Corgea AI Pentest launch demo. I walk through one pentest from reconnaissance to the finished report.' },
    links: [
      { label: 'Bit wa Byte', text: 'The Arabic tech podcast I co-host. Search for it on Apple Podcasts, Spotify or YouTube.' },
      { label: 'Writing on Medium', text: 'Eight pieces on build tooling, React and getting better at the job.', href: notes.medium },
    ],
  },
  faq: {
    heading: 'Questions organisers ask',
    items: [
      { q: 'Which languages do you present in?', a: 'Arabic and English. Tell me which one the room prefers.' },
      { q: 'In person or online?', a: 'In person in Amman, online anywhere. For another city, tell me where and when and I will check.' },
      { q: 'How long is a talk?', a: 'As long as the slot you have. Tell me the length and I will shape the topic to fit it, whether that is a short talk, a full session or a seat on a panel.' },
      { q: 'What do you need from us?', a: 'The date, the place, who will be in the room, the language and the length of the slot. A topic helps but is not required.' },
    ],
  },
  invite: {
    heading: 'Invite me to your event',
    lead: 'Send the date, the place, who will attend, the language and a topic if you have one. Fill this in, copy the message and send it to me on LinkedIn.',
    linkedin: links.linkedin,
  },
};
