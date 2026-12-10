// EDIT THIS FILE with your own details.
export const me = {
  name: 'Manveer Singh',
  role: '2nd-year BSIT student at Asia Pacific College',
  about: 'My goal is to make an app that solves problems for people. Away from my studies, I love basketball and running, and I am working my way toward pro level in Call of Duty Mobile.',
  skills: ['HTML', 'CSS', 'JavaScript', 'React'],
};
export const projects = [
  { id: 1, title: 'Personal Profile', course: 'MOBPROG', done: true, text: 'This React web app.' },
  { id: 2, title: 'Your next project', course: 'Course code', done: false, text: 'Describe it here.' },
];
const art = (label, color) => 'data:image/svg+xml,' + encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="450"><rect width="600" height="450" fill="${color}"/><text x="300" y="235" font-size="40" fill="#fff" text-anchor="middle">${label}</text></svg>`);
// Replace src with your photos: put them in src/assets and import them.
export const photos = [
  { id: 1, title: 'Basketball', tag: 'Hobby', src: art('Basketball', '#003366') },
  { id: 2, title: 'Running', tag: 'Hobby', src: art('Running', '#1d5c8f') },
  { id: 3, title: 'Call of Duty Mobile', tag: 'Hobby', src: art('Call of Duty Mobile', '#7a5200') },
  { id: 4, title: 'Asia Pacific College', tag: 'School', src: art('Asia Pacific College', '#24604f') },
];
