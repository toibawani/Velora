export const DEEP_ADVANCED_Q = {
  id: 'extra-advanced-physics-q',
  title: 'Advanced Physics: ER = EPR',
  intro:
    'Two entangled particles and a wormhole connecting two black holes may be the same thing seen in two ways.',
  topics: [
    {
      id: 'the-er-epr-conjecture',
      title: 'The ER = EPR Conjecture',
      kicker: 'Advanced Physics',
      minutes: 21,
      reviewed: false,
      story:
        'In 1935, Albert Einstein published two papers that could hardly seem less alike. With Boris Podolsky and Nathan Rosen he described what is now called the [[epr paradox|EPR paradox]]: two particles in an [[entangled|entanglement]] state show correlated results however far apart they are. With Rosen he described a bridge in spacetime, a solution of general relativity joining two regions through a wormhole. The two papers appeared in the same year and were forgotten or dismissed for decades. In 2013, Juan Maldacena and Leonard Susskind put them together. They proposed that an [[Einstein-Rosen bridge|einstein-rosen bridge]] is the geometrical description of quantum entanglement, and that maximally entangled black holes are connected by a wormhole. The conjecture, known as [[ER = EPR|er = epr]], has no proof in full quantum gravity. Yet it has reshaped how physicists think about space, entanglement and black holes.',
      sections: [
        {
          heading: 'Two old papers and one daring identification',
          body:
            'The EPR paper pointed out that quantum mechanics predicts perfect correlations between distant measurements. Measuring the spin of one particle of a singlet pair tells you the spin of the other, no matter how far away it is. Einstein called this spooky action at a distance and argued that the quantum description must be incomplete. Bell later showed that the correlations violate local hidden variables and are real. The [[epr paradox|EPR paradox]] became a cornerstone of quantum information.\n\nThe Einstein-Rosen bridge is a different beast. In 1935, Einstein and Rosen found a solution in which space is connected by a throat between two asymptotic regions. The bridge is not a shortcut through space: it pinches off too fast for light to cross, and it is not traversable by an ordinary traveller. For decades it was a mathematical curiosity. Then Maldacena and Susskind noticed that both constructions involve a pair of systems entangled with each other. Their conjecture went further: any entangled pair is connected by a microscopic wormhole, and the wormhole is not a separate object but the spacetime geometry that entanglement creates.',
        },
        {
          heading: 'The thermofield double and the wormhole',
          body:
            'The cleanest case is a pair of identical black holes in anti-de Sitter space, linked through the AdS/CFT correspondence to two copies of a conformal field theory. The entangled state of the two boundary theories is called the thermofield double. In the bulk gravity description, the two black holes are joined by a smooth wormhole, the two-sided black hole first described by Werner Israel, Stephen Hawking and others. The wormhole is not put in by hand. It follows from the entanglement pattern of the quantum state on the boundary. If the entanglement vanishes, the wormhole pinches off and space disconnects.\n\nThe correspondence is precise in this setting. The thermofield double state has a dual description as a black hole interior geometry. Turning on entanglement between the two CFTs turns on a connected wormhole in the bulk. This does not prove that every entangled pair of electrons is joined by a tiny wormhole. It shows that in the best-understood example of quantum gravity, entanglement and geometry are two descriptions of one thing. The ER = EPR conjecture extends the lesson to all entanglement, but the extension is not proven.',
        },
        {
          heading: 'Worked example: how much entanglement creates how much geometry?',
          body:
            'In AdS/CFT, the geometry of a region is related to the entanglement entropy of the boundary theory by the Ryu-Takayanagi formula: S = Area(gamma) / (4 G), where gamma is the minimal surface ending on the boundary region. Each bit of entanglement corresponds to a tiny area. Take a black hole of horizon area A. Its entropy in bits is A c cubed / (4 G hbar ln 2), about A / (4 l_P squared ln 2) with l_P squared = 2.61 times 10^-70 square metres.\n\nSuppose a black hole has mass equal to the Sun, so its horizon radius is 2.95 kilometres and its area is 1.10 times 10^8 square metres. The number of bits is 1.10 times 10^8 divided by (4 times 2.61 times 10^-70 times 0.693), which is about 1.5 times 10^77 bits. That is the entanglement entropy between the two boundary theories, and it is also the amount of entanglement needed to keep the wormhole of that black hole open. Each unit of Planck area carries a fraction of a bit at leading order. Remove entanglement and the geometry loses area. The quantitative link between bits and area is the heart of the modern understanding of holography.',
        },
        {
          heading: 'Can a wormhole be traversable?',
          body:
            'An ordinary Einstein-Rosen bridge collapses before anything can cross it, so ER = EPR would be untestable if entanglement only produced dead-end wormholes. In 2016, Ping Gao, Daniel Jafferis and Aron Wall found a way to make the wormhole traversable. Their idea was to couple the two boundary theories with a double-trace interaction, which is a kind of signalling between the two sides. The coupling injects negative energy into the wormhole throat, keeping it open long enough for a message to pass. The effect is tiny and relies on the interaction, which is why it still respects quantum mechanics even though the wormhole appears to shortcut the distance.\n\nIn 2019, Maldacena and Qi proposed an even simpler model: two coupled SYK models, known as the eternal traversable wormhole, with no black hole horizon at all. In 2022, a team led by Daniel Jafferis and collaborators simulated a traversable wormhole on Google Sycamore superconducting qubits. The experiment used a small number of qubits and teleportation to emulate the gravitational model. It was not a literal wormhole in space. It was a quantum simulation of a holographic model that shows behaviour consistent with the conjecture, and it demonstrated how ideas from quantum gravity can be studied with quantum computers.',
        },
        {
          heading: 'Why the conjecture matters for black holes',
          body:
            'The most important application is to the [[black hole information paradox]]. When a black hole forms and evaporates, it emits [[hawking radiation]]. If each Hawking particle is emitted independently, the radiation is thermal and information about the infalling matter is lost. But if the black hole and its radiation are entangled according to a pattern dictated by the wormhole picture, then the radiation can carry away the information, and the entropy of the radiation follows the Page curve, rising then falling as the black hole shrinks. In 2019 and 2020, work on replica wormholes and islands showed how the Page curve emerges from gravity calculations, with wormholes contributing a saddle that restores unitarity.\n\nER = EPR also resonates with the [[firewall paradox]]. If entanglement creates smooth geometry, then trying to break the entanglement between late radiation and the interior might create a high-energy wall at the horizon. The conjecture suggests that the resolution involves non-local connections rather than a literal firewall. It also connects to quantum error correction. Maldacena, Susskind and others noted that the bulk interior of a black hole is encoded in the boundary like logical information encoded in a code, and wormholes represent the protected channels through which it can be reconstructed.',
        },
        {
          heading: 'The criticisms and the limits',
          body:
            'The conjecture is far from proven. There is no non-perturbative definition of quantum gravity in which one can write down a wormhole for every entangled electron pair. In the real world, an electron has negligible mass and no event horizon, so a wormhole connecting it to a distant partner would be a microscopic quantum gravity object, far beyond experiment. Moreover, a pair of entangled particles is not a black hole. The wormhole, if it exists, must be a Planck-scale connection with no classical geometry, and what that means is unclear.\n\nSome physicists argue that ER = EPR is a tautology in AdS/CFT, true by the dictionary between the two descriptions, rather than a new physical principle. Others note that it depends on the specific kind of entanglement: the thermofield double has highly nonlocal, finely tuned correlations, unlike the ordinary entanglement of two qubits in a lab. Yet the conjecture has proven fruitful. It has motivated models of traversable wormholes, ideas about how to recover information from black holes, and connections between entanglement and geometry that now drive much work in quantum gravity.',
        },
        {
          heading: 'Space from entanglement: a reader guide',
          body:
            'For a reader trying to picture ER = EPR, it helps to separate three claims. The first is proven within AdS/CFT: maximally entangled black holes are dual to connected wormhole geometries. The second is suggestive and widely supported: entanglement in a quantum state creates connectivity in the corresponding geometry. The third is speculative: every entangled pair, even two photons, is joined by a tiny wormhole. The first claim is a calculation. The second is a principle extracted from many examples. The third is a conjecture with no direct test.\n\nAll three point in the same direction: space may not be fundamental. Spacetime geometry could be a way of organising the entanglement between quantum degrees of freedom. The relation between area and entropy, the Ryu-Takayanagi formula, the thermofield double, and the Page curve all fit this picture. The modern question is not whether entanglement shapes geometry, but which theory gives the exact dictionary for every state. On that, string theory, loop quantum gravity and tensor network approaches all have something to say, and none has the final word.',
        },
      ],
      connections: [
        'EPR and Bell: the original entanglement argument and its experimental confirmation.',
        'Black holes: wormholes and the information paradox are tested through the Page curve and replica wormholes.',
        'Holography: AdS/CFT gives the only precise setting where wormholes and entanglement are known to correspond.',
      ],
      uncertainty:
        'The correspondence is established for special entangled black holes in AdS/CFT. Extending it to all entanglement and to our universe is unproven.',
      career:
        'Quantum gravity theorists, string theorists working on holography and quantum information theorists studying black hole reconstruction.',
      sources: [
        { label: 'Wikipedia, "ER = EPR"', url: 'https://en.wikipedia.org/wiki/ER_%3D_EPR' },
        { label: 'Maldacena and Susskind, "Cool horizons for entangled black holes", Fortsch. Phys. 61 (2013)', url: 'https://doi.org/10.1002/prop.201300020' },
        { label: 'Wikipedia, "Einstein-Rosen bridge"', url: 'https://en.wikipedia.org/wiki/Einstein%E2%80%93Rosen_bridge' },
      ],
    },
  ],
};
