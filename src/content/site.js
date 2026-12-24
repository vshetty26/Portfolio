// All site copy except the projects, which live in projects.json.

export const site = {
  name: 'Vamshi Shetty',
  pageTitle: 'Vamshi Shetty - Agentic AI & Full-Stack Developer',
  description:
    'The case file on Vamshi Shetty: LLM agents, RAG and full-stack products, including an AI-assisted real estate platform. 4x hackathon winner, Navi Mumbai.',
  tagline: 'The Personal Record of an AI Developer',
  paperName: 'The Vamshi Shetty Times',
  location: 'Navi Mumbai, India',
  locationShort: 'Navi Mumbai, IN',
  city: 'Navi Mumbai',
  edition: 'The Investigation Edition',
  established: 'Est. 2024',
  volume: 'Vol. III',
  timeZone: 'Asia/Kolkata',
  dateLocale: 'en-IN',
  email: 'vsshetty2006@gmail.com',
  github: 'https://github.com/vshetty26',
  linkedin: 'https://www.linkedin.com/in/vamshi-shetty-ab15b9318/',
  hireLabel: 'Hire Vamshi',
}

export const nav = [
  { id: 'work', label: 'Work', footerLabel: 'Selected Works' },
  { id: 'stack', label: 'Stack', footerLabel: 'The Stack' },
  { id: 'contact', label: 'Contact', footerLabel: 'Contact' },
]

export const intro = {
  columns: ['The Morning Brief', 'Notes from the Desk', 'Field Report', 'Late Edition', 'On the Record'],
  kicker: 'Wanted',
  stamp: 'Identified',
}

export const hero = {
  strip: ['Front Page', 'Filed under: Open Investigations'],
  kicker: 'Case No. 26 — Findings Published',
  headline: 'A Navi Mumbai developer who builds AI agents that',
  headlineEmphasis: 'do the work.',
  standfirst:
    'Lead story: a real estate platform for The Property Adviser, with a full CRM and an AI WhatsApp assistant that checks every price before it replies.',
  byline: 'The Investigation Desk',
  bylineNote: 'Reporting from Navi Mumbai, between lectures and launches',
  stats: [
    { value: '4×', label: 'Hackathon winner' },
    { value: 'Finalist', label: 'Scaler × Meta OpenEnv · 31,000 teams' },
    { value: '9.13', label: 'CGPA · B.Tech Computer Science' },
    { value: 'Freelance', label: 'Client work since 2025' },
  ],
  // Web-sized copy of public/images/mypic.png
  portrait: {
    src: '/images/portrait.jpg',
    alt: 'Ink drawing of Vamshi Shetty smiling at a desk with a vintage computer, a phone and a coffee',
    caption: 'the subject, at the desk and on the case.',
  },
  // **double asterisks** mark bold text
  about: [
    'The evidence points to a builder of **LLM agents**: software that calls tools, looks things up and knows when to ask a person. The method is consistent. Give the model a narrow job, check its work, and test the cases where it fails.',
    'The largest exhibit is **The Property Adviser**, a live site and CRM for a Navi Mumbai estate agency. The rest of the file covers bus control, security scanning, an earnings research agent, a self-writing newsletter and a set of servers broken on purpose.',
    'By day the subject studies Computer Science, specialising in AI, at ITM Skills University. The remaining hours go to freelance clients, hackathons and whichever AI tool came out this week.',
  ],
}

export const work = { kicker: 'The Evidence', title: 'Selected Works', note: 'Exhibits A – G · Entered 2026' }

