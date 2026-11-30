// Textos en inglés, con la misma forma que los de español
import type es from './es';

const en: typeof es = {
  lang: 'en',
  meta: {
    title: 'Alan Roy Cuevas · Software Developer',
    description: 'Software Developer · AI Engineering, with a focus on security. Custom applications, from the first conversation to delivery.',
    projectsTitle: 'Projects · Alan Roy Cuevas',
    projectsDescription: 'Turnero, LocalPDF Hub and Key2Pad: real screenshots and how each one is built.',
  },
  nav: {
    label: 'Main',
    projects: 'Projects',
    story: 'My story',
    now: 'Availability',
    switchLabel: 'Switch language to Spanish',
    menu: 'Menu',
    cv: 'Download CV',
    home: 'Home',
  },
  hero: {
    place: 'Buenos Aires, Argentina',
    title: "Hi, I'm Alan Roy.",
    role: 'Software Developer · AI Engineering, with a focus on security.',
    intro: "I build custom applications, working directly with each client, from the first conversation to delivery. I look for hard problems, because they're the ones that push me to get better.",
    projects: 'See projects',
    contact: 'Contact me',
    portraitAlt: 'Portrait of Alan Roy Cuevas',
  },
  projects: {
    title: 'Projects',
    openSource: 'Open source',
    more: 'See more',
    pageIntro: 'What I designed and built, with real screenshots and how each one is built.',
    back: 'Back',
    zoom: 'Enlarge',
    close: 'Close',
    jump: 'Go to a project',
    prev: 'Previous screenshot',
    next: 'Next screenshot',
    coverAlt: 'Turnero: call screen showing ticket A-037 and, on the phone, ticket C-032 waiting',
    screenshot: 'screenshot',
    of: 'of',
    privateCode: 'closed source',
    closing: 'Interested in one of them? Get in touch.',
  },
  story: {
    title: 'My story',
    paragraphs: [
      "Hi, I'm Alan Roy; my friends call me Alan. I grew up in Bagual, a town of just over 400 people in the province of San Luis, Argentina, and I now live in Buenos Aires.",
      "I started programming at 14, on a Minecraft server. I got so hooked that I taught myself: I made plugins and mods and helped others in the community with theirs. None of that code survived, because I didn't know about GitHub yet; since then, everything I make lives in a repository.",
      "I build custom software, secure and designed to grow without a rewrite. In 2027 I begin a bachelor's degree in Cybersecurity at UNSO.",
      "Outside of work, I still program for fun. I also study languages: I speak English and I'm learning German and Chinese. I enjoy them because they bring me closer to other cultures, let me talk with new people and open the door to working with teams in other countries.",
    ],
    closing: 'I want to join a team where learning is part of the job.',
    timelineLabel: 'Timeline',
    timeline: [
      { when: '2004', what: 'Bagual, San Luis, Argentina', detail: 'A town of 400 people.' },
      { when: '2015 · age 14', what: 'Minecraft', detail: 'Plugins, mods and help for the community.' },
      { when: '2024', what: 'City of Buenos Aires', detail: 'I moved to the city.' },
      { when: '2025', what: 'Turnero', detail: 'Queue system for a healthcare institution.' },
      { when: 'Sept. 2025', what: 'Freelance', detail: 'Started as an independent software developer.' },
      { when: '2026', what: 'Open source', detail: 'LocalPDF Hub and Key2Pad made public.' },
      { when: '2027', what: "Bachelor's in Cybersecurity, UNSO", detail: '' },
    ],
  },
  now: {
    title: 'Available for',
    items: [
      'A role on a product team, working remotely for companies anywhere or on-site in Buenos Aires.',
      'Custom projects for clients who need something secure that lasts.',
    ],
    languagesTitle: 'Languages',
    languages: [
      { name: 'Spanish', level: 'Native' },
      { name: 'English', level: 'B2 · fluent in technical reading' },
      { name: 'German', level: 'Learning' },
      { name: 'Chinese', level: 'Learning' },
    ],
  },
  experience: {
    title: 'Experience',
    role: 'Independent software developer',
    period: 'Sept. 2025 – present',
    place: 'Buenos Aires · remote',
    items: [
      'I build custom systems for clients, from the first conversation to delivery. One example: a customer, payment and inventory system for a clothing store, built for mobile.',
      'I designed and built Turnero, a real-time queue system for a healthcare institution that served more than 4,200 patients a month.',
      'I published LocalPDF Hub and Key2Pad as open source, with continuous integration and downloadable releases.',
      'I built my own AI engineering environment: I design the solution and make the decisions, AI agents implement it, and no change is accepted without a test that confirms it.',
    ],
  },
  contact: {
    title: 'Contact',
    text: 'If you have a project or a role in mind, get in touch.',
    button: 'Contact me',
    copy: 'Copy email',
    copied: 'Email copied',
  },
  footer: { rights: 'All rights reserved.', madeWith: 'Built with Astro' },
};

export default en;
