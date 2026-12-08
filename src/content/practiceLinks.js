/**
 * Which lesson has something to play with, and why that one.
 *
 * The simulations and games were reachable only from the Practice hub, so a
 * reader who had just finished the lesson on motion had no way to know a
 * simulation of F = ma existed two screens away. This table is the join, and it
 * is deliberately short: a link is here because the simulation is the same
 * idea with a slider on it, not because every topic must have a toy.
 *
 * Keyed by the lesson title, slugified the same way the Atlas slugs topics, so
 * a title change breaks the test rather than the link.
 */
import { slugify } from '../data/atlasResolution';

export const PRACTICE_LINKS = {
  motion: {
    gameId: 'sim-newton',
    label: 'Newton’s second law',
    why: 'Push a crate with and without friction and watch the acceleration change with mass.',
  },
  force: {
    gameId: 'sim-newton',
    label: 'Newton’s second law',
    why: 'The same equation, with the force under your hand instead of in a sentence.',
  },
  'work-energy-and-power': {
    gameId: 'sim-newton',
    label: 'Newton’s second law',
    why: 'Change the force and the distance it acts over, and see what the cart does.',
  },
  gravitation: {
    gameId: 'sim-orbit',
    label: 'Orbital mechanics',
    why: 'Circular speed, escape speed and what a small change in either one does to the orbit.',
  },
  'wave-motion': {
    gameId: 'sim-waves',
    label: 'Wave interference',
    why: 'Two sources, real cancellation, and nodal lines you can count.',
  },
  'mechanical-waves': {
    gameId: 'sim-waves',
    label: 'Wave interference',
    why: 'Two sources, real cancellation, and nodal lines you can count.',
  },
  sound: {
    gameId: 'sim-waves',
    label: 'Wave interference',
    why: 'Interference is why two speakers can make a quiet spot in a loud room.',
  },
  resonance: {
    gameId: 'sim-waves',
    label: 'Wave interference',
    why: 'Drive a system near its own frequency and see why the amplitude grows.',
  },
  'black-holes': {
    gameId: 'relativity',
    label: 'Relativity Lab',
    why: 'Event horizons and time dilation, straight after the page that explained them.',
  },
};

/** The practice entry for a lesson title, or null. */
export const practiceFor = (title) => PRACTICE_LINKS[slugify(title)] || null;
