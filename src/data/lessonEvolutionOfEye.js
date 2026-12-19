export const DEEP_BIOLOGY_AA = {
  id: 'extra-weird-biology-aa',
  title: 'Weird Biology: The Evolution of the Eye',
  intro:
    'Eyes look too complex to have evolved by small steps. Yet comparative anatomy, genetics and models show how a light-sensitive patch can become a camera eye, many times over.',
  topics: [
    {
      id: 'the-evolution-of-the-eye',
      title: 'The Evolution of the Eye',
      kicker: 'Weird Biology',
      minutes: 23,
      reviewed: false,
      story:
        'In 1994, Dan-Eric Nilsson and Susanne Pelger asked a question that had bothered Darwin and his critics. Could something as complex as a camera eye evolve by small steps? They built a simple mathematical model of an eye, starting from a flat patch of light-sensitive cells. At each step they allowed a small change in shape, and they kept the change only if it improved the sharpness of the image. The model needed 1,829 small steps to reach a focused eye with a lens. With modest assumptions about selection and heredity, they estimated that the whole sequence could take about 364,000 generations. Their answer did not prove how eyes evolved in any one animal. It showed that the apparent problem is smaller than it looks. Eyes have evolved many times, in many forms, from [[eyespots|eyespot]] to the [[camera eye]] of an octopus and the [[compound eye]] of a fly.',
      sections: [
        {
          heading: 'Many eyes, many origins',
          body:
            'An eye is any organ that detects light and gives an animal useful information about it. Under that broad definition, eyes are everywhere. Land and Fernald reviewed the diversity of eyes in 1992 and estimated that eyes have evolved independently dozens of times, by one count between 40 and 65 times. Some animals have simple patches of light-sensitive cells. Others have cups, pinholes, lenses, mirrors or arrays of many small units.\\n\\nMolluscs alone show several different designs. A limpet has a simple cup. A nautilus has a pinhole eye with no lens. A scallop has dozens of small eyes along the edge of its shell. An octopus has a large camera eye that looks strikingly like a human eye. These are not all variations on one inherited plan. They arose in separate lineages, from different starting materials. The same is true across animals. The camera eye of a vertebrate and the camera eye of a cephalopod are a classic case of independent evolution. The similarity is real, but it is a similarity of solution, not of ancestry.',
        },
        {
          heading: 'One molecular toolkit',
          body:
            'The light sensor in almost every animal eye is built from an [[opsin]], a protein that sits in a membrane and changes shape when it absorbs a photon. The opsin is bound to a small molecule called retinal, which is made from vitamin A. Together they form a light-sensitive pigment. When light strikes, the retinal changes shape and the opsin triggers a cascade inside the cell. The cell that carries this machinery is a [[photoreceptor]]. In many eyes the opsin is [[rhodopsin]], the pigment used in rods and in many invertebrate eyes.\\n\\nThere are two major families of photoreceptor cells in animals. Ciliary photoreceptors, with a folded membrane like a cilium, are used in the vertebrate retina and in some invertebrate eyes. Rhabdomeric photoreceptors, with a brush-like membrane, are used in the compound eyes of insects and in the eyes of many other invertebrates. Both use opsins, but they belong to different opsin families. The genetic toolkit is ancient and shared. In 2005, Walter Gehring described how the gene Pax6 acts as a master control gene for eye development. Pax6 from a mouse can trigger eye development in a fly, and the fly gene can work in a mouse. The eyes are not homologous as organs, but the switches that start eye development are deeply conserved.',
        },
        {
          heading: 'From a patch to a cup',
          body:
            'A flat patch of photoreceptors can tell an animal whether light is present, but not where it comes from. Bend the patch into a shallow cup, and light from one side hits the cells at a different angle from light on the other. The animal can now compare the two sides and turn toward or away from the light. A deeper cup narrows the opening and improves direction sensing. A pinhole adds an image, though a blurry and dim one. A transparent layer over the opening can begin to bend light, and a thicker, shaped layer can act as a lens. Each stage adds information.\\n\\nThe key point is that each small change can be useful. An eye does not need to be half built and useless until the final step. Nilsson and Pelger modelled this sequence with a flat patch, a cup, a pinhole and a lens. Their model used simple geometry and optics. They calculated the number of small shape changes needed to move from one stage to the next, and they found that the sequence was continuous, with no awkward gap where function had to wait for a big leap. Later work added pigment cells, a protective cornea and two types of photoreceptor, but the logic is the same: a series of small improvements in spatial vision.',
        },
        {
          heading: 'Worked example: the 1,829 steps',
          body:
            'Nilsson and Pelger allowed each step to change the shape of the eye by at most 1 percent. After 1,829 such steps, the eye had improved its performance enormously. Since each step multiplies performance by 1.01, the total improvement is 1.01 raised to the power 1,829. Taking natural logs, the log of 1.01 is about 0.00995. Multiply by 1,829 and you get about 18.2. Raising e to the power 18.2 gives about 80 million. So the model spans a change of roughly 80 million times in its performance measure.\\n\\nHow long would that take? The authors assumed a heritability of 0.5 and modest selection, giving a response of about 0.005 percent per generation. The number of generations, n, then satisfies 1.00005 raised to the power n equals about 80,129,540. Taking logs gives n about 364,000 generations. With one year per generation, that is about 364,000 years. That is short compared with the hundreds of millions of years available since the first fossil eyes. The number depends on the assumptions, and no real eye followed this exact path. The calculation is a bound, not a history. It shows that the time available is not a barrier.',
        },
        {
          heading: 'Camera eyes and compound eyes',
          body:
            'A [[camera eye]] has one main light path and a retina that captures an image. The eye uses a [[crystalline lens]] to focus light onto the [[retina]], and nerve signals leave through the [[optic nerve]]. Vertebrates and cephalopods both built camera eyes, but the details differ. In the vertebrate eye, the photoreceptors point away from the incoming light, and the nerve fibres run along the front of the retina before gathering at the optic nerve. That arrangement creates a blind spot where the optic nerve leaves. In the octopus eye, the photoreceptors face the light and the nerve fibres leave from behind, so there is no blind spot. The two eyes are similar in optics and different in wiring, a strong sign that they evolved separately.\\n\\nA [[compound eye]] works on a different principle. It is built from many units called ommatidia, each with its own lens and a small group of photoreceptors. Each unit samples a small part of the visual field. The brain combines the samples into a mosaic image. Dragonflies and bees have tens of thousands of units; ants have far fewer. Compound eyes are good at detecting motion and are compact, but each unit is tiny, so diffraction limits their resolution. Some insects have apposition eyes, where each unit is optically isolated, and others have superposition eyes, where light from several units is focused onto one receptor, which helps in dim light.',
        },
        {
          heading: 'Worked example: what a lens can resolve',
          body:
            'The sharpness of an eye is limited by diffraction. Light passing through an opening of diameter D spreads into a small disc, and the angular radius of that disc is roughly 1.22 times the wavelength divided by D, in radians. Take green light with a wavelength of 550 nanometres. A human pupil in daylight is about 2 millimetres wide. The angular limit is 1.22 times 550 times 10 to the power minus 9, divided by 2 times 10 to the power minus 3. That equals about 3.36 times 10 to the power minus 4 radians. Multiply by 180 and divide by pi to get degrees: about 0.019 degrees, or 1.15 arcminutes. Human vision in good light is close to this limit, near one arcminute.\\n\\nNow take a compound eye with lenses about 25 micrometres across. The same formula gives 1.22 times 550 times 10 to the power minus 9, divided by 25 times 10 to the power minus 6, which is about 0.027 radians, or 1.5 degrees. A camera eye with a 2 millimetre pupil can resolve features roughly 80 times finer than a 25 micrometre facet. This does not mean compound eyes are poor. They cover wide angles, detect fast motion and use far less space. But the trade-off is real. To match a camera eye, a compound eye would need much larger facets or a different optical design, and insects have evolved several such designs.',
        },
        {
          heading: 'Why the same eye appears twice',
          body:
            'The camera eyes of vertebrates and octopuses are a textbook case of [[parallel evolution]]. Both lineages started from simpler light-sensing structures and arrived at a similar optical solution: a lens, a dark chamber and a sheet of photoreceptors. The fossil record and anatomy show that their last common ancestor did not have a camera eye. The similarities arose separately. The differences, such as the inverted vertebrate retina and the blind spot, reveal the different starting points. Evolution is a tinkerer, not an engineer. It works with the parts it has.\\n\\nThe lens itself shows this tinkering. In many animals, the transparent proteins of the crystalline lens are borrowed from ordinary enzymes or stress proteins. The same protein family may serve as a metabolic enzyme in one tissue and as a lens protein in the eye. This process, called gene sharing, lets evolution build a new function from an old gene without starting from scratch. Other eye genes were also co-opted. Pax6 and other transcription factors were already involved in head or sensory development before they became eye switches. The eye did not need a new set of genes. It needed new combinations and new regulation.',
        },
        {
          heading: 'Limits and trade-offs',
          body:
            'Eyes are expensive. They take energy to build and maintain, and they take space in the head. An eye that is too large may cost more than it gains. An eye that is too small cannot resolve much. In dim light, a larger pupil or a wider aperture helps, but a lens with a wide aperture suffers from blur and distortion. In bright light, a small pupil gives sharpness but less light. Animals solve these trade-offs differently. Nocturnal insects use superposition compound eyes. Cats and owls have large eyes with wide pupils and reflective layers behind the retina. Deep-sea fish may have tubular eyes that point upward, or large eyes that catch the faint glow of other animals.\\n\\nEyes can also be lost. Animals that live in complete darkness, such as cave fish and some cave spiders, often have reduced or absent eyes. Once vision gives no benefit, the cost of building and maintaining an eye can be saved, and mutations that break eye development are no longer removed by selection. The same logic explains why eyes vary so much across species. Selection builds them when they pay and lets them decay when they do not. The eye is not a perfect instrument. It is a local solution to a set of optical and economic problems.',
        },
        {
          heading: 'Open questions',
          body:
            'Researchers still ask how the first eyes appeared and what they were used for. The earliest light-sensitive cells may have served to set daily rhythms rather than to form images. Before eyes, animals may have used light to know day from night, or up from down. The fossil record of early eyes is sparse, because soft tissues rarely fossilise. Some Cambrian fossils preserve compound eyes with thousands of lenses, showing that complex eyes existed early in animal history.\\n\\nThere are unanswered questions about genetics too. How did the different opsin families diverge, and what changes in their amino acids shift the wavelength of light they absorb? How do regulatory changes in Pax6 and other genes produce different eye sizes and shapes? And how useful are the models? A model can show that a path is possible, not that it is the path taken. The eye is a well-studied case where theory, anatomy and genetics must be combined. Each approach gives a partial answer. Together they show that complexity is not evidence against gradual evolution. It is what gradual evolution can produce when selection has time and a toolkit to work with.',
        },
      ],
      connections: [
        'The Biology of Bioluminescence: light in the deep sea and the eyes that detect it evolved together.',
        'The Mystery of Animal Migration: many migrants use light cues and a compass that depends on vision.',
        'Predictive Coding in the Brain: vision is an active process of prediction, not a passive record.',
      ],
      uncertainty:
        'How the earliest light sensors were used, how opsin genes shifted their light sensitivity, and how much the model assumptions affect the eye evolution estimate are still open questions.',
      career: 'Evolutionary biologists, developmental biologists, neurobiologists, optical physicists and palaeontologists.',
      sources: [
        {
          label: 'Nilsson and Pelger, A pessimistic estimate of the time required for an eye to evolve (1994)',
          url: 'https://doi.org/10.1098/rspb.1994.0048',
        },
        {
          label: 'Land and Fernald, The Evolution of Eyes (1992)',
          url: 'https://doi.org/10.1146/annurev.ne.15.030192.000245',
        },
        {
          label: 'Gehring, New Perspectives on Eye Development and the Evolution of Eyes and Photoreceptors (2005)',
          url: 'https://doi.org/10.1093/jhered/esi027',
        },
        {
          label: 'Lamb, Collin and Pugh, Evolution of the vertebrate eye: opsins, photoreceptors, retina and eye cup (2007)',
          url: 'https://doi.org/10.1038/nrn2283',
        },
      ],
    },
  ],
};
