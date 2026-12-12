/* Prearnothon — data/tracks.js (classic script; shares global scope, load order set in js/loader.js) */
'use strict';

const TRACKS = [
  ['BUSINESS DECISIONS & COMMERCIAL EXECUTION', 'Strategy & Consulting', 'Teams tackle live corporate cases, defend costed recommendations and pitch commercial solutions.'],
  ['WORKING PROTOTYPES & AI WORKFLOWS', 'Product, AI/ML & Build', 'Product builders and technical innovators turn a problem brief into a functional prototype or AI workflow.'],
  ['FIRST-PRINCIPLES PROBLEM SOLVING', 'Ideathon', 'Cross-disciplinary teams test assumptions, refine a concept and design an experiment with its first users.'],
  ['STUDENT FOUNDERS & GO-TO-MARKET', 'Venture & Pitch Arena', 'Early-stage ventures bring prototypes, traction and 30-day launch plans to a panel of founders, operators and partners.'],
  ['SHARED EXPERIENCE // SESSIONS', 'Founder & Industry Sessions', 'Keynotes, firesides and sponsor-led workshops give participants a chance to question speakers and try tools.'],
  ['SHARED EXPERIENCE // CONNECTIONS', 'Networking & Partner Match', 'Participants find co-founders, get live product feedback and opt into pilot or hiring conversations with sponsors.'],
  ['SHARED EXPERIENCE // RECOGNITION', 'Grand Showcase & Awards', 'Selected teams demonstrate work across all four pillars. The closing stage recognises winners from the ₹50 Lakh prize pool.'],
];
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
