'use strict';
// The games on the hub, in display order. To add one, add a line here. The game itself is a folder next to this file,
// or its own repository with GitHub Pages on (a repository named port-valor is served at /port-valor/).
// Needed: title, category, path (the folder, with a slash at the end). Optional: cover (a wide picture), about (one sentence).
const GAMES = [
  { title: 'Port Valor', category: 'Open world', path: 'port-valor/', cover: 'port-valor/cover.jpg', about: 'Drive, explore and take on missions in a city by the sea.' },
  { title: 'BOMBORA', category: 'Surfing', path: 'bombora/', cover: 'bombora/cover.jpg', about: 'Ride waves, land airs and hide in the barrel. Keyboard or touch, and it works offline after the first visit.' },
  { title: 'OFFDAY', category: 'Skateboarding', path: 'offday/', cover: 'offday/cover.jpg', about: 'Flip, grind and fly out of ramps at sunset, link combos, and earn hats, boards and trails. Keyboard or touch.' },
  { title: 'TOO MANY DOGS', category: 'Balance', path: 'too-many-dogs/', cover: 'too-many-dogs/cover.svg', about: 'Drive a wobbling pile of dogs home over the hills, on a new road every day that is the same for everyone.' },
];
