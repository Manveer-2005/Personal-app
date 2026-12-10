import profileImg from './assets/profile.jpg';

export const me = {
  name: 'Manveer Singh',
  role: '2nd-Year BSIT Student at Asia Pacific College',
  location: 'Parañaque, Metro Manila',
  status: 'Open to Collaborations & App Ideas',
  about:
    'My goal is to build practical software that solves real-world problems for people. Outside of coding and coursework at Asia Pacific College, I stay active on the basketball court, log morning runs, and grind ranked matches toward pro-level play in Call of Duty Mobile.',
  avatar: profileImg,
  avatarCaption: 'Manveer Singh — BSIT @ Asia Pacific College',
  highlights: [
    { label: 'Program', value: 'BS Information Technology' },
    { label: 'Focus', value: 'React, Web & Mobile Apps' },
    { label: 'Hobbies', value: 'Basketball, Running & CODM' },
  ],
  skills: [
    { name: 'HTML5', level: 92, category: 'Frontend', detail: 'Semantic markup, accessibility & SEO structure' },
    { name: 'CSS3 / SCSS', level: 88, category: 'Styling', detail: 'Responsive Grid, Flexbox, animations & dark mode tokens' },
    { name: 'JavaScript (ES6+)', level: 85, category: 'Logic', detail: 'Async flows, DOM APIs, state logic & array transforms' },
    { name: 'React 18', level: 84, category: 'Framework', detail: 'Hooks, Context, Portals, lazy loading & component architecture' },
    { name: 'Vite & Git', level: 80, category: 'Tooling', detail: 'Fast bundling, branching workflows & GitHub Pages CI/CD' },
  ],
};

export const projects = [
  {
    id: 1,
    title: 'Personal Profile WebApp',
    course: 'MOBPROG',
    done: true,
    tags: ['React 18', 'Vite', 'SCSS', 'GitHub Pages'],
    text: 'Interactive multi-page portfolio featuring theme persistence, a reaction-time mini-game, filterable lightbox gallery, and live guestbook preview.',
  },
  {
    id: 2,
    title: 'Problem-Solver Utility App',
    course: 'Personal Build',
    done: false,
    tags: ['JavaScript', 'UI/UX', 'Mobile-First'],
    text: 'Upcoming student-focused mobile web tool designed to streamline daily campus schedules and quick task tracking.',
  },
];

const art = (label, subtitle, c1, c2) =>
  'data:image/svg+xml,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600">
      <defs>
        <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${c1}"/>
          <stop offset="100%" stop-color="${c2}"/>
        </linearGradient>
      </defs>
      <rect width="800" height="600" fill="url(#g)"/>
      <circle cx="680" cy="110" r="140" fill="#ffffff" fill-opacity="0.06"/>
      <circle cx="120" cy="510" r="180" fill="#f2a900" fill-opacity="0.12"/>
      <text x="400" y="290" font-family="sans-serif" font-weight="800" font-size="44" fill="#ffffff" text-anchor="middle">${label}</text>
      <text x="400" y="340" font-family="sans-serif" font-weight="500" font-size="22" fill="#f2a900" text-anchor="middle">${subtitle}</text>
    </svg>`
  );

export const photos = [
  { id: 1, title: 'Manveer Singh — Campus Portrait', tag: 'School', caption: '2nd-Year BSIT student at Asia Pacific College.', src: profileImg },
  { id: 2, title: 'Evening Basketball Runs', tag: 'Hobby', caption: 'Pickup games and shooting drills around Parañaque.', src: art('Basketball', 'Court Sessions & Drills', '#003366', '#0a4d8c') },
  { id: 3, title: 'Road Running & Conditioning', tag: 'Hobby', caption: 'Building stamina and clearing my head after coding.', src: art('Running', 'Endurance & Pace Training', '#124e78', '#1d70a2') },
  { id: 4, title: 'Call of Duty Mobile Grind', tag: 'Hobby', caption: 'Sharpening reflexes and aiming toward pro-level play.', src: art('Call of Duty Mobile', 'Ranked Grind & Reflexes', '#5c3d00', '#9e6b00') },
  { id: 5, title: 'Asia Pacific College (BSIT)', tag: 'School', caption: 'Developing software engineering fundamentals in MOBPROG.', src: art('Asia Pacific College', 'BS Information Technology', '#164a41', '#287265') },
];
