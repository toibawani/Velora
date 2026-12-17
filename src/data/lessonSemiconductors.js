const SEMICONDUCTORS_MODULE = {
  id: 'extra-semiconductors',
  title: 'Semiconductors',
  intro:
    'Why a few impurity atoms in a pure crystal can turn an insulator into the switch that runs every computer on Earth.',
  topics: [
    {
      id: 'semiconductors',
      title: 'Semiconductors',
      kicker: 'Physics',
      minutes: 23,
      reviewed: false,
      story:
        'On 23 December 1947, John Bardeen, Walter Brattain and William Shockley at Bell Labs demonstrated a device that amplified an electrical signal using a block of germanium, a contact, and a strip of gold foil. The point-contact transistor was born from a decade of work on the surfaces of [[semiconductors|semiconductor]], materials that conduct electricity far worse than copper yet far better than glass. Before it, radios and computers used vacuum tubes that glowed hot, broke, and took up space. Within a decade the [[transistor]] replaced them, and in 1958 Jack Kilby and Robert Noyce built the first [[integrated circuit]], putting several devices on one chip. Today a phone processor holds tens of billions of transistors on a piece of silicon the size of a fingernail. The physics behind that scale fits in a few paragraphs, and it rests on the quantum behaviour of electrons in a crystal lattice.',
      sections: [
        {
          heading: 'Bands come from bonds',
          body:
            'Consider silicon. Each atom has four [[valence electrons]] that form covalent bonds with four neighbours in a diamond lattice. When billions of atoms join, the discrete atomic energy levels broaden into bands. Each bond corresponds to a pair of electrons in a filled band, the [[valence band]]. Above it sits the next set of allowed levels, the [[conduction band]]. The energy range with no allowed levels between them is the [[band gap]].\n\nA perfect crystal with a full valence band and an empty conduction band cannot carry a steady current. Every electron is locked in a bond and any small electric field only shifts them slightly, with no empty state to move into. This is an insulator. In a metal, the highest band is only partly filled, so electrons near the top have empty states within easy reach and conduct freely. A semiconductor sits in between, with a gap small enough that thermal energy or light can push electrons across.\n\nThe gap of silicon is about 1.1 electronvolts at room temperature. Germanium has 0.67 electronvolts. Gallium arsenide has 1.42 and also emits light efficiently because its gap is direct, with the lowest conduction-band state aligned to the highest valence-band state in momentum. Silicon, with an indirect gap, emits light poorly, which is why lasers in chips are hard to build from silicon alone.',
        },
        {
          heading: 'Electrons and holes',
          body:
            'When an electron leaves a bond and enters the conduction band, it leaves behind an empty state in the valence band. The motion of that empty state behaves like a particle with positive charge, and physicists call it a [[hole]]. When an electric field is applied, electrons drift one way and holes drift the other, so both contribute to the current. Holes are not real particles. They are collective excitations of the filled valence band, but their bookkeeping is exact: a missing electron of charge minus e and momentum p acts like a particle of charge plus e and momentum minus p.\n\nEach electron in the conduction band carries a [[delocalised]] wavefunction spread over many lattice sites. The periodic potential of the lattice changes how it responds to fields, so physicists assign it an effective mass and a charge. Bands can show different curvatures in different directions, giving anisotropic effective masses.\n\nThermal energy creates electron-hole pairs spontaneously. At room temperature, the number of intrinsic carriers in pure silicon is about 10^10 per cubic centimetre, tiny compared with the 5 times 10^22 atoms per cubic centimetre. Pure silicon is therefore a poor conductor at room temperature. Doping changes that by many orders of magnitude, with only one impurity atom per million silicon atoms.',
        },
        {
          heading: 'Doping: adding the right impurity',
          body:
            'A [[dopant]] is an impurity atom of a different valence from the host. Replace one silicon atom with phosphorus, which has five valence electrons. Four form bonds with the host, and the fifth sits loosely bound near the atom. Its energy lies just below the conduction band, about 0.045 electronvolts, so at room temperature it is almost always donated to the band. The crystal becomes n-type, with extra mobile electrons and fixed positively charged donor ions. Boron, with three valence electrons, does the reverse: it accepts an electron from a bond and creates a mobile hole. The crystal becomes p-type.\n\nDoping does not change the crystal charge. Every donor ion is balanced by an electron, and the material remains neutral overall. What changes is the number of mobile carriers and the position of the chemical potential, called the [[Fermi level]]. In an undoped crystal the Fermi level sits near the middle of the gap. Donor doping pushes it up toward the conduction band. Acceptor doping pulls it down toward the valence band. The Fermi level is not a particle. It is the energy where the probability of finding an electron is one half, and its position controls all the blocking behaviour of a device.',
        },
        {
          heading: 'Worked example: how much does a little boron do?',
          body:
            'Take pure silicon and add one boron atom for every 10^6 silicon atoms. Silicon has about 5 times 10^22 atoms per cubic centimetre, so the acceptor density is 5 times 10^16 per cubic centimetre. Assume each acceptor provides one mobile hole, since room temperature is much larger than the acceptor binding energy of 0.045 electronvolts. The hole density is then about 5 times 10^16 per cubic centimetre, enormously larger than the intrinsic carrier count of 10^10.\n\nThe conductivity is the carrier density times charge times mobility. For holes in silicon at this doping level the mobility is roughly 450 square centimetres per volt-second. Multiply: 5 times 10^16 times 1.6 times 10^-19 coulombs times 450, giving about 3.6 siemens per centimetre, or a resistivity of about 0.28 ohm-centimetres. Pure silicon has a resistivity of about 200,000 ohm-centimetres at room temperature. One part per million of boron changed the conductivity by nearly six orders of magnitude.\n\nThe electron and hole densities multiply to a constant at a given temperature, a relation called the mass-action law, equal to the square of the intrinsic density. Add donors and the hole count falls to keep the product fixed. That symmetry is what makes junctions work: where p-type meets n-type, the carriers diffuse across and cancel, leaving a region without mobile charge.',
        },
        {
          heading: 'The p-n junction and the diode',
          body:
            'Join p-type and n-type silicon in a single crystal. Holes diffuse from the p side into the n side and electrons diffuse the other way. They recombine near the boundary and leave behind uncovered fixed ions, positive on the n side and negative on the p side. This layer is called the depletion region, and the ions set up an electric field that opposes further diffusion. Equilibrium arrives when the field balances the concentration gradient.\n\nThe [[p-n junction|pn junction]] conducts in one direction. Apply a voltage with the p side positive and the field is reduced, the barrier for carriers drops, and current flows exponentially with voltage. Reverse the voltage and the depletion region widens, the barrier grows, and only a tiny leakage current flows until breakdown. This rectification is the diode. The same junction can detect light: an absorbed photon creates an electron-hole pair in the depletion region, the field separates the pair, and a current appears. A solar cell is a large junction built to do exactly this, and a light-emitting diode runs the process backward.\n\nAn [[exciton]], a bound electron-hole pair, forms in some semiconductors when the Coulomb attraction holds the two together. Excitons are neutral and can carry energy through a crystal without carrying net charge. In organic light-emitting diodes and some two-dimensional materials, exciton physics controls colour and efficiency.',
        },
        {
          heading: 'The transistor and the integrated circuit',
          body:
            'A transistor is a three-terminal device in which a small current or voltage at one terminal controls a larger current between the other two. The bipolar junction transistor uses two p-n junctions back to back. The modern workhorse is the metal-oxide-semiconductor field-effect transistor, built as a source and drain of one doping type separated by a channel of opposite type, with a thin insulating oxide and a metal gate above. A positive gate voltage on an n-channel device pulls electrons into the channel and turns it on. Remove the gate voltage and the channel is empty and the device is off.\n\nShrinking the device has driven computing for sixty years. Early planar transistors were millimetres wide. Current advanced logic transistors have gates tens of nanometres long and channels only a few nanometres thick. Below about 20 nanometres, short-channel effects cause leakage and make further scaling hard. The industry responded with new geometries: fin field-effect transistors around 2011 and gate-all-around nanosheet transistors around 2022. Further gains come from stacking devices, new channel materials and improved packaging.\n\nAn [[integrated circuit]] connects many transistors with metal wires on a single substrate. The manufacturing process is planar: deposit a layer, pattern it with light through a mask, etch the exposed parts, repeat. A modern logic chip uses more than a hundred process steps, extreme ultraviolet lithography with a wavelength of 13.5 nanometres, and clean rooms with particle counts lower than a hospital operating theatre. Yield, the fraction of working chips on a wafer, depends on defect density, and fab economics revolve around pushing defect rates down.',
        },
        {
          heading: 'Why size and shape change behaviour',
          body:
            'When a crystal is smaller than the distance an electron travels before scattering, the electron behaves like a wave in a box. Quantum dots are semiconductor nanocrystals a few nanometres across, and their total size is comparable to the electron wavelength. The energy levels become discrete, like those of an atom, and the colour of light they absorb or emit depends on size. A 2-nanometre cadmium selenide dot glows blue; a 6-nanometre dot glows red. These dots are used in displays, in bioimaging and in research on quantum light sources.\n\nTwo-dimensional materials show a different kind of control. Graphene is a single atomic layer of carbon with a zero gap and very high carrier mobility. Molybdenum disulfide, a semiconductor monolayer, has a direct gap of about 1.8 electronvolts and strong light-matter interaction, which makes it a candidate for ultrathin transistors and photodetectors. Heterostructures, sandwiches of different layers, let engineers design band offsets and confine carriers in layers one atom thick.\n\nAt the other extreme, power electronics need materials that survive high voltages and temperatures. Silicon carbide and gallium nitride have wide gaps of 3.2 and 3.4 electronvolts. They now dominate electric-vehicle inverters, fast chargers and radio-frequency amplifiers. The difference is not just band gap; higher breakdown fields let the same current flow through a much thinner drift region, which saves energy.',
        },
        {
          heading: 'Measuring the properties',
          body:
            'Hall measurements determine carrier type and density. A current flows along a sample in a magnetic field perpendicular to it, and the magnetic force deflects carriers sideways, building a transverse voltage. The sign of that voltage gives the carrier charge, and its size gives the density. Doping levels, mobilities and even quantum Hall effects, measured first by Klaus von Klitzing in 1980, all come from this setup.\n\nOptical methods complement electrical ones. Photoluminescence, absorption and Raman scattering probe excitons, defects and crystal quality. A [[band gap]] can be measured directly from the absorption edge. Capacitance-voltage measurements reveal the depletion width and therefore the doping profile. X-ray diffraction checks the lattice constant, which shifts when dopants change. Surface analysis methods detect trace contamination that would ruin a device.\n\nThese tools matter because real semiconductors contain defects. Vacancies, dangling bonds at interfaces and metal impurities create trap states inside the gap. A trap can capture a carrier and release it later, degrading a transistor or a solar cell. Passivating surfaces, often with hydrogen or an oxide, and using gettering to pull metal impurities away from active regions, are central to device manufacturing.',
        },
        {
          heading: 'Limits and the open question',
          body:
            'The first limit is thermal. Smaller transistors leak more current, and at a gate length near a few nanometres the switch can no longer turn cleanly off. A related rule, Dennard scaling, broke around 2006: as devices shrank, power density no longer stayed constant, so clock speeds stopped rising. Since then performance gains have come from more cores and better architecture rather than faster clocks.\n\nThe second limit is the cost of making smaller features. Extreme ultraviolet lithography machines cost well over a hundred million dollars each, and each generation of chip plants costs tens of billions. Only a few companies and countries can sustain leading-edge manufacturing, which has made semiconductors a matter of national security and industrial policy.\n\nBeyond silicon, researchers test two-dimensional channels, ferroelectric memories, spintronic devices that use electron spin instead of charge, and neuromorphic circuits that process signals in a way closer to neurons. Whether any of these replaces silicon for general logic is open. Silicon has decades of investment behind it, and its native oxide is a nearly perfect insulator, a gift that made the whole industry possible.',
        },
      ],
      connections: [
        'Chemistry: bonding theory and orbital overlap explain why some crystals are conductors, semiconductors or insulators.',
        'Electrical engineering: diodes, solar cells, light-emitting diodes and transistors are all built from junctions and doped regions.',
        'Photonics: direct-gap semiconductors turn electrical current into light for fibre-optic communication and displays.',
      ],
      uncertainty:
        'Band theory, doping, junction operation and transistor scaling laws are well established. Which material or architecture will replace silicon at the end of scaling is not known.',
      career:
        'Semiconductor process engineers, device physicists, materials scientists and circuit designers work across fabrication, metrology, packaging and reliability.',
      sources: [
        { label: 'Sze, S. M. and Ng, K. K., Physics of Semiconductor Devices, 3rd edition, Wiley, 2006.', url: 'https://doi.org/10.1002/0470068329' },
        { label: 'Ashcroft, N. W. and Mermin, N. D., Solid State Physics, Saunders College, 1976.', url: 'https://openlibrary.org/search?q=Solid+State+Physics+Ashcroft+Mermin' },
        { label: 'Riordan, M., Hoddeson, L. and Herring, C., "The invention of the transistor", Reviews of Modern Physics 71, S336-S345, 1999.', url: 'https://doi.org/10.1103/revmodphys.71.s336' },
        { label: 'Kilby, J. S., "Invention of the integrated circuit", IEEE Transactions on Electron Devices 23, 648-654, 1976.', url: 'https://doi.org/10.1109/t-ed.1976.18467' },
        { label: 'Taur, Y. and Ning, T. H., Fundamentals of Modern VLSI Devices, 2nd edition, Cambridge University Press, 2009.', url: 'https://doi.org/10.1017/cbo9781139195065' }
      ],
    },
  ],
};

export default SEMICONDUCTORS_MODULE;
