import { EINSTEIN_KNOWLEDGE, BOHR_KNOWLEDGE } from './physicsA';
import { FEYNMAN_KNOWLEDGE, NOETHER_KNOWLEDGE, TURING_KNOWLEDGE } from './physicsB';
import { NIETZSCHE_KNOWLEDGE, DOSTOEVSKY_KNOWLEDGE, SONTAG_KNOWLEDGE, IBN_KHALDUN_KNOWLEDGE } from './humanities';
import { CURIE_KNOWLEDGE, MCCLINTOCK_KNOWLEDGE } from './life';

/**
 * Background knowledge per figure: the canonical topics of their field that sit
 * beside the five documented positions. Positions are arguments the figure is
 * known for; knowledge is the domain they could be asked about — the equations,
 * experiments, books, institutions and disputes that a reader will ask about
 * when they want to talk to the person rather than read the résumé.
 */
export const MIND_KNOWLEDGE = {
  einstein: EINSTEIN_KNOWLEDGE,
  bohr: BOHR_KNOWLEDGE,
  feynman: FEYNMAN_KNOWLEDGE,
  nietzsche: NIETZSCHE_KNOWLEDGE,
  dostoevsky: DOSTOEVSKY_KNOWLEDGE,
  sontag: SONTAG_KNOWLEDGE,
  curie: CURIE_KNOWLEDGE,
  'ibn-khaldun': IBN_KHALDUN_KNOWLEDGE,
  noether: NOETHER_KNOWLEDGE,
  mcclintock: MCCLINTOCK_KNOWLEDGE,
  turing: TURING_KNOWLEDGE,
};

export const knowledgeFor = (mindId) => MIND_KNOWLEDGE[mindId] || [];