export const stack = {
  kicker: 'Forensics',
  title: 'The Lab Report',
  note: 'Substances detected on the subject, as of this edition',
  columns: ['Substance', 'Code', 'Detected', 'Finding'],
  rows: [
    { name: 'Agentic AI & Tool Calling', code: 'AGNT', detected: 'LLM agents', primary: true },
    { name: 'Prompt Engineering', code: 'PRMT', detected: 'LLM agents', primary: true },
    { name: 'Python', code: 'PY', detected: 'AI & back-end', primary: true },
    { name: 'RAG', code: 'RAG', detected: 'Research tools' },
    { name: 'MCP', code: 'MCP', detected: 'AI integrations' },
    { name: 'Claude, Groq & Together AI', code: 'LLM', detected: 'Model APIs' },
    { name: 'JavaScript & React', code: 'JS', detected: 'Front-end' },
    { name: 'Node.js & Express', code: 'NODE', detected: 'APIs' },
    { name: 'MongoDB & MySQL', code: 'DB', detected: 'Databases' },
    { name: 'AWS', code: 'AWS', detected: 'EC2, RDS' },
    { name: 'Docker & Kubernetes', code: 'K8S', detected: 'Deployments' },
    { name: 'Jenkins & CI/CD', code: 'CICD', detected: 'Pipelines' },
  ],
  footnote: 'Also on file: C++, SQL, Socket.IO, Leaflet, Shopify and WordPress.',
}

export const career = {
  id: 'career',
  kicker: 'Known Whereabouts',
  title: 'The Career Ledger',
  note: 'Movements on record since 2024',
  entries: [
    {
      dates: 'Oct 2025 — Now',
      role: 'Freelance Web Developer',
      company: 'Self-employed',
      text: 'Builds and maintains client websites on Shopify, WordPress and custom code, from first requirements to delivery, performance work and ongoing support.',
    },
    {
      dates: 'Nov 2025 — May 2026',
      role: 'Tech Lead Developer',
      company: 'MarkTaleWorld (Remote)',
      text: 'Led front-end development from planning to deployment, ran integrations and code reviews across three teams, and worked directly with clients to turn requirements into finished web applications.',
    },
    {
      dates: 'Aug 2024 — 2028',
      role: 'B.Tech, Computer Science',
      company: 'ITM Skills University',
      text: 'Specialising in AI, with a CGPA of 9.13. Coursework includes machine learning, LLMs, RAG and agentic AI, and software engineering.',
    },
  ],
}

export const honours = {
  id: 'honours',
  kicker: 'Commendations',
  title: 'Honours & Certificates',
  note: 'Awarded to the subject',
  entries: [
    {
      dates: 'Winner ×4',
      role: 'Hackathons',
      company: 'Including an internal Smart India Hackathon',
      text: 'Four wins on record, including the internal round of the Smart India Hackathon (SIH).',
    },
    {
      dates: 'Finalist',
      role: 'OpenEnv AI Hackathon',
      company: 'Scaler × Meta',
      text: 'Qualified for the final round from a field of 31,000 teams.',
    },
    {
      dates: 'Certified',
      role: 'AI Fluency',
      company: 'Anthropic',
      text: 'Also completed: job simulations in Entrepreneurship and Innovation (City of Moreton Bay) and Venture Capital (H2 Ventures).',
    },
  ],
}

export const contact = {
  kicker: 'Submit a Tip',
  title: 'Letters to the Desk',
  note: 'Open to internships and developer roles',
  formTitle: 'Put it in writing',
  formIntro: 'An internship, a role to fill, or just a good question? Write it here and Vamshi will get back to you.',
  messagePlaceholder: "Tell Vamshi about the role and the team.",
  replyNote: 'Every letter gets read',
  details: [
    { label: 'Direct line', email: true, note: 'For internships, roles and ideas worth arguing about.' },
    { label: 'The Desk', value: 'Navi Mumbai, India', note: 'IST. Experienced in working remotely.' },
    { label: 'Specialty', value: 'AI agents & full-stack products', note: 'LLM agents, RAG, automation and the web apps around them.' },
  ],
}

export const footer = {
  blurb:
    'Dispatches from Navi Mumbai. The subject builds AI agents, ships full-stack products and tests the parts that might fail. This broadsheet is hand-set in Caslon and Franklin.',
  zone: 'IST · Remote-friendly',
  stamp: 'Case Closed',
}
