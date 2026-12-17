export const DEEP_ADVANCED_U = {
  id: 'extra-advanced-physics-u',
  title: 'Advanced Physics: Cosmic Censorship',
  intro:
    'When gravity crushes matter, does nature always hide the point of infinite density behind a horizon?',
  topics: [
    {
      id: 'the-cosmic-censorship-hypothesis',
      title: 'The Cosmic Censorship Hypothesis',
      kicker: 'Advanced Physics',
      minutes: 21,
      reviewed: false,
      story:
        'In 1965, Roger Penrose proved that a sufficiently massive cloud of matter that collapses under its own gravity must form a [[singularity]], a place where curvature and density become infinite. Three years later, Penrose noticed a puzzle. General relativity allows solutions in which a singularity is visible from the outside, a naked singularity. If such an object formed in nature, it could send signals from a region where predictability breaks down. Penrose proposed a remedy he called cosmic censorship: the laws of physics conspire to hide every singularity behind an event horizon. The idea is not a theorem. It is a conjecture, and one of the most important in classical general relativity. It says, in effect, that the universe protects its own predictability. Whether it is true, and in what precise form, has been debated for more than fifty years.',
      sections: [
        {
          heading: 'The singularity theorems and why they startled physicists',
          body:
            'Penrose used the mathematics of light rays and the focusing of geodesics to prove that singularities are generic. A trapped surface, a closed surface where all light rays converge inward, must lead to a singularity if the matter obeys reasonable energy conditions. His 1965 theorem applied to collapsing stars. With Stephen Hawking, he extended the argument to the early universe, showing that the big bang singularity is not an artefact of symmetry. The theorems do not say a singularity exists in a particular place. They say that spacetime cannot be extended smoothly in the future, and that classical general relativity cannot be complete.\n\nGiven that, the question changed. Since singularities exist, do we ever see one? A singularity is not a surface but a boundary of spacetime, a place where the metric breaks down. If a singularity is not hidden behind an [[event horizon]], light and particles can travel from it to distant observers. The [[naked singularity]] would send signals whose behaviour is not predictable by the theory. That would destroy determinism. Cosmic censorship says this does not happen. The [[cosmic censorship]] hypothesis comes in weak and strong forms. Weak cosmic censorship says no naked singularity can form from the collapse of physically reasonable matter without fine-tuning. Strong cosmic censorship says spacetime is globally hyperbolic, meaning the future is determined by initial data, for generic initial data.',
        },
        {
          heading: 'The Kerr solution and the structure of horizons',
          body:
            'For a rotating black hole, the solution found by Roy Kerr in 1963 has a ring-shaped singularity and a horizon that hides part of it. The [[kerr black hole]] has an inner horizon, called a Cauchy horizon, beyond which physics becomes unpredictable if the inner region is followed. The singularity itself lies inside the inner horizon and is ring-like. In 1966, C. W. Carter and others noted that for an exactly extremal Kerr black hole, where the spin equals the mass in geometric units, the two horizons merge, opening a route that would let one approach the singularity from the outside. The extremal case is measure-zero among physical states, so advocates of cosmic censorship say it cannot be reached in nature.\n\nReal black holes are formed from collapsing matter, not from the exact Kerr solution. If they rotate, they carry angular momentum, and the spin parameter is bounded by the mass. Cosmic censorship, if true, requires that the spin can never exceed the bound and that the horizon can never be destroyed by adding matter or energy. This is the weak form applied to black holes. Hawking and others suggested a topological version: the topology of an event horizon can never disappear by classical processes. These statements are a set of closely related conjectures rather than one single theorem.',
        },
        {
          heading: 'Worked example: the hoop conjecture',
          body:
            'In 1972, Kip Thorne proposed a rough criterion, the [[hoop conjecture]], for when a black hole forms: a mass M must be compressed inside a hoop of circumference about 4 pi G M / c squared. That is twice the familiar Schwarzschild radius, or the diameter of the event horizon as measured by a distant observer times 2 pi. For a mass equal to the Sun, M = 1.989 times 10^30 kilograms, G M / c squared = (6.674 times 10^-11 times 1.989 times 10^30) / (2.998 times 10^8) squared = 1.327 times 10^20 / 8.988 times 10^16 = 1477 metres. So the hoop circumference is 4 pi times 1477 = 18,560 metres, about 18.6 kilometres.\n\nFor the Earth, M = 5.972 times 10^24 kilograms, G M / c squared = 4.44 times 10^-3 metres, and the hoop circumference is 4 pi times 4.44 times 10^-3 = 0.0558 metres, about 5.6 centimetres. Compressing the whole Earth inside a hoop the size of a coffee cup would create a black hole. The density at the centre would be about 3 M / (4 pi r cubed) with r = 0.0089 metres, around 2 times 10^30 kilograms per cubic metre, far above nuclear density. The hoop conjecture captures the intuition that black hole formation is a threshold phenomenon: too little compression and the material bounces or disperses; enough and a horizon forms. It also hints why hidden singularities are the generic outcome.',
        },
        {
          heading: 'Counterexamples, critical collapse and the fine-tuning question',
          body:
            'Cosmic censorship has a subtlety: fine-tuned data can produce a naked singularity. A spherically symmetric scalar field with a carefully tuned initial profile was studied numerically by Matthew Choptuik in 1993. At the threshold between dispersal and black hole formation, the solution exhibits self-similar scaling and can produce a naked singularity at the critical point. This is called [[critical collapse]]. The singularity is not robust: any tiny change in the initial profile pushes the outcome to a black hole or to dispersal. Choptuik scaling remains one of the most striking results in numerical relativity, and it is a prototype for how censorship can hold generically while failing at isolated points. Whether it violates cosmic censorship depends on the exact formulation, and this is a live debate.\n\nAnother line of work by Demetrios Christodoulou and others studied dust and scalar fields. For certain matter models, including dust with anisotropic stress, solutions can form naked singularities in spherical symmetry. Whether these matter types are physically realistic is part of the question. The conjecture depends heavily on its exact formulation, and different versions can hold or fail for different matter models. Mathematicians have proved versions of weak cosmic censorship for small perturbations of black holes, and proving the full conjecture for general initial data remains one of the major open problems in general relativity.',
        },
        {
          heading: 'Testing the idea with black holes and stars',
          body:
            'Astrophysical tests of cosmic censorship are indirect but powerful. If naked singularities existed and were common, we would see explosions that release huge energy from a point source, with spectra unlike supernovae or gamma-ray bursts. Surveys have found no convincing candidate. In 2023 and 2024, the Event Horizon Telescope images of M87 and Sagittarius A* show shadows consistent with a horizon rather than a bare surface. A naked singularity would have a different appearance, often with a visible central region where light from the singularity escapes. The images are still coarse, but they constrain models with a horizonless compact object.\n\nA related question is whether black holes have hair or surfaces. The no-hair theorems say that stationary black holes are described by mass, spin and charge only. A firewall or a hard surface would change the ringdown of gravitational waves from merging black holes. The LIGO and Virgo detections of binary black hole mergers match the ringdown expected from a perturbed Kerr black hole within the precision available, with the first strong evidence for the 2, 2 and 3, 3 mode frequencies. Future detectors with higher sensitivity will test the no-hair property further. So far, the data are consistent with the simple horizon picture, which is indirect support for cosmic censorship.',
        },
        {
          heading: 'What censorship would mean for quantum gravity',
          body:
            'Cosmic censorship is a classical statement, but its failures would be dramatic in quantum gravity. If naked singularities can form, they would provide a laboratory for observing quantum gravity effects from the outside. Their absence makes quantum gravity harder to test. Some physicists, notably those working on string theory and loop quantum gravity, suspect cosmic censorship holds, because the resolution of singularities is expected to occur at the Planck scale and to be hidden inside a horizon. Others, like Penrose himself, have suggested that some forms of censorship might be violated in quantum processes or in the very early universe, where the big bang singularity was not hidden by a horizon.\n\n[[loop quantum gravity]] replaces the singularity inside black holes with a bounce, a region of high but finite curvature. In that picture, the horizon and cosmic censorship may survive, while the singularity itself is removed from the theory. [[string theory]] has made progress in proving a weak form of censorship for supersymmetric configurations, and the fuzzball proposal suggests black hole interiors are smooth stringy objects with no singularity at all. In every approach, the fate of the singularity is tied to the fate of the horizon. Whether the horizon is a sharp surface or a messy quantum region, and whether anything can escape from it, are among the deepest questions in physics.',
        },
        {
          heading: 'The unsettled status',
          body:
            'Cosmic censorship remains unproven. It is known to hold for some special settings, for example in the spherically symmetric Einstein-Vlasov system for certain configurations, and numerical relativity shows that black holes form generically in collapse simulations without obvious naked singularities. It is also known to be subtle. Exact statements require precise definitions of what counts as physically reasonable matter. The weak and strong forms can fail in different ways, and some models with exotic matter violate them. The conjecture is a guide rather than a law.\n\nWhat is not in doubt is its influence. Penrose introduced it as a safeguard for predictability, and it connects classical relativity to the information paradox, to quantum gravity and to astrophysical observations. It asks a simple question: does nature hide the places where its own rules break? The evidence so far says yes, generically. The mathematics says maybe not in every case. The question stays open, and that is what makes it one of the longest-running problems in theoretical physics.',
        },
      ],
      connections: [
        'General relativity: the singularity theorems are the foundation, and cosmic censorship asks whether they are always hidden.',
        'Black hole observations: Event Horizon Telescope images and gravitational-wave ringdowns test the no-hair and horizon picture.',
        'Quantum gravity: whether singularities are removed or hidden is central to loop quantum gravity and string theory.',
      ],
      uncertainty:
        'Cosmic censorship is proven only in restricted settings, and critical collapse shows naked singularities can form in finely tuned cases. The general conjecture is open.',
      career:
        'Mathematical relativists, numerical relativists, gravitational-wave astronomers and theoretical physicists studying black holes.',
      sources: [
        { label: 'Wikipedia, "Cosmic censorship hypothesis"', url: 'https://en.wikipedia.org/wiki/Cosmic_censorship_hypothesis' },
        { label: 'Penrose, "Gravitational collapse and space-time singularities", Phys. Rev. Lett. 14 (1965)', url: 'https://doi.org/10.1103/PhysRevLett.14.57' },
        { label: 'Wikipedia, "Critical phenomena (critical collapse)"', url: 'https://en.wikipedia.org/wiki/Critical_phenomena_(critical_collapse)' },
      ],
    },
  ],
};
