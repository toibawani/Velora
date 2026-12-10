// Human-written curriculum for VELORA. These notes are written for a curious person, not a textbook dump.
/**
 * Chemistry curriculum for VELORA.
 *
 * The first subject outside the original three, and the reason the Atlas
 * resolver had to learn about disciplines: the Atlas files these topics under
 * Science > Chemistry, and the field-to-subject map would otherwise have looked
 * for them in the physics curriculum and reported all seven as unwritten.
 */
export const CHEMISTRY_CURRICULUM = {
  name: 'Chemistry',
  description: 'How atoms join, break apart and rearrange, from a salt crystal to a living cell.',
  modules: [
    { id: 'physical-chemistry', title: 'Physical chemistry', intro: 'The rules a reaction has to obey before it can happen.', topics: [
      { id: 'atomic-structure', title: 'Atomic Structure', kicker: 'Why the periodic table works, and what an orbital actually is', minutes: 14,
        story: 'Chemistry began as a list of recipes - which powder turns which flame which colour - and the reason the recipes repeat in patterns took another century to find. The answer is that the electrons around a nucleus are only allowed certain arrangements, and every reaction, colour and material property in this subject is a consequence of which of those arrangements an atom is allowed.',
        sections: [
          { heading: 'Dalton makes it countable', body: 'John Dalton argued in 1808 that each element is made of identical atoms with a fixed weight, and that compounds combine in whole-number ratios. That is why 18 grams of water always contains 2 grams of hydrogen and 16 of oxygen, whatever you started with. Amedeo Avogadro proposed in 1811 that equal volumes of gas hold equal numbers of particles, and Stanislao Cannizzaro used that in 1858 to sort out the muddle over atomic weights that had lasted fifty years.' },
          { heading: 'Why the table works before the reason was known', body: 'Dmitri Mendeleev arranged the elements by atomic weight in 1869 and left gaps where a weight did not fit the pattern of properties. He predicted the properties of gallium and germanium, and they were found within twenty years with roughly the numbers he had guessed. The table worked before anyone knew about electron shells, which is why it is the most successful piece of pattern-spotting in the physical sciences.' },
          { heading: 'Electrons in shells, for a reason', body: 'J. J. Thomson found the electron in 1897, Rutherford placed the nucleus in 1911, and Bohr gave the shells energies in 1913. It takes 13.6 electronvolts to remove the electron from a hydrogen atom, and the pattern of such energies across the elements is what builds the table. A caesium atom holds its outermost electron loosely at about 3.9 electronvolts, so it gives it away easily; a neon atom holds on tight, so it does nothing at all.' },
          { heading: 'What the picture gets wrong', body: 'An orbital is not a path and not a place; it is a probability, and for the ground state of hydrogen that probability is highest right at the nucleus. That fact has consequences: it is why a proton can capture an electron and turn into a neutron. Drawing atoms as tiny solar systems is a useful lie that has to be given up before the chemistry of transition metals makes any sense.' },
          { heading: 'The one idea', body: 'Atoms are countable, and their electrons are only allowed certain arrangements; everything else in chemistry follows from that.' },
          { heading: 'Worked example', body: 'Carbon has 6 protons and 6 electrons. Its outer shell holds 4, so it forms four bonds. That single fact explains why carbon builds chains, rings and networks, and why the chemistry of life is mostly carbon chemistry.' },
          { heading: 'Common mistake', body: 'People think Mendeleev knew about electrons. He did not. He sorted by weight and left gaps, and the gaps were filled by elements whose properties he had predicted, which is why the table is a triumph of pattern-spotting rather than theory.' },
          { heading: 'Remember it', body: 'Atoms are countable; electrons are quantised. Three checks: (1) How did Dalton make atoms countable in 1808? (2) Why did Mendeleev leave gaps, and what happened to them? (3) Explain to a friend why drawing an atom as a solar system is a useful lie that must be given up.' }
        ], connections: ['Bonding is what these outer electrons do next.', 'The periodic table is the summary of this lesson, arranged as a grid.', 'Thermodynamics decides whether the arrangements actually form.'], uncertainty: 'What an atom is, as opposed to how it computes, is still argued. The orbitals are calculable and the spectra match to many decimal places, but whether the wave function describes something real or a state of knowledge is the same question physicists have about quantum mechanics, and chemists mostly work around it.', career: 'Materials and semiconductor design, spectroscopy, nuclear medicine, and every calculation in computational chemistry.', 
        sources: [
          { label: 'OpenStax Chemistry 2e, 6.4 Electronic Structure of Atoms', url: 'https://openstax.org/books/chemistry-2e/pages/6-4-electronic-structure-of-atoms-electron-configurations' },
          { label: 'Wikipedia, "Atomic theory" (Dalton 1808 and the weight disputes)', url: 'https://en.wikipedia.org/wiki/Atomic_theory' },
          { label: 'Wikipedia, "Periodic table" (Mendeleev, 1869, and the predicted gaps)', url: 'https://en.wikipedia.org/wiki/Periodic_table' }
        ]
      },
      { id: 'chemical-bonding', title: 'Chemical Bonding', kicker: 'Two theories, one bond, and a permanent argument about which to teach', minutes: 15,
        story: 'Hold two hydrogen atoms close together and they stick, releasing 436 kilojoules per mole when they do. Separate them by a little more than a tenth of a nanometre and they stop caring about each other. Almost all of chemistry is the negotiation in between, and the two theories that describe it have been arguing about the best bookkeeping for a century.',
        sections: [
          { heading: 'Lewis pairs, 1916', body: 'Gilbert Lewis proposed that atoms bond by sharing pairs of electrons, to reach a stable count of eight in the outer shell. The idea predicted the formulas of most simple compounds without any quantum mechanics, and the dot structures are still drawn on every whiteboard. Sodium chloride is the other case: sodium gives an electron away completely and the two ions then hold together by plain electrostatic attraction, which is why salt forms a lattice rather than molecules. ionic bonding is the name for this complete transfer.' },
          { heading: 'Two quantum theories of one bond', body: 'In 1927 Walter Heitler and Fritz London calculated the hydrogen molecule using quantum mechanics and got the bond energy roughly right, which founded valence bond theory and surprised everyone who thought chemistry was already finished. Within a year Friedrich Hund and Robert Mulliken developed molecular orbital theory, which spreads the electrons over the whole molecule instead. Both reproduce the same bond, and they are approximations of the same underlying physics with different bookkeeping.' },
          { heading: 'Why the argument is still live', body: 'Molecular orbital theory is the standard tool for spectra, magnetism and excited states, and it predicts that oxygen should be magnetic, which it is. Valence bond language is how chemists describe shapes and reaction mechanisms, because a curly arrow moving an electron pair is a sentence about a bond that people can follow. Textbooks pick one, courses pick one, and students meet the other later and have to reconcile them. That is a pedagogical disagreement with real consequences, not a scientific one: nobody disputes the measurements.' },
          { heading: 'Polar bonds and the shape of water', body: 'Linus Pauling introduced electronegativity in 1932 to rank how strongly an atom pulls shared electrons, from caesium at 0.7 to fluorine at 4.0. A bond between atoms far apart on that scale is polar, so hydrogen chloride carries a partial charge. Water is the extreme case: two O-H bonds at 104.5 degrees, both polar, plus hydrogen bonds between molecules, which is why ice floats and fish survive the winter. {{entropy}} and {{internal-energy}} set the limits. The density of ice is 0.917 grams per cubic centimetre, and lakes freeze from the top down.' },
          { heading: 'The one idea', body: 'Atoms bond to reach a stable count of electrons, and the two quantum theories that describe the bond are two bookkeeping systems for the same physics.' },
          { heading: 'Worked example', body: 'A hydrogen molecule holds 436 kJ per mole. Break it and you need 436 kJ; make it and you release 436 kJ. That number is the bond energy, and it is the same whether you compute it with valence bond theory or molecular orbital theory.' },
          { heading: 'Common mistake', body: 'People think valence bond and molecular orbital theory disagree about the bond. They do not: they disagree about how to write it down. The measurements are the same; the argument is about which picture helps you think.' },
          { heading: 'Remember it', body: 'Bonds are shared electrons reaching a stable count. Three checks: (1) Why does salt form a lattice rather than molecules? (2) Which theory predicts that oxygen is magnetic? (3) Explain to a friend why ice floats and why that matters for fish.' },
          { heading: 'Hydrogen bonds and why they matter', body: 'A hydrogen bond is not a true bond but an attraction between a hydrogen already bonded to an electronegative atom and another electronegative atom nearby. Each one is weak, about 20 kilojoules per mole, but together they hold water together, give DNA its double helix, and let proteins fold into working shapes. Breaking all the hydrogen bonds in a protein unfolds it and usually destroys its function, which is why a high fever can be dangerous. covalent bonding is the strong framework underneath; hydrogen bonds are the weak scaffolding on top. That is the chemistry of life. It is everywhere in a cell.' },
          { heading: 'Difficult words', body: 'Covalent bond: atoms sharing an electron pair. Ionic bond: one atom transfers an electron to another. Electronegativity: how strongly an atom pulls shared electrons. Bond energy: the energy needed to break a bond.' },
          { heading: 'Go deeper', body: 'Follow with molecular orbital theory for spectra and magnetism, thermodynamics for how bond energies drive reactions, and organic chemistry for what carbon does with four bonds.' }
        ], connections: ['Bond energies are the numbers thermodynamics uses.', 'Reaction mechanisms are written in the language of bonds breaking and forming.', 'Intermolecular forces decide boiling points and solubility.'], uncertainty: 'Which theory to teach first is a genuine and unresolved curriculum argument. There is also a live research dispute about charge-shift bonds, where the bond is held together mainly by the fluctuating ionic structures rather than by the shared pair, and the community has not agreed on how many bonds are of that kind.', career: 'Drug design and medicinal chemistry, polymer and materials development, catalysis, and the computational modelling of reaction pathways.', 
        sources: [
          { label: 'OpenStax Chemistry 2e, 8.1 Valence Bond Theory', url: 'https://openstax.org/books/chemistry-2e/pages/8-1-valence-bond-theory' },
          { label: 'OpenStax Chemistry 2e, 8.4 Molecular Orbital Theory', url: 'https://openstax.org/books/chemistry-2e/pages/8-4-molecular-orbital-theory' },
          { label: 'Wikipedia, "Chemical bond" (Lewis 1916 and the two quantum theories)', url: 'https://en.wikipedia.org/wiki/Chemical_bond' },
          { label: 'Wikipedia, "Molecular orbital theory" (Hund and Mulliken, 1928)', url: 'https://en.wikipedia.org/wiki/Molecular_orbital_theory' }
        ]
      },
      { id: 'thermodynamics', title: 'Thermodynamics', kicker: 'Whether a reaction can go, before anyone asks how fast', minutes: 15,
        story: 'Burn methane and it gives out heat and keeps going. Mix nitrogen and hydrogen and nothing happens until you heat them and push them against a catalyst. Both reactions are thermodynamically allowed. The difference is one of energy accounting, and it is the first question to ask about any reaction.',
        sections: [
          { heading: 'Enthalpy is the heat account', body: 'At constant pressure, the heat a reaction gives out or takes in is its change in enthalpy, written delta H. Burning one mole of methane releases about 890 kilojoules, which is why a gas hob works. Germain Hess noticed in 1840 that the total heat change depends only on where you start and finish, not on the route, which means you can add up known reactions to get an unknown one. That is how most of the numbers in a data table were assembled, and it is why a chemist can calculate the heat of a reaction no one has ever run.' },
          { heading: 'Entropy is the other half', body: 'Melting one mole of ice takes in about 6 kilojoules of heat and raises its entropy by about 22 joules per kelvin, because liquid water can be arranged in far more ways than the ordered crystal. Entropy is a count of arrangements, not a measure of mess, and the second law says the total of it in the universe increases. A reaction that reduces the entropy of the system can still happen if it dumps enough heat into the surroundings to raise theirs more.' },
          { heading: 'Gibbs ties them together', body: 'Josiah Willard Gibbs worked out in the 1870s that the useful criterion is delta G equals delta H minus T delta S, where G is the Gibbs free energy. When it is negative the reaction can go; when it is positive it cannot, at least not without help, which is why a thermodynamically allowed reaction may still sit in a bottle for years. Water boiling is the clearest example: below 100 degrees Celsius at one atmosphere the entropy gain of turning liquid into gas does not outweigh the enthalpy cost, and above it, it does.' },
          { heading: 'What the number does not tell you', body: 'A negative delta G says a reaction is allowed. It says nothing about how long it takes. A diamond at room temperature is thermodynamically unstable with respect to graphite and the conversion is so slow that nobody has watched it happen at ordinary conditions. Coal sitting in air is unstable and safe, until you light it, which is the same idea: allowed is not the same as fast. Thermodynamics answers whether, kinetics answers when, and confusing the two is how people end up expecting a spontaneous reaction to happen promptly.' },
          { heading: 'The one idea', body: 'A reaction can go if its Gibbs free energy is negative, and that says nothing about how fast it will go.' },
          { heading: 'Worked example', body: 'Burning one mole of methane releases about 890 kJ. That is the enthalpy. The entropy of the products is higher than the reactants, so at room temperature the Gibbs energy is strongly negative and the reaction is allowed. Allowed, not fast: you need a spark.' },
          { heading: 'Common mistake', body: 'People think a negative delta G means a reaction will happen. It does not: it means it can. Diamond is thermodynamically unstable at room temperature and nobody has watched it turn into graphite.' },
          { heading: 'Remember it', body: 'Enthalpy, entropy, Gibbs. Three checks: (1) What is Hess\'s law, and why is it useful? (2) Why can a reaction that reduces entropy still happen? (3) Explain to a friend why diamond is unstable but does not turn into graphite.' }
        ], connections: ['Kinetics is the other half of the question, and the next lesson but one.', 'Equilibrium is where the Gibbs energy is at its lowest.', 'Bond energies from the previous lesson are what the enthalpy numbers are made of.'], uncertainty: 'The word "disorder" for entropy survives in textbooks and misleads, because a tidy-looking system can hold more arrangements than a messy one. There is also an active question about how far thermodynamic reasoning extends to single molecules, where fluctuations are larger than the averages the theory is built on.', career: 'Process and reactor design, refrigeration and heat pumps, battery and fuel development, and any job that has to say whether a proposed reaction is worth building.', 
        sources: [
          { label: 'OpenStax Chemistry 2e, 5.3 Enthalpy', url: 'https://openstax.org/books/chemistry-2e/pages/5-3-enthalpy' },
          { label: 'OpenStax Chemistry 2e, 5.1 Energy Basics', url: 'https://openstax.org/books/chemistry-2e/pages/5-1-energy-basics' },
          { label: 'Wikipedia, "Gibbs free energy" (Gibbs, 1870s, and the criterion for spontaneity)', url: 'https://en.wikipedia.org/wiki/Gibbs_free_energy' }
        ]
      },
      { id: 'chemical-equilibrium', title: 'Chemical Equilibrium', kicker: 'Why a reaction that looks finished is still running both ways', minutes: 14,
        story: 'Seal nitrogen and hydrogen in a vessel with an iron catalyst and heat it, and the ammonia concentration climbs, then stops changing. Nothing has run out: the forward and reverse reactions are still going at the same rate, which is why the mixture sits still while the molecules do not.',
        sections: [
          { heading: 'A balance of rates, not a stopping point', body: 'Equilibrium arrives when the rate of the forward reaction equals the rate of the reverse one, so the concentrations stop changing even though both processes continue. The ratio of products to reactants at that point, each raised to its coefficient, is a constant at a given temperature. It is a ratio of rate constants, which is where it comes from, and that is why changing the temperature changes it while adding a catalyst does not.' },
          { heading: 'Le Chatelier, 1884', body: 'Henri Louis Le Chatelier stated a rule of thumb: disturb a system at equilibrium and it shifts in the direction that opposes the disturbance. Add reactant and it consumes some; raise the pressure and it moves toward the side with fewer gas molecules. The rule works for most textbook cases and is not a law, because it is a summary of what the equilibrium constant already implies rather than an independent principle.' },
          { heading: 'The Haber process, and why it runs hot', body: 'Making ammonia from nitrogen and hydrogen releases heat and reduces the number of gas molecules, so a low temperature and a high pressure both favour the product. The first plant ran around 200 atmospheres and 500 degrees Celsius with an iron catalyst, which looks like defying the thermodynamics until you notice the other constraint: at 200 degrees the reaction is so slow that no useful amount forms. The industrial conditions are a compromise between yield and rate, and the same compromise appears in almost every real process.' },
          { heading: 'Water, and the constant you already know', body: 'Water molecules split into hydrogen and hydroxide ions, and at 25 degrees Celsius the product of their concentrations is 1.0 x 10^-14 moles squared per litre squared. That single number is why a solution with a hydrogen ion concentration of 10^-7 moles per litre is neutral, why pH is defined as the negative logarithm of that concentration, and why adding acid to water cannot make it simultaneously acidic and basic. Every buffer in your blood is running this arithmetic, which is why your blood pH stays near 7.4.' },
          { heading: 'The one idea', body: 'A reaction at equilibrium is still running both ways at equal rates, and the ratio of products to reactants at that point is a constant at a given temperature.' },
          { heading: 'Worked example', body: 'Seal nitrogen and hydrogen with an iron catalyst at 500 degrees C and 200 atmospheres and the ammonia concentration climbs, then stops changing. The forward and reverse rates are equal, so the mixture sits still while the molecules do not.' },
          { heading: 'Common mistake', body: 'People think equilibrium means the reaction has stopped. It has not: it means the forward and reverse rates are equal, which is why adding a catalyst speeds both up and changes nothing about where the equilibrium lies.' },
          { heading: 'Remember it', body: 'Equal rates, constant ratio. Three checks: (1) Why does changing temperature change the equilibrium constant? (2) Why does adding a catalyst not change it? (3) Explain to a friend why Le Chatelier\'s principle is a rule of thumb, not a law.' }
        ], connections: ['Kinetics explains how fast equilibrium is reached.', 'Gibbs energy tells you where the equilibrium lies.', 'Acids and bases are a special case of the same constant.'], uncertainty: 'Le Chatelier\'s principle is taught as though it were a law and it is not one: for some systems, including certain coupled reactions, a naive application gives the wrong direction. The equilibrium constant is the reliable statement, and how much to lean on the rule of thumb is a teaching decision that specialists disagree about, which is why some courses teach the constant first and others teach the rule.', career: 'Industrial process chemistry, pharmaceutical manufacturing, water treatment and pH control, and the design of any reactor that has to run near equilibrium.', 
        sources: [
          { label: 'OpenStax Chemistry 2e, 13.1 Chemical Equilibria', url: 'https://openstax.org/books/chemistry-2e/pages/13-1-chemical-equilibria' },
          { label: 'Wikipedia, "Chemical equilibrium" (the rate balance and the constant)', url: 'https://en.wikipedia.org/wiki/Chemical_equilibrium' },
          { label: 'Wikipedia, "Haber process" (the 1913 plant and its operating conditions)', url: 'https://en.wikipedia.org/wiki/Haber_process' }
        ]
      },
      { id: 'chemical-kinetics', title: 'Chemical Kinetics', kicker: 'How fast, and why heating a reaction works so well', minutes: 14,
        story: 'A match and a log are both wood and oxygen. One burns in a second and the other over an hour, and the difference is not the chemistry but the temperature and the surface. Kinetics is the study of that difference, and it is where most of the practical difficulty in chemistry lives.',
        sections: [
          { heading: 'Rate laws are measured', body: 'The rate of a reaction is usually proportional to the concentrations of the reactants raised to some powers, and those powers have to be measured. They are not the coefficients in the balanced equation, which is the mistake everyone makes once. Doubling the concentration of one reactant and watching what happens to the rate gives its order directly, and the orders add up to the overall order, which can be fractional because a reaction is usually a sequence of steps.' },
          { heading: 'Arrhenius, 1889', body: 'Svante Arrhenius explained why rates climb so steeply with temperature. Molecules have to collide with enough energy to break the bonds that are in the way, and raising the temperature shifts the distribution of collision energies upward, which is why a small temperature rise can double the rate. As a rough rule a reaction roughly doubles or triples in rate for every 10 degrees Celsius near room temperature, which is why a fridge slows food spoiling and why a fever of 40 degrees is dangerous rather than merely uncomfortable.' },
          { heading: 'Catalysts change the route, not the destination', body: 'A catalyst provides a different path with a lower activation energy, so a larger fraction of collisions succeeds, which is why a reaction that would take a thousand years can finish in an afternoon. It does not change where the equilibrium sits, because the reverse reaction uses the same route in the other direction and gets the same speed-up. That is why a catalyst cannot make an impossible reaction happen, and why the same catalyst can be poisoned by something that sticks to its surface, which is a serious problem in any industrial reactor.' },
          { heading: 'Enzymes, and the fastest chemistry we know', body: 'Enzymes are catalysts made of protein, and Michaelis and Menten described their kinetics in 1913 with an equation that is still in use. Carbonic anhydrase converts carbon dioxide and water into bicarbonate at up to a million reactions per second per molecule, which is what lets your blood carry carbon dioxide out of your tissues, and without it the reaction would be far too slow to keep up with breathing. That rate is not a chemical curiosity: without it, the reaction would be far too slow to keep up with breathing.' },
          { heading: 'The one idea', body: 'A reaction\'s speed has to be measured, not read from the equation, and a catalyst changes the route without changing where the reaction ends up.' },
          { heading: 'Worked example', body: 'A reaction that roughly doubles in rate for every 10 degrees Celsius near room temperature: at 20 degrees it might take an hour, at 30 degrees half an hour, at 40 degrees fifteen minutes. The activation energy is the barrier, and temperature is what lifts molecules over it.' },
          { heading: 'Common mistake', body: 'People think the coefficients in the balanced equation give the rate law. They do not: the powers have to be measured, and they can be fractional, because most reactions are sequences of steps.' },
          { heading: 'Remember it', body: 'Rates are measured, not read. Three checks: (1) Why does a fridge slow food spoiling? (2) What does a catalyst actually do? (3) Explain to a friend why a catalyst cannot make an impossible reaction happen.' }
        ], connections: ['Equilibrium says where a reaction stops; kinetics says how long it takes to get there.', 'Catalysts are central to the Haber process and to every living cell.', 'Temperature dependence connects to the thermodynamics of the previous lesson.'], uncertainty: 'Whether some enzymes move hydrogen by quantum tunnelling rather than by climbing over the barrier has been argued since the 1990s. The effect is now accepted for several enzymes, and how large a contribution it makes generally is still being measured rather than assumed.', career: 'Pharmaceutical stability and formulation, food science, catalyst design, and the safety analysis of any exothermic process.', 
        sources: [
          { label: 'OpenStax Chemistry 2e, 12.5 Collision Theory', url: 'https://openstax.org/books/chemistry-2e/pages/12-5-collision-theory' },
          { label: 'OpenStax Chemistry 2e, 12.1 Chemical Reaction Rates', url: 'https://openstax.org/books/chemistry-2e/pages/12-1-chemical-reaction-rates' },
          { label: 'Wikipedia, "Arrhenius equation" (Arrhenius, 1889)', url: 'https://en.wikipedia.org/wiki/Arrhenius_equation' }
        ]
      },
      { id: 'electrochemistry', title: 'Electrochemistry', kicker: 'Chemistry that pushes electrons down a wire', minutes: 14,
        story: 'Put a strip of zinc and a strip of copper into a beaker of acid, connect them with a wire, and a current flows. Separate the two halves with a salt bridge and the same reaction gives you a steady voltage. That arrangement is the ancestor of every battery in the room.',
        sections: [
          { heading: 'Volta, and the first steady current', body: 'Alessandro Volta stacked zinc and copper discs separated by cloth soaked in brine in 1800 and produced the first continuous electric current, which within months was being used to split water. John Frederic Daniell built a better cell in 1836 that gave about 1.1 volts and did not produce hydrogen gas at the copper electrode, which made the telegraph possible. The unit of potential is named after Volta, which is why a volt is what it is, and why the word \'voltage\' still carries his name two centuries later.' },
          { heading: 'Redox is electron bookkeeping', body: 'A reaction in which one species loses electrons and another gains them is a redox reaction, and oxidation numbers are the accounting system that tracks it. Zinc metal loses two electrons per atom to become zinc ions, and copper ions gain two to become copper metal, and the electron that leaves the zinc travels through the wire to the copper. Written as two half reactions, each can be measured separately against a standard hydrogen electrode, which is defined as zero volts by convention rather than discovered.' },
          { heading: 'The Nernst equation', body: 'Walther Nernst showed in 1889 how the voltage of a cell changes as the concentrations change, which is why a battery goes flat as its reactants are consumed. At room temperature the correction works out at about 0.059 volts per factor of ten in the reaction quotient, which is how a pH meter turns a voltage into a number. The Faraday constant, 96,485 coulombs per mole, is the conversion between electrons and moles, and it is what makes the arithmetic possible.' },
          { heading: 'From lead-acid to lithium-ion', body: 'Gaston Plante built the first practical lead-acid battery in 1859 and the chemistry is still in every petrol car, because it is cheap and can deliver huge currents. Lithium-ion cells, commercialised by Sony in 1991, reach about 3.7 volts per cell and store far more energy per kilogram, which is why they are in phones and cars. The trade-off is that the electrolyte and the electrodes degrade with each cycle, and that degradation is the main reason a phone battery is a consumable, and why battery research is mostly about slowing that down.' },
          { heading: 'The one idea', body: 'A battery is a chemical reaction that pushes electrons down a wire, and the same chemistry runs in reverse when you charge it.' },
          { heading: 'Worked example', body: 'A Daniell cell gives about 1.1 volts. Zinc loses two electrons per atom, copper ions gain two, and the electron travels through the wire. The voltage is set by the Gibbs energy of the reaction, and it falls as the reactants are consumed.' },
          { heading: 'Common mistake', body: 'People think a battery stores electricity. It does not: it stores chemicals, and the electricity is made on demand by the reaction. That is why a dead battery cannot be revived by shaking it.' },
          { heading: 'Remember it', body: 'Chemistry pushes electrons down a wire. Three checks: (1) Why is the standard hydrogen electrode defined as zero volts? (2) What does the Nernst equation do? (3) Explain to a friend why a lithium-ion battery degrades.' }
        ], connections: ['Thermodynamics decides the cell voltage through the Gibbs energy.', 'Kinetics decides how much current you can draw.', 'Corrosion is the same chemistry happening where you did not want it.'], uncertainty: 'Why a lithium-ion cell degrades at the rate it does is still being unpicked, because several mechanisms run at once and separate cleanly only in carefully prepared samples. Which successor chemistry wins is genuinely open: sodium-ion, solid-state and lithium-sulfur all have working cells and unsolved engineering.', career: 'Battery and fuel-cell engineering, corrosion protection, electroplating and refining, and the design of sensors from a pH probe to a glucose monitor.', 
        sources: [
          { label: 'OpenStax Chemistry 2e, 17.2 Galvanic Cells', url: 'https://openstax.org/books/chemistry-2e/pages/17-2-galvanic-cells' },
          { label: 'Wikipedia, "Nernst equation" (Nernst, 1889)', url: 'https://en.wikipedia.org/wiki/Nernst_equation' },
          { label: 'Wikipedia, "Lithium-ion battery" (Sony, 1991)', url: 'https://en.wikipedia.org/wiki/Lithium-ion_battery' }
        ]
      },
      { id: 'solutions', title: 'Solutions', kicker: 'Why salt melts ice, and why your blood does not freeze', minutes: 13,
        story: 'Stir sugar into water and it disappears. Stir sand and it does not. The difference is not size or softness but a competition between the forces holding the solid together and the forces the solvent can offer each particle, and most of what follows is about counting particles rather than identifying them.',
        sections: [
          { heading: 'Dissolving is a tug of war', body: 'A solute dissolves when the solvent can stabilise its particles better than the solute stabilises itself. Water is unusually good at this because it is polar, so it can surround an ion with the opposite end of the molecule facing it. That is why salt dissolves and oil does not, and why "like dissolves like" is a rule that works more often than it deserves to. The process also has an entropy term: dispersing particles increases the count of arrangements, which helps even when the energy cost is unfavourable, which is why some things dissolve despite being endothermic.' },
          { heading: 'Concentration has more than one meaning', body: 'Molarity is moles of solute per litre of solution, which changes slightly with temperature because the volume does. Molality is moles per kilogram of solvent, which does not. For dilute aqueous solutions at room temperature the two are nearly equal and are used interchangeably in casual work, which is fine until it is not: a 1 molar sodium chloride solution is about 0.98 molal, and the difference matters in precise physical chemistry.' },
          { heading: 'Colligative properties count particles', body: 'Dissolving something in water raises its boiling point and lowers its freezing point, and the size of the effect depends on how many particles are present rather than on what they are. Water\'s freezing point drops by 1.86 degrees Celsius per mole of particles per kilogram, and its boiling point rises by 0.512. That is why salt on a road works, and why a 1 molal solution of sodium chloride lowers the freezing point by about 3.7 degrees rather than 1.86, because the salt splits into two ions, which is why counting particles matters more than weighing them.' },
          { heading: 'Osmosis, and why cells need it controlled', body: 'A membrane that lets water through but not solute produces an osmotic pressure, described by van \'t Hoff in 1887 with an equation that looks like the ideal gas law. Blood plasma has an osmotic pressure of about 7.7 atmospheres, which is why a red blood cell in pure water swells until it bursts and one in strong brine shrivels. Seawater is about 35 grams of dissolved salts per kilogram and needs roughly 25 atmospheres of pressure to desalinate by reverse osmosis, which is why desalination is expensive.' },
          { heading: 'The one idea', body: 'Dissolving is a competition between the forces holding the solid together and the forces the solvent can offer, and most of what follows is about counting particles.' },
          { heading: 'Worked example', body: 'A 1 molal solution of sodium chloride lowers the freezing point by about 3.7 degrees rather than 1.86, because the salt splits into two ions. Counting particles matters more than weighing them.' },
          { heading: 'Common mistake', body: 'People think "like dissolves like" is a law. It is a rule of thumb that works more often than it deserves to, because the entropy of dispersing particles helps even when the energy cost is unfavourable.' },
          { heading: 'Remember it', body: 'Dissolving is a tug of war, and colligative properties count particles. Three checks: (1) Why does salt melt ice on a road? (2) Why is molality better than molarity for precise work? (3) Explain to a friend why a red blood cell bursts in pure water.' }
        ], connections: ['Equilibrium constants are written in concentrations, so this lesson supplies the units.', 'Electrochemistry needs ions in solution to work at all.', 'Colligative properties are measured to find molecular masses.'], uncertainty: 'The structure of liquid water is still not settled in detail. It is not a simple mixture of molecules and it is not a continuous random network either, and a long-running proposal that it contains two distinct liquid structures remains contested on the evidence.', career: 'Water treatment and desalination, formulation of medicines and foods, cryoprotectant design, and analytical chemistry of every kind.', 
        sources: [
          { label: 'OpenStax Chemistry 2e, 11.4 Colligative Properties', url: 'https://openstax.org/books/chemistry-2e/pages/11-4-colligative-properties' },
          { label: 'Wikipedia, "Colligative properties" (the freezing and boiling point coefficients)', url: 'https://en.wikipedia.org/wiki/Colligative_properties' },
          { label: 'Wikipedia, "Osmosis" (van \'t Hoff, 1887)', url: 'https://en.wikipedia.org/wiki/Osmosis' }
        ]
      }
    ] },
    { id: "organic-chemistry", title: "Organic Chemistry", intro: "Carbon builds the molecules of life and of most of industry.", topics: [
      { id: "hydrocarbons", title: "Hydrocarbons", kicker: "Carbon chains that burn, bend and isomerise", minutes: 13,
        story: "Hydrocarbons are compounds of carbon and hydrogen only, and they are the simplest organic molecules. They are also the fuel of civilisation and the skeleton on which every more complicated molecule is built.",
        sections: [
          { heading: "Alkanes, alkenes, alkynes", body: "Alkanes are saturated: every carbon is joined to four neighbours by single bonds, giving formulas CnH2n+2. Alkenes have at least one carbon-carbon double bond (CnH2n), and alkynes a triple bond (CnH2n-2). The double bond is both shorter and more reactive, which is why an alkene can be hydrogenated to an alkane while an alkane will not add anything under mild conditions." },
          { heading: "Aromatic rings", body: "Benzene, C6H6, is a six-membered ring with delocalised electrons. It is far less reactive than a simple alkene because the delocalisation lowers its energy. Kekule proposed the ring structure in 1865, and the delocalised picture came later. Aromaticity is a stability rule, not a shape." },
          { heading: "Isomerism", body: "The same molecular formula can describe different structures. Butane and isobutane are structural isomers; cis- and trans-2-butene are geometric isomers around a double bond. The number of possible isomers grows fast: decane has 75, and larger molecules have millions, which is why a single formula tells you little about the substance." },
          { heading: "Fuels and cracking", body: "Crude oil is a mixture of hydrocarbons. Fractional distillation separates them by boiling point, and catalytic cracking breaks heavy fractions into the lighter petrol and diesel fractions that engines need. The octane rating of petrol measures how readily the fuel ignites under compression." }
        ], connections: ["Functional groups are hydrocarbons with an atom swapped in.", "Thermochemistry measures the heat released on burning them.", "Polymers are long hydrocarbon chains."], uncertainty: "How much of the complexity of petroleum chemistry can be predicted from first principles, and how much must be measured, is still a live question in computational chemistry.", career: "Petrochemicals, fuel formulation, and organic synthesis.",
        sources: [
          { label: "OpenStax Chemistry 2e, 20.1 Hydrocarbons", url: "https://openstax.org/books/chemistry-2e/pages/20-1-hydrocarbons" },
          { label: "Wikipedia, \"Hydrocarbon\"", url: "https://en.wikipedia.org/wiki/Hydrocarbon" }
        ]
      },
      { id: "functional-groups", title: "Functional Groups", kicker: "The atom that decides what a molecule does", minutes: 13,
        story: "A functional group is a small cluster of atoms attached to a carbon skeleton that gives a molecule its characteristic reactions. Change the group and you change the chemistry while keeping the skeleton the same.",
        sections: [
          { heading: "The common groups", body: "An alcohol carries -OH, an aldehyde -CHO, a ketone C=O, a carboxylic acid -COOH, an ester -COOR, an amine -NH2. Each has a recognisable reaction pattern: carboxylic acids donate a proton, alcohols can be oxidised, amines are basic. The skeleton is a scaffold; the group is the chemistry." },
          { heading: "Naming", body: "The IUPAC system names a molecule from its longest carbon chain and the functional group with the highest priority. A carboxylic acid outranks an alcohol, which outranks an alkene. The suffix changes with the group: -ol for an alcohol, -al for an aldehyde, -oic acid for a carboxylic acid." },
          { heading: "Why the group matters", body: "Ethane is inert; ethanol is a solvent and a drug. The difference is one oxygen and one hydrogen. A hydroxyl group makes the molecule polar, able to hydrogen-bond, and able to be metabolised. This is the central idea of organic chemistry: structure determines function." },
          { heading: "Reactivity patterns", body: "Functional groups react in characteristic ways: nucleophilic substitution at a carbon-halogen bond, electrophilic addition to a double bond, condensation between an acid and an alcohol to make an ester. Recognising the group tells you which reactions are possible before you look up the mechanism." }
        ], connections: ["Hydrocarbons are the skeleton these groups attach to.", "Reactions are how groups are made and changed.", "Biomolecules are defined by their functional groups."], uncertainty: "The boundary between organic and inorganic chemistry is conventional, not natural: organometallic compounds and carbonates sit awkwardly on either side.", career: "Organic synthesis, medicinal chemistry, and materials design.",
        sources: [
          { label: "OpenStax Chemistry 2e, 20.2 Alcohols and Ethers", url: "https://openstax.org/books/chemistry-2e/pages/20-2-alcohols-and-ethers" },
          { label: "Wikipedia, \"Functional group\"", url: "https://en.wikipedia.org/wiki/Functional_group" }
        ]
      },
      { id: "reactions", title: "Reactions", kicker: "How organic molecules are made and unmade", minutes: 14,
        story: "Organic reactions are classified by what happens to the bonds: substitution swaps one group for another, addition puts atoms across a double bond, elimination removes atoms to make one, and rearrangement moves atoms within the molecule.",
        sections: [
          { heading: "Substitution", body: "In nucleophilic substitution a nucleophile, an electron-rich species, replaces a leaving group. The SN1 mechanism goes through a carbocation intermediate; SN2 is a single concerted step with inversion of configuration. Which one operates depends on the substrate, the solvent and the nucleophile." },
          { heading: "Addition and elimination", body: "Addition puts two atoms across a carbon-carbon double bond, as in hydrogenation or halogenation. Elimination does the reverse, removing HX to form an alkene, and is favoured by heat and a strong base. The two are the forward and reverse of the same change." },
          { heading: "Oxidation and reduction", body: "In organic chemistry, oxidation usually means gaining oxygen or losing hydrogen; reduction means the reverse. Primary alcohols oxidise to aldehydes and then carboxylic acids; secondary alcohols oxidise to ketones; tertiary alcohols resist oxidation because there is no hydrogen on the carbon bearing the OH." },
          { heading: "Mechanisms", body: "A mechanism is a step-by-step account of how bonds break and form, using curved arrows for electron movement. It is a model, not a photograph, and the evidence comes from kinetics, isotope labelling and stereochemistry. A good mechanism predicts products you have not yet made." }
        ], connections: ["Functional groups determine which reactions are possible.", "Thermodynamics says whether a reaction is allowed.", "Kinetics says how fast."], uncertainty: "Whether a reaction proceeds by one mechanism or another can be genuinely ambiguous, and the accepted mechanism for a familiar reaction has changed more than once.", career: "Synthetic chemistry, process development, and pharmaceutical research.",
        sources: [
          { label: "OpenStax Chemistry 2e, 20.3 Aldehydes, Ketones, Carboxylic Acids, and Esters", url: "https://openstax.org/books/chemistry-2e/pages/20-3-aldehydes-ketones-carboxylic-acids-and-esters" },
          { label: "Wikipedia, \"Organic reaction\"", url: "https://en.wikipedia.org/wiki/Organic_reaction" }
        ]
      },
      { id: "polymers", title: "Polymers", kicker: "Long chains, and the materials they make", minutes: 13,
        story: "A polymer is a molecule made of repeating units, monomers, linked into a long chain. Natural polymers include DNA, proteins and cellulose; synthetic ones include polyethylene and nylon. The properties come from the chain length, the side groups and the way the chains pack together.",
        sections: [
          { heading: "Addition and condensation", body: "Addition polymers form when monomers with double bonds add to a growing chain, as in polyethylene from ethene. Condensation polymers form when monomers with two functional groups join with the loss of a small molecule such as water, as in nylon or polyester. The two routes give different backbones and different properties." },
          { heading: "Structure and properties", body: "Thermoplastics soften on heating and can be remoulded; thermosets cross-link permanently and do not. Crystalline regions give strength and opacity; amorphous regions give flexibility. The glass transition temperature is where a polymer goes from glassy to rubbery, and it is set by the side groups and the chain stiffness." },
          { heading: "Natural polymers", body: "Cellulose is a polymer of glucose with beta linkages that humans cannot digest; starch has alpha linkages and we can. Proteins are polymers of amino acids folded into specific shapes. DNA is a polymer of nucleotides whose sequence carries information." },
          { heading: "Waste and recycling", body: "Most commodity plastics are not biodegradable, and their accumulation is a genuine problem. Mechanical recycling reprocesses clean material; chemical recycling breaks polymers back to monomers. The economics usually favour virgin material, which is the real barrier, not the chemistry." }
        ], connections: ["Functional groups determine how monomers join.", "Materials chemistry studies the resulting properties.", "Biochemistry studies the natural polymers."], uncertainty: "Whether biodegradable plastics can match the performance and cost of conventional ones at scale is still being worked out, and the answer varies by application.", career: "Polymer science, materials engineering, and sustainable materials.",
        sources: [
          { label: "OpenStax Biology 2e, 3.1 Synthesis of Biological Macromolecules", url: "https://openstax.org/books/biology-2e/pages/3-1-synthesis-of-biological-macromolecules" },
          { label: "Wikipedia, \"Polymer\"", url: "https://en.wikipedia.org/wiki/Polymer" }
        ]
      },
      { id: "biomolecules", title: "Biomolecules", kicker: "The sequence decides the shape, and the shape decides the job", minutes: 16,
        story: "In 1961 Christian Anfinsen took an enzyme, ribonuclease, and destroyed its shape with urea and a reagent that broke its sulphur bridges. The protein unfolded into a floppy chain with no activity. When he removed the chemicals, it folded back into the same shape and worked again. Nothing outside the chain had told it where to go. The order of the amino acids is the whole instruction, and that result is why a single-letter change in a gene can be enough to cause a disease.",
        sections: [
          {
            heading: "Four classes, one kind of chemistry",
            body: "Proteins are polymers of 20 amino acids, nucleic acids are polymers of four nucleotides, and carbohydrates are polymers of a handful of sugars. All three are built by condensation, which releases water, and all three are broken by hydrolysis, which takes it back. Lipids are the exception: they are not polymers at all, but small molecules defined by their refusal to dissolve in water. That difference in construction is why a protein has a defined length and a fat does not.",
          },
          {
            heading: "Proteins: the fold is the message",
            body: "An amino acid has an amine end, an acid end and a side chain, and the side chain is what makes 20 of them chemically different. When they join, the backbone is identical in every protein; only the side chains differ, and those differences are what fold the chain. Water-loving side chains stay out, oily ones hide inside, and sulphur-containing ones can bond to each other. The fold creates a surface with a shape, and that shape is what binds a substrate, a drug or another protein. Heat or the wrong pH unfolds the chain without breaking a single bond, which is why a boiled egg cannot be unboiled but a denatured enzyme can sometimes refold.",
          },
          {
            heading: "Nucleic acids: a copy and a worker",
            body: "A nucleotide is a sugar, a phosphate and a base. DNA uses deoxyribose and the bases A, T, G and C, and the two strands pair A with T and G with C, which is what makes copying possible: each strand is the template for the other. RNA uses ribose and uracil in place of thymine, and it is single-stranded and short-lived, which suits a working copy. The chemistry has one more twist that matters for the origin of life: RNA can fold into shapes that catalyse reactions, so a single molecule can both store information and do work, which is why the RNA world is the leading hypothesis for how chemistry became biology.",
          },
          {
            heading: "The one idea",
            body: "Biomolecules are polymers whose sequence is the information and whose folded shape is the function.",
          },
          {
            heading: "Worked example",
            body: "Estimate how much DNA one body contains. A human genome is about 3.2 billion base pairs, and in the double helix each pair adds about 0.34 nanometres of length, so one copy is about 1.1 metres of DNA. A diploid cell carries two copies, about 2.2 metres, and an adult has on the order of tens of trillions of cells. Multiply 2.2 metres by 37 trillion and you get roughly 8 times 10 to the 13 metres, which is 80 billion kilometres. That is several times the distance from the Sun to Pluto, packed into a body that is under two metres tall, which is why the packing problem, not the writing, is the impressive part.",
          },
          {
            heading: "Common mistake",
            body: "People call DNA the blueprint. A blueprint specifies a building completely; a genome specifies a sequence of amino acids and almost nothing about what happens next, because folding, modification and localisation depend on the cell and its conditions. The second mistake is to assume a mutation always changes a protein: most of the genome does not code for protein, and a change in a coding region can be silent because the genetic code is redundant, which is why the same disease can come from very different molecular changes.",
          },
          {
            heading: "Remember it",
            body: "Sequence, shape, function. Three checks: (1) Why did Anfinsen's experiment matter? (2) What makes RNA a candidate for the first self-replicating molecule? (3) Which of the four classes is not a polymer?",
          },
          {
            heading: "Go deeper",
            body: "Read Anfinsen's work and then read about chaperones, the proteins that help other proteins fold, which shows how much the pure sequence-is-destiny picture needed qualifying. Then read about prions, where a misfolded protein converts the normal version and the disease spreads without any nucleic acid, which is the strangest counterexample in the field. For the modern end, read about AlphaFold and then read a paper that tests its predictions against an experimentally determined structure.",
          },
          {
            heading: "Difficult words",
            body: "Condensation is a joining reaction that releases water; hydrolysis is the reverse. Denaturation is the loss of folded shape without breaking the chain. {{Internal-energy}} is what a calorie count estimates, and {{entropy}} is part of why a folded protein is stable: the oily side chains hide and the water around them gains freedom.",
          },
        ], connections: ["Carbohydrates, lipids and proteins each have their own lesson.", "Metabolism is the chemistry that builds and breaks these molecules.", "Genes are the parts of DNA that code for proteins."], uncertainty: "How the first biomolecules formed on the early Earth is still open, and several routes compete. How a protein finds its fold in a cell full of other proteins is partly understood, and the misfolding diseases show how badly it can go wrong.", career: "Biochemistry, drug discovery and biotechnology rest on knowing which shape does which job.",
        sources: [
          { label: "OpenStax Biology 2e, 3.1 Synthesis of Biological Macromolecules", url: "https://openstax.org/books/biology-2e/pages/3-1-synthesis-of-biological-macromolecules" },
          { label: "Wikipedia, \"Biomolecule\"", url: "https://en.wikipedia.org/wiki/Biomolecule" }
        ]
      }
    ] },
    { id: "inorganic-chemistry", title: "Inorganic Chemistry", intro: "The elements that are not carbon, and the structures they make.", topics: [
      { id: "periodic-table", title: "Periodic Table", kicker: "The map of the elements, and why it is shaped as it is", minutes: 13,
        story: "The periodic table arranges the elements by atomic number and groups those with similar properties. Mendeleev's 1869 version predicted missing elements, and the modern version is ordered by proton count rather than atomic weight, which fixed the few places where weight and properties disagreed.",
        sections: [
          { heading: "Structure", body: "Rows are periods, columns are groups. Elements in the same group have the same number of valence electrons and similar chemistry: the alkali metals in group 1 each have one, the halogens in group 17 each have seven. The transition metals in the middle block fill inner d orbitals." },
          { heading: "Trends", body: "Atomic radius increases down a group and decreases across a period. Ionisation energy and electronegativity do the opposite. These trends follow from the balance between nuclear charge and electron shielding, and they predict reactivity: fluorine is the most electronegative element and the most reactive non-metal." },
          { heading: "Blocks", body: "The s-block (groups 1 and 2), p-block (groups 13 to 18), d-block (transition metals) and f-block (lanthanides and actinides) reflect which orbital is being filled. The shape of the table is a consequence of the quantum numbers, not a design choice." },
          { heading: "Gaps and anomalies", body: "Hydrogen sits above both lithium and fluorine because it resembles each in some ways. The lanthanides and actinides are pulled out to keep the table narrow. Superheavy elements beyond 118 have been synthesised but decay in milliseconds, and their chemistry is extrapolated." }
        ], connections: ["Atomic structure explains the table.", "Metals and non-metals are the two halves of it.", "Coordination chemistry uses the transition metals."], uncertainty: "Whether the table has a single best form is disputed; different layouts emphasise different patterns, and the IUPAC 1-to-18 numbering is a compromise rather than a discovery.", career: "Inorganic chemistry, materials science, and education.",
        sources: [
          { label: "OpenStax Chemistry 2e, 2.5 The Periodic Table", url: "https://openstax.org/books/chemistry-2e/pages/2-5-the-periodic-table" },
          { label: "Wikipedia, \"Periodic table\"", url: "https://en.wikipedia.org/wiki/Periodic_table" }
        ]
      },
      { id: "metals", title: "Metals", kicker: "Elements that give away electrons and conduct", minutes: 13,
        story: "Metals are elements that lose electrons easily, conduct heat and electricity, are malleable and ductile, and tend to form positive ions. They make up most of the periodic table and most of the mass of the Earth's crust and core.",
        sections: [
          { heading: "Properties", body: "Metallic bonding is a sea of delocalised electrons shared among a lattice of positive ions, which explains conductivity and malleability. The strength of the bond varies: mercury is liquid at room temperature, tungsten melts at 3422 degrees Celsius. Alloys such as steel and brass mix metals to tune hardness and corrosion resistance." },
          { heading: "Extraction", body: "Metals are usually found as oxides or sulfides. Iron is reduced from haematite with carbon monoxide in a blast furnace. Aluminium is extracted by electrolysis of alumina, which takes so much electricity that smelters are built where power is cheap." },
          { heading: "Transition metals", body: "The d-block metals have variable oxidation states and form coloured compounds and complex ions. Iron cycles between Fe2+ and Fe3+ in biology; copper and zinc are enzyme cofactors. Their catalytic ability comes from the ease of changing oxidation state." },
          { heading: "Corrosion", body: "Iron rusts when it oxidises in the presence of water and oxygen, a reaction that costs billions a year. Galvanising coats iron with zinc, which corrodes preferentially. Stainless steel adds chromium, which forms a protective oxide layer." }
        ], connections: ["Non-metals are the other half of the table.", "Coordination chemistry uses metal ions as centres.", "Electrochemistry is how metals are extracted and corroded."], uncertainty: "The line between metal and non-metal is not sharp: some elements near the staircase, such as silicon and arsenic, are semiconductors with intermediate properties.", career: "Metallurgy, materials engineering, and corrosion science.",
        sources: [
          { label: "OpenStax Chemistry 2e, 6.4 Electronic Structure of Atoms (Electron Configurations)", url: "https://openstax.org/books/chemistry-2e/pages/6-4-electronic-structure-of-atoms-electron-configurations" },
          { label: "Wikipedia, \"Metal\"", url: "https://en.wikipedia.org/wiki/Metal" }
        ]
      },
      { id: "non-metals", title: "Non-metals", kicker: "Elements that gain or share electrons", minutes: 13,
        story: "Non-metals are elements that tend to gain or share electrons, are poor conductors, and are often gases or brittle solids. They include the elements of air, water and life, and their chemistry is the chemistry of covalent bonds.",
        sections: [
          { heading: "Halogens", body: "The halogens in group 17 are highly reactive non-metals that form -1 ions and covalent compounds with almost everything. Fluorine is the most reactive and is used to make Teflon and to fluoridate water; chlorine disinfects water and makes PVC; iodine is essential for thyroid hormones." },
          { heading: "Noble gases", body: "The noble gases in group 18 have full valence shells and were long considered inert. Neon, argon and xenon do form compounds, mostly with fluorine, and xenon fluorides are used in synthesis. Argon fills light bulbs and shields welding; helium cools MRI magnets." },
          { heading: "Other non-metals", body: "Carbon, nitrogen, oxygen, phosphorus and sulfur are the backbone of biochemistry. Oxygen is the most abundant element in the Earth's crust and drives combustion and respiration. Nitrogen makes up 78 percent of the atmosphere and is fixed by bacteria and by the Haber process." },
          { heading: "Hydrogen", body: "Hydrogen is a non-metal that sits alone at the top of the table. It is the lightest element, the most abundant in the universe, and a fuel whose combustion yields only water. It is usually stored and transported as a gas, which is the main practical difficulty." }
        ], connections: ["Metals are the complement.", "Periodic trends explain the reactivity.", "Environmental chemistry tracks non-metal cycles."], uncertainty: "How best to classify the metalloids, and whether hydrogen should be placed above lithium or fluorine, is unsettled convention.", career: "Industrial gases, semiconductors, and environmental chemistry.",
        sources: [
          { label: "OpenStax Chemistry 2e, 18.1 Periodicity", url: "https://openstax.org/books/chemistry-2e/pages/18-1-periodicity" },
          { label: "Wikipedia, \"Nonmetal\"", url: "https://en.wikipedia.org/wiki/Nonmetal" }
        ]
      },
      { id: "coordination-chemistry", title: "Coordination Chemistry", kicker: "Metal ions surrounded by ligands", minutes: 13,
        story: "A coordination compound is a metal ion surrounded by molecules or ions called ligands, bound by coordinate bonds in which the ligand donates both electrons. These complexes are everywhere: in haemoglobin, in vitamin B12, in dyes and in catalysts.",
        sections: [
          { heading: "Ligands and geometry", body: "Ligands can be monodentate, binding through one atom, or multidentate, binding through several, which is the chelate effect. Complexes are commonly octahedral, tetrahedral or square planar, and the geometry follows from the metal and the ligands." },
          { heading: "Naming and isomerism", body: "Werner's coordination theory, proposed in 1893, explained why compounds such as CoCl3.6NH3 existed as distinct forms. Complexes show geometric and optical isomerism: cisplatin, the anticancer drug, is the cis isomer; the trans isomer is inactive." },
          { heading: "Colour and magnetism", body: "The d orbitals of a transition metal split in energy when ligands approach. Electrons moving between the split levels absorb visible light, which is why complexes are coloured. The same splitting determines whether the complex is paramagnetic or diamagnetic." },
          { heading: "Applications", body: "Coordination chemistry is the basis of metal extraction, catalysis, dyes and medicine. Haemoglobin is an iron complex; chlorophyll is a magnesium complex; vitamin B12 is a cobalt complex. EDTA is a chelating agent used to treat heavy metal poisoning." }
        ], connections: ["Metals provide the centre.", "Bonding explains the coordinate bond.", "Medicinal chemistry uses complexes such as cisplatin."], uncertainty: "Predicting the exact colour and magnetism of a complex from theory alone is still approximate; ligand field theory is a model, not a calculation.", career: "Inorganic synthesis, catalysis, and bioinorganic chemistry.",
        sources: [
          { label: "OpenStax Chemistry 2e, 19.2 Coordination Chemistry of Transition Metals", url: "https://openstax.org/books/chemistry-2e/pages/19-2-coordination-chemistry-of-transition-metals" },
          { label: "Wikipedia, \"Coordination complex\"", url: "https://en.wikipedia.org/wiki/Coordination_complex" }
        ]
      },
      { id: "minerals", title: "Minerals", kicker: "Crystalline compounds from the Earth", minutes: 12,
        story: "A mineral is a naturally occurring, inorganic solid with a definite chemical composition and a crystalline structure. Rocks are aggregates of minerals. About 5,000 mineral species are known, and a handful of them make up most of the crust.",
        sections: [
          { heading: "Structure", body: "Minerals are crystals: their atoms are arranged in a repeating lattice. Silicates, built from SiO4 tetrahedra, are by far the most common group and make up about 90 percent of the crust. Quartz, feldspar and mica are silicates." },
          { heading: "Properties", body: "Hardness is measured on the Mohs scale from talc (1) to diamond (10). Cleavage, fracture, lustre and specific gravity are used to identify minerals in the field. Colour is unreliable because the same mineral can vary." },
          { heading: "Formation", body: "Minerals crystallise from magma, precipitate from solution, or form by alteration of existing minerals. The conditions of formation are recorded in the crystal, which is why minerals are used to reconstruct the history of a rock." },
          { heading: "Resources", body: "Ores are minerals from which metals can be extracted economically. The concentration of the metal in the ore, the energy cost of extraction and the market price together determine whether mining is viable, and these change with technology." }
        ], connections: ["Non-metals and metals make up minerals.", "Materials chemistry studies their uses.", "Environmental chemistry tracks mining impacts."], uncertainty: "The exact number of mineral species depends on how variants are counted, and new minerals are still being described.", career: "Geology, mining engineering, and materials science.",
        sources: [
          { label: "Wikipedia, \"Mineral\"", url: "https://en.wikipedia.org/wiki/Mineral" },
          { label: 'Geology.com, "Minerals" database', url: 'https://geology.com/minerals/' }
        ]
      }
    ] },
    { id: "analytical-chemistry", title: "Analytical Chemistry", intro: "What is in a sample, and how much.", topics: [
      { id: "chemical-analysis", title: "Chemical Analysis", kicker: "Two questions, and the sample decides both", minutes: 16,
        story: "In 2012 a rover on Mars tipped a scoop of soil into a small oven and read the gases that came off. The instrument, a gas chromatograph and mass spectrometer the size of a microwave, was doing what a laboratory does: heat a sample, separate what comes out, and identify it by mass. It found perchlorates, salts that had gone unnoticed in earlier tests because nobody had baked the soil hot enough. The lesson was not about Mars. It was that a result is only as good as the sample and the method that produced it.",
        sections: [
          {
            heading: "What is in it, and how much",
            body: "Every analysis answers one of two questions or both: identity and amount. A flame test that turns yellow tells you sodium is present and nothing about how much. A titration tells you the amount of acid in a sample but assumes you know it is acid. Modern instruments often do both at once, which hides the distinction without removing it, and the method is always chosen from three facts: how dilute the analyte is, what else is in the sample, and how accurate the answer has to be.",
          },
          {
            heading: "Titration, the method that refuses to die",
            body: "Titration adds a reagent of exactly known concentration until the reaction is complete. The end point is where the indicator changes colour; the equivalence point is where the amounts are in stoichiometric ratio, and the whole craft is choosing conditions where the two coincide. The method survives because it is cheap, transparent and traceable to a weighed standard, and because a balance and a burette can be calibrated in any country. It is also the reference against which instruments are checked, which is why a lab with a mass spectrometer still runs titrations. Karl Fischer titration, which measures water content by a specific reaction, is the only practical way to certify the dryness of a solvent.",
          },
          {
            heading: "The sample is the analysis",
            body: "A perfectly calibrated instrument given a bad sample produces a confident wrong number, and bad samples are ordinary: a grab sample from one corner of a tank, a bottle rinsed with the wrong solvent, an extraction that left a tenth of the analyte behind, a matrix that suppresses the signal. Good practice is unglamorous and specific. Take a sample that is representative by design, run a blank through the whole procedure, spike a duplicate with a known amount and see how much comes back, and report the recovery. That recovery figure is often the most useful number in the report, because it tells a reader how much of the truth the method let through.",
          },
          {
            heading: "The one idea",
            body: "An analytical result is a claim with an uncertainty attached, and the uncertainty comes as much from the sample and the procedure as from the instrument.",
          },
          {
            heading: "Worked example",
            body: "Titrate 25.00 millilitres of hydrochloric acid of unknown concentration against sodium hydroxide of 0.1000 moles per litre, and the burette delivers 24.60 millilitres to the end point. The moles of base are 0.02460 litres times 0.1000, which is 2.460 thousandths of a mole, and since the reaction is one to one the acid concentration is that divided by 0.02500 litres, or 0.09840 moles per litre. Now the honest part: a burette reading is good to about plus or minus 0.05 millilitres, which is 0.2 per cent of 24.60, so the answer is 0.0984 with an uncertainty of about 0.0002. Writing 0.0984037 would be arithmetically correct and scientifically false.",
          },
          {
            heading: "Common mistake",
            body: "People read a non-detection as an absence. Every method has a limit of detection, usually the concentration that gives a signal three times the noise of a blank, and below it the honest answer is that the substance was not found at that level. The second mistake is to trust precision as accuracy: five decimal places from a badly calibrated instrument are five decimal places of the wrong number, and the two failure modes look identical on the printout until someone runs a certified reference material.",
          },
          {
            heading: "Remember it",
            body: "Identity, amount, uncertainty. Three checks: (1) What is the difference between an end point and an equivalence point? (2) Why does a blank matter? (3) Why is a result below the detection limit not a zero?",
          },
          {
            heading: "Go deeper",
            body: "Read about mass spectrometry, where molecules are ionised, sorted by mass-to-charge ratio and counted, and notice that the isotope pattern alone can suggest a formula. Then read about isotope ratio analysis, which can tell you where a sample of honey or heroin was made, because the carbon and nitrogen ratios of a region are written into the material. For the statistical side, read a method validation guide and see how much of it is about proving what the method cannot do.",
          },
          {
            heading: "Difficult words",
            body: "The matrix is everything in the sample other than the analyte, and it is usually what interferes. A blank is a sample carried through the whole procedure with no analyte, so the contamination of the method itself is visible. {{Benchmark}} is the reference material used to prove a method is right, and {{half-life}} matters when a sample decays between collection and analysis.",
          },
        ], connections: ["Chemical equilibrium is what a titration is measuring.", "Spectroscopy and chromatography are the instrument families.", "Environmental and clinical decisions depend on these numbers."], uncertainty: "How to validate a method for a new matrix, and how to state uncertainty honestly, remain practical problems rather than solved ones. Interlaboratory comparisons still find disagreements larger than the reported uncertainties, which is the uncomfortable result in the field.", career: "Analytical chemistry, quality control, forensic science and clinical laboratories run on these procedures.",
        sources: [
          { label: "OpenStax Chemistry 2e, 4.5 Quantitative Chemical Analysis", url: "https://openstax.org/books/chemistry-2e/pages/4-5-quantitative-chemical-analysis" },
          { label: "Wikipedia, \"Analytical chemistry\"", url: "https://en.wikipedia.org/wiki/Analytical_chemistry" }
        ]
      },
      { id: "spectroscopy", title: "Spectroscopy", kicker: "Reading molecules by the light they absorb", minutes: 13,
        story: "Spectroscopy measures how matter interacts with electromagnetic radiation. Each technique probes a different energy transition, and together they give a picture of molecular structure that no single method provides.",
        sections: [
          { heading: "UV-Vis", body: "Ultraviolet and visible spectroscopy measures electronic transitions. Conjugated systems absorb at longer wavelengths, which is why beta-carotene is orange and chlorophyll is green. The Beer-Lambert law relates absorbance to concentration, which makes it useful for quantification." },
          { heading: "Infrared", body: "Infrared spectroscopy measures molecular vibrations. Each functional group absorbs at characteristic wavenumbers: the O-H stretch near 3300 cm-1, the C=O stretch near 1700 cm-1. It is the quickest way to check whether a reaction has occurred." },
          { heading: "NMR", body: "Nuclear magnetic resonance measures the environment of nuclei such as hydrogen and carbon-13. The chemical shift, splitting pattern and integration reveal how many kinds of hydrogen exist and how they are connected. It is the most powerful tool for determining organic structures." },
          { heading: "Mass spectrometry", body: "Mass spectrometry ionises molecules and measures their mass-to-charge ratio. The molecular ion gives the molecular mass; fragmentation gives structural clues. Coupled to chromatography it can identify compounds in complex mixtures at trace levels." }
        ], connections: ["Chemical analysis uses these methods.", "Chromatography separates before spectroscopy identifies.", "Quantum mechanics explains the transitions."], uncertainty: "Interpreting spectra still requires judgement, and automated structure elucidation is good but not yet reliable for novel compounds.", career: "Analytical chemistry, pharmaceutical research, and forensic science.",
        sources: [
          { label: "OpenStax Chemistry 2e, 6.1 Electromagnetic Energy", url: "https://openstax.org/books/chemistry-2e/pages/6-1-electromagnetic-energy" },
          { label: "Wikipedia, \"Spectroscopy\"", url: "https://en.wikipedia.org/wiki/Spectroscopy" }
        ]
      },
      { id: "chromatography", title: "Chromatography", kicker: "Separating mixtures by differential affinity", minutes: 13,
        story: "Chromatography separates the components of a mixture by passing it through a stationary phase with a mobile phase. Components that interact more strongly with the stationary phase travel more slowly, and the separation builds up over many equilibrations.",
        sections: [
          { heading: "Principles", body: "The retention factor Rf in thin-layer chromatography is the distance travelled by the compound divided by the distance travelled by the solvent front. A compound with Rf near 1 is not retained; near 0 it is strongly retained. The choice of stationary and mobile phases controls the separation." },
          { heading: "Gas chromatography", body: "In GC the mobile phase is an inert gas and the stationary phase is a liquid coated on a column. It separates volatile compounds and is coupled to mass spectrometry for identification. Temperature programming improves separation of compounds with different boiling points." },
          { heading: "Liquid chromatography", body: "HPLC uses a liquid mobile phase pumped at high pressure through a packed column. Reverse-phase HPLC, with a non-polar stationary phase, is the workhorse of pharmaceutical analysis. It handles non-volatile and thermally labile compounds that GC cannot." },
          { heading: "Applications", body: "Chromatography is used in drug testing, food safety, environmental monitoring and forensic analysis. It can detect parts per billion of a pesticide in water. The separation is the easy part; sample preparation is usually the bottleneck." }
        ], connections: ["Spectroscopy identifies what chromatography separates.", "Chemical analysis needs both.", "Environmental chemistry uses both routinely."], uncertainty: "Method development is still largely empirical: predicting retention from first principles is possible in simple cases but not for complex mixtures.", career: "Analytical chemistry, pharmaceutical quality control, and forensics.",
        sources: [
          { label: "OpenStax Chemistry 2e, 10.2 Properties of Liquids (capillary action and thin-layer chromatography)", url: "https://openstax.org/books/chemistry-2e/pages/10-2-properties-of-liquids" },
          { label: "Wikipedia, \"Chromatography\"", url: "https://en.wikipedia.org/wiki/Chromatography" }
        ]
      }
    ] },
    { id: "biochemistry", title: "Biochemistry", intro: "The chemistry of living systems.", topics: [
      { id: "proteins", title: "Proteins", kicker: "Polymers of amino acids that do most of the work in a cell", minutes: 13,
        story: "Proteins are polymers of 20 amino acids, and they make up about half the dry mass of a cell. Their functions range from catalysis to structure to signalling, and the function follows from the folded shape, which follows from the sequence.",
        sections: [
          { heading: "Amino acids", body: "Each amino acid has an amino group, a carboxyl group and a side chain attached to a central carbon. The side chains vary in size, charge and polarity, and it is these that give each amino acid its character. At physiological pH they exist as zwitterions." },
          { heading: "Structure levels", body: "Primary structure is the sequence. Secondary structure is local folding into alpha helices and beta sheets, held by hydrogen bonds. Tertiary structure is the overall 3D shape, and quaternary structure is the assembly of subunits. Denaturation disrupts the higher levels but leaves the chain intact." },
          { heading: "Function", body: "Enzymes catalyse reactions; structural proteins such as collagen give strength; transport proteins such as haemoglobin carry molecules; antibodies recognise foreign substances. The same 20 monomers, arranged differently, produce this variety." },
          { heading: "Folding and misfolding", body: "Proteins fold into their native state spontaneously, guided by the hydrophobic effect. Misfolding produces aggregates, as in Alzheimer's and prion diseases. Chaperones assist folding and prevent aggregation." }
        ], connections: ["Biomolecules includes proteins.", "Enzymes are proteins.", "DNA encodes the sequence."], uncertainty: "Predicting the 3D structure of a protein from its sequence is now largely solved by machine learning, but predicting its dynamics and interactions is not.", career: "Biochemistry, drug discovery, and structural biology.",
        sources: [
          { label: "OpenStax Biology 2e, 3.4 Proteins", url: "https://openstax.org/books/biology-2e/pages/3-4-proteins" },
          { label: "Wikipedia, \"Protein\"", url: "https://en.wikipedia.org/wiki/Protein" }
        ]
      },
      { id: "carbohydrates", title: "Carbohydrates", kicker: "One flipped bond decides whether you can eat it", minutes: 16,
        story: "Starch and cellulose are both polymers of glucose, built from the same atoms in the same order. The only difference is which side of the chain one hydrogen and one oxygen sit on at each link. You can digest a potato. You cannot digest a tree, and neither can a cow without a barrel of microbes in front of its stomach. The entire difference between food and fibre is the geometry of a single bond, repeated a few thousand times.",
        sections: [
          {
            heading: "Same atoms, one flipped bond",
            body: "Glucose has the formula C6H12O6, and in solution it closes into a ring where carbon 1 carries a hydroxyl group that can point down or up. Down is alpha, up is beta, and the two forms are called anomers. Because the ring can open and close, they slowly interconvert in water, which is why a glucose solution ends up as a mixture. The consequence is not abstract: when glucose units join, the anomer decides the shape of the link, and the shape of the link decides which enzyme can cut it.",
          },
          {
            heading: "Bonds, and who has the scissors",
            body: "A glycosidic bond forms when two sugars condense and a water molecule leaves. Starch is alpha-1,4 linked with occasional alpha-1,6 branches, and human amylase cuts the alpha links easily. Cellulose is beta-1,4 linked, and the beta link makes each glucose unit flip over, so the chain runs straight and flat, and neighbouring chains hydrogen-bond into tough microfibrils. Humans have no enzyme for the beta link, so cellulose passes through and is what we call fibre. Ruminants and termites do not have the enzyme either; they have microbes that do. Glycogen is the animal storage form and is more branched than starch, which matters because every branch end is a place where an enzyme can start, so a branched store empties faster.",
          },
          {
            heading: "Sugars that carry information",
            body: "Carbohydrates are not only fuel and structure. Attached to proteins and lipids they form glycoproteins and glycolipids, and those sugar chains are read as labels. Your ABO blood group is a sugar chain on the surface of red blood cells: the A and B versions differ by one terminal sugar and its linkage, and group O lacks the added sugar entirely. That is why a transfusion with the wrong group is an immune event and not a chemistry inconvenience, and why the same sugar tags are used by viruses and by immune cells to decide what to attach to.",
          },
          {
            heading: "The one idea",
            body: "Carbohydrate chemistry is linkage chemistry: the monomers are boring and the bond geometry carries all the information.",
          },
          {
            heading: "Worked example",
            body: "Count the water. A chain of 1,000 glucose units is built by 999 condensation reactions, each releasing one water molecule, so the polymer weighs 999 waters less than its monomers: about 18 kilograms per kilomole of chain. Digesting it back reverses every one of those steps and consumes the same 999 waters. That bookkeeping is why a food label's carbohydrate figure and the mass of the starch are not the same number, and why hydrolysis is written as a reaction with water on the left rather than as a simple breaking of bonds.",
          },
          {
            heading: "Common mistake",
            body: "People assume cellulose must be made of a different sugar, because it behaves so differently from starch. It is glucose. The other common error is to treat fibre as inert bulk: the gut bacteria ferment it into short-chain fatty acids that the colon absorbs and uses, so it is food for the microbiome rather than for you, which is a real metabolic contribution and not a figure of speech.",
          },
          {
            heading: "Remember it",
            body: "Alpha you can eat, beta you cannot. Three checks: (1) What exactly differs between starch and cellulose? (2) Why does branching make glycogen a faster store than starch? (3) What determines ABO blood group at the molecular level?",
          },
          {
            heading: "Go deeper",
            body: "Read about the glycosidic bond and then about cellulose microfibrils, and notice how a bond that is only a few tenths of a nanometre different produces a material strong enough for cotton, paper and wood. Then read about glycobiology, the study of the sugar chains on cell surfaces, which is where a great deal of current immunology and drug design now works. On the food side, read a trial of fibre and glycaemic response rather than a diet book; the effect sizes are smaller and more conditional than the confident advice suggests.",
          },
          {
            heading: "Difficult words",
            body: "An anomer is one of two ring forms of a sugar that differ only at carbon 1. A glycosidic bond is the link between two sugars, named by the anomer and the carbons it joins. {{Internal-energy}} is what a nutrition label is estimating when it counts a gram of carbohydrate at four kilocalories, and {{entropy}} is part of why the hydrolysis reaction runs in the direction it does inside a cell.",
          },
        ], connections: ["Lipids and proteins are the other macromolecule classes.", "Metabolism breaks these down for energy.", "Enzymes are what make the alpha and beta distinction matter."], uncertainty: "How dietary fibre and specific sugars affect metabolic disease is still being worked out, and official advice has changed more than once. The role of the gut microbiome in that story is real but hard to quantify, and the popular claims run well ahead of the trials.", career: "Nutrition, food science, glycobiology and biotechnology all read the same bonds.",
        sources: [
          { label: "OpenStax Biology 2e, 3.2 Carbohydrates", url: "https://openstax.org/books/biology-2e/pages/3-2-carbohydrates" },
          { label: "Wikipedia, \"Carbohydrate\"", url: "https://en.wikipedia.org/wiki/Carbohydrate" }
        ]
      },
      { id: "lipids", title: "Lipids", kicker: "The molecules that build their own walls", minutes: 16,
        story: "Put a phospholipid in water and it will find other phospholipids and build a membrane. Nothing directs it. There is no template and no motor, only a molecule with one end that water likes and a tail that water pushes away, and the structure that follows from that is the boundary of every cell you have ever seen. The same awkwardness that makes the tail unwelcome in water is why a kilogram of fat stores more than twice the energy of a kilogram of sugar.",
        sections: [
          {
            heading: "Three tails on a glycerol",
            body: "A triglyceride is glycerol with three fatty acids attached by ester bonds, and that is the fat in a chip or an olive. Saturated fatty acids have no double bonds and pack flat, which is why butter is solid at room temperature. Unsaturated ones have a cis double bond that puts a kink in the chain, so the molecules cannot stack, which is why olive oil pours. The kink is not a detail: partial hydrogenation removes double bonds to make a spreadable solid, and it also flips some of what remains into the trans configuration, which is straight again and behaves in the body unlike anything natural.",
          },
          {
            heading: "Why the membrane builds itself",
            body: "A phospholipid has a phosphate head that hydrogen-bonds happily with water and two tails that cannot. In water the tails cluster away from it, and the shape that hides the most tails for the least distortion is a sheet two molecules thick, with the tails inside and the heads facing the water on both sides. The driving force is usually described as the {{entropy}} of water: ordered water cages around exposed tails are released when the tails hide, so the water gains freedom and the assembly costs almost nothing. That is why a membrane can be made, torn and repaired without a repair crew.",
          },
          {
            heading: "Cholesterol, and the molecules made from it",
            body: "Cholesterol sits in animal membranes and does two jobs that sound contradictory. It stiffens the membrane at warm temperatures by ordering the tails, and it keeps it fluid at cold temperatures by preventing tight packing. It is also the starting material for testosterone, oestrogen, cortisol and the bile acids, which is why a pathway that begins with a fat becomes the body's steroid signalling. Prostaglandins, which carry pain and inflammation signals, come from a different lipid, arachidonic acid, and that is the pathway aspirin interrupts.",
          },
          {
            heading: "The one idea",
            body: "A lipid is defined by what it will not mix with, and both the membrane and the energy store follow from that one property.",
          },
          {
            heading: "Worked example",
            body: "Compare the two ways to store a day of energy. Fat gives about nine kilocalories per gram and is stored with almost no water, so one kilogram holds around 9,000 kilocalories. Glycogen gives about four per gram, and each gram of glycogen binds roughly three grams of water, so a kilogram of glycogen in the body delivers nearer 1,000 kilocalories once the water is counted. That is why a marathon runner's glycogen runs out while their fat does not, and why the body keeps a small fast-access store and a large slow one.",
          },
          {
            heading: "Common mistake",
            body: "People talk about fat as one substance, then apply a rule learned about one kind to all of them. Saturated, unsaturated, trans and omega-3 fats behave differently, and the evidence that led to bans on industrial trans fats is much stronger than the evidence for most other claims in nutrition. The second mistake is that the cholesterol on your plate is the cholesterol in your blood: most of the cholesterol circulating is made by the liver, which is why dietary advice changed from a simple limit to a discussion of the fats that raise it.",
          },
          {
            heading: "Remember it",
            body: "A head that likes water, tails that do not. Three checks: (1) Why does a cis double bond stop a fat being solid? (2) What drives a bilayer to form without energy input? (3) Why is fat a denser energy store than glycogen, in one sentence?",
          },
          {
            heading: "Go deeper",
            body: "Read about the 1925 experiment that first showed a membrane is two molecules thick: Gorter and Grendel extracted lipids from red blood cells, measured the area they covered on water, and compared it with the cell surface area, finding a factor of two. Then read the 1972 fluid mosaic model, which replaced a picture of a rigid wall with one of a moving sea. For the modern end, read about lipid rafts, and notice how contested the evidence for them still is.",
          },
          {
            heading: "Difficult words",
            body: "Amphipathic means one part of a molecule loves water and another part avoids it. {{Entropy}} is the freedom of arrangement that drives the assembly, and {{internal-energy}} is what a food label is measuring when it counts a fat at nine kilocalories a gram.",
          },
        ], connections: ["Membranes are made of phospholipids.", "Metabolism stores surplus energy as fat, and oxidises it back when needed.", "Steroids are signalling molecules made from cholesterol."], uncertainty: "The optimal dietary fat composition for long-term health is still argued, and recommendations have changed more than once as evidence accumulated. How lipid rafts organise signalling in a real membrane is contested: they are clear in model systems and hard to see in a living cell.", career: "Nutrition, lipidomics, drug delivery and vaccine formulation all depend on how molecules behave at an oily boundary.",
        sources: [
          { label: "OpenStax Biology 2e, 3.3 Lipids", url: "https://openstax.org/books/biology-2e/pages/3-3-lipids" },
          { label: "Wikipedia, \"Lipid\"", url: "https://en.wikipedia.org/wiki/Lipid" }
        ]
      },
      { id: "enzymes", title: "Enzymes", kicker: "Biological catalysts, and how they are controlled", minutes: 13,
        story: "Enzymes are proteins, and a few are RNA, that catalyse chemical reactions in cells. They speed reactions by factors of millions without being consumed, and they are the reason metabolism runs at body temperature instead of needing a furnace.",
        sections: [
          { heading: "Catalysis", body: "An enzyme binds its substrate at an active site and lowers the activation energy. The induced fit model says the active site changes shape on binding. Transition state stabilisation is the main source of the rate enhancement." },
          { heading: "Kinetics", body: "The Michaelis-Menten equation relates reaction rate to substrate concentration through Vmax and Km. Km is the substrate concentration at half-maximal rate and reflects affinity. kcat is the turnover number, and kcat/Km measures catalytic efficiency." },
          { heading: "Regulation", body: "Enzymes are regulated by competitive and non-competitive inhibitors, by allosteric effectors that bind elsewhere, and by covalent modification such as phosphorylation. Feedback inhibition, where the end product inhibits an early enzyme, keeps metabolic pathways balanced." },
          { heading: "Cofactors", body: "Many enzymes need a cofactor: a metal ion or a coenzyme derived from a vitamin. Without the cofactor the enzyme is inactive. This is why vitamin deficiencies produce disease even when the protein is present." }
        ], connections: ["Proteins are the enzymes.", "Metabolism is the network they catalyse.", "Inhibition is how drugs work."], uncertainty: "How enzymes achieve their enormous rate enhancements is still not fully understood in every case; quantum tunnelling and dynamics both play a role.", career: "Biochemistry, drug design, and industrial biotechnology.",
        sources: [
          { label: "OpenStax Biology 2e, 6.5 Enzymes", url: "https://openstax.org/books/biology-2e/pages/6-5-enzymes" },
          { label: "Wikipedia, \"Enzyme\"", url: "https://en.wikipedia.org/wiki/Enzyme" }
        ]
      },
      { id: "dna-rna", title: "DNA & RNA", kicker: "The molecules that store and carry genetic information", minutes: 13,
        story: "DNA and RNA are nucleic acids: polymers of nucleotides that store and transmit genetic information. DNA is the archive; RNA is the working copy and, in some viruses, the archive too.",
        sections: [
          { heading: "Nucleotides", body: "A nucleotide has a sugar, a phosphate and a nitrogenous base. DNA uses deoxyribose and the bases A, T, C, G; RNA uses ribose and A, U, C, G. The difference of one oxygen on the sugar makes DNA more stable and RNA more reactive." },
          { heading: "Structure", body: "DNA is a double helix with complementary base pairing: A with T, C with G. This is how it is copied. RNA is usually single-stranded and can fold into complex shapes, as in ribozymes and tRNA." },
          { heading: "Replication and transcription", body: "DNA polymerase copies DNA; RNA polymerase transcribes DNA into RNA. Both read a template strand and synthesise a complementary strand. The fidelity of replication is high, about one error per billion bases." },
          { heading: "Information flow", body: "The central dogma runs DNA to RNA to protein. It is not absolute: reverse transcriptase copies RNA into DNA, and prions transmit information by protein shape alone. But it describes the main flow in cells." }
        ], connections: ["Genomics reads these molecules.", "Gene expression is how they are used.", "Proteins are the product."], uncertainty: "The RNA world hypothesis, that RNA preceded both DNA and proteins, is plausible but unproven, and the transition to the current system is not understood.", career: "Molecular biology, genomics, and biotechnology.",
        sources: [
          { label: "OpenStax Biology 2e, 14.2 DNA Structure and Sequencing", url: "https://openstax.org/books/biology-2e/pages/14-2-dna-structure-and-sequencing" },
          { label: "Wikipedia, \"Nucleic acid\"", url: "https://en.wikipedia.org/wiki/Nucleic_acid" }
        ]
      },
      { id: "metabolism", title: "Metabolism", kicker: "Less than a hundred grams of fuel, recycled all day", minutes: 16,
        story: "Your body holds under a hundred grams of ATP at any moment. Over a day it cycles through tens of kilograms of the stuff, which means the molecule is not a fuel tank but a coin: earned in one reaction and spent in the next, thousands of times an hour. That design is why metabolism is a network rather than a store, and why a cell that stops making ATP dies in minutes even with plenty of glucose around it.",
        sections: [
          { heading: "A currency, not a battery", body: "Hydrolysis of ATP to ADP and phosphate releases about 30.5 kilojoules per mole under standard conditions and nearer 50 in the conditions inside a cell. That is enough to pay for a pump, a muscle stroke or a bond, and small enough that a cell can top it up continuously. When demand outruns supply for a few seconds, as in a sprint, a phosphate is borrowed from creatine phosphate instead. Beyond that the cell falls back on glycolysis, which is why a hard effort hurts. Storing energy as ATP would be like carrying your salary in coins: the mass is the problem, so the body stores fat and glycogen and keeps the coins moving." },
          { heading: "Three stages and a gradient", body: "The oxidation of one glucose molecule runs in three stages. Glycolysis in the cytoplasm splits it into two pyruvates, with a net gain of two ATP and two NADH. Each pyruvate is then decarboxylated to acetyl-CoA, which enters the citric acid cycle in the mitochondrial matrix, yielding two more ATP, six NADH and two FADH2 per glucose. The payoff comes at the inner membrane, where electrons from NADH and FADH2 are passed down a chain of protein complexes, and the energy is used to pump protons outward. The protons flow back through ATP synthase, which is a rotary motor a few nanometres across, and every three or so protons that pass drive one ATP. Peter Mitchell proposed this {{internal-energy}} arrangement as the chemiosmotic hypothesis in 1961, was ridiculed for a decade, and received the Nobel Prize in 1978." },
          { heading: "The poisons that prove the mechanism", body: "Because the chain is a sequence of electron transfers, it can be broken at named points, and the poisons that do it are the experiments that proved the model. Cyanide binds the final complex and stops electrons reaching oxygen, which is why it kills in minutes: the proton gradient collapses, ATP synthase spins down, and cells that cannot run anaerobically fail first. Carbon monoxide does the same at the same site. 2,4-dinitrophenol is subtler and more instructive: it carries protons straight across the membrane, uncoupling the gradient from the synthase, so the fuel burns and no ATP is made and the heat comes out instead. It was sold as a weight-loss drug in the 1930s and killed people, which is how the mechanism was demonstrated in humans." },
          { heading: "The one idea", body: "Metabolism is a network of coupled oxidation and reduction reactions that moves energy in small packets, and the packet is ATP." },
          { heading: "Worked example", body: "Take a 70-kilogram adult using about 7,000 kilojoules a day, and value an ATP at 50 kilojoules per mole in the cell. That is 140 moles of ATP, and at a molar mass near 507 grams, about 71 kilograms, which is roughly the person's own weight recycled every day. The same arithmetic gives the efficiency: one glucose molecule holds about 2,800 kilojoules per mole of combustion energy, and 30 to 32 ATP captures around 950, so about a third is kept and the rest becomes heat. That is why a cold room and a hard workout both make you warm, and why the body's fuel economy is compared with an engine rather than with a battery." },
          { heading: "Common mistake", body: "People use metabolism to mean the speed of digestion, and then talk about a fast or slow one as though it were a single dial. The measurable quantity is the rate of energy use at rest, which varies with body size, muscle mass and thyroid hormones, and differs between two people of the same weight by less than most people assume. The second mistake is to think ATP stores energy for later. It stores almost none. The energy reserve is fat and glycogen, and the ATP pool is the small working balance that everything is paid from." },
          { heading: "Remember it", body: "A coin, a gradient, three stages. Three checks: (1) Why does the cell not store ATP? (2) Which stage makes most of the ATP, and what drives the synthase? (3) What does an uncoupler do to the gradient, and why does that produce heat?" },
          { heading: "Go deeper", body: "Read Mitchell's chemiosmotic proposal and then the textbook account of the proton-motive force, and notice how a mechanism that is now taught in a paragraph took twenty years to be accepted. Then read about brown fat, where the uncoupling protein is not a poison but a design: it makes heat on purpose, which is why a baby and a hibernating animal can warm themselves without shivering. For the failure modes, read about cyanide poisoning and about mitochondrial disease, where the same chain fails quietly instead of all at once." },
          { heading: "Difficult words", body: "{{Internal-energy}} is the energy inside a system apart from its motion as a whole, which is what the food labels are counting. {{Entropy}} is why the energy cannot all be recovered as work: every transfer increases it, and that is the tax the third of the glucose pays. Chemiosmosis is the use of a proton gradient across a membrane to do work." }
        ], connections: ["Enzymes catalyse every step in the network.", "Carbohydrates and lipids are the fuels, and their energy densities differ.", "The citric acid cycle is also the source of building blocks for anabolism."], uncertainty: "How much of a person's daily energy use comes from the gut microbiome rather than their own cells is still being measured, and the figure is smaller than the popular number suggests. Whether the 30 to 32 ATP per glucose is the right modern estimate depends on how proton leak and transport costs are counted, which is why older textbooks say 36 or 38.", career: "Medicine, nutrition, metabolic engineering and drug discovery all read the same network, and pharmacology in particular is full of drugs that block one named step.",
        sources: [
          { label: "OpenStax Biology 2e, 6.1 Energy and Metabolism", url: "https://openstax.org/books/biology-2e/pages/6-1-energy-and-metabolism" },
          { label: "Wikipedia, \"Metabolism\" (catabolism, anabolism and their regulation)", url: "https://en.wikipedia.org/wiki/Metabolism" },
          { label: "Wikipedia, \"Oxidative phosphorylation\" (the chain, the gradient and ATP synthase)", url: "https://en.wikipedia.org/wiki/Oxidative_phosphorylation" }
        ]
      }
    ] },
    { id: "nuclear-chemistry", title: "Nuclear Chemistry", intro: "Reactions that change the nucleus rather than the electrons.", topics: [
      { id: "nuclear-chemistry", title: "Nuclear Chemistry", kicker: "Radioactivity, decay and the energy of the nucleus", minutes: 13,
        story: "Nuclear chemistry studies changes in the nucleus: radioactivity, nuclear reactions, and the energy released when mass is converted to energy. It is the chemistry of the strong force, not of electrons.",
        sections: [
          { heading: "Radioactivity", body: "Unstable nuclei decay by emitting alpha particles (helium nuclei), beta particles (electrons or positrons) or gamma rays (high-energy photons). The decay is random for individual nuclei but predictable for large numbers, which is why half-life is a meaningful concept." },
          { heading: "Half-life", body: "The half-life is the time for half the nuclei to decay. Carbon-14 has a half-life of 5730 years and is used to date organic material up to about 50,000 years old. Iodine-131 has a half-life of 8 days and is used in medicine." },
          { heading: "Fission and fusion", body: "Fission splits heavy nuclei such as uranium-235; fusion combines light nuclei such as hydrogen. Both release energy because the products are more tightly bound. Fission powers reactors and weapons; fusion powers stars and, one day, perhaps reactors." },
          { heading: "Applications and risks", body: "Nuclear chemistry is used in medicine (imaging and therapy), in dating, and in power generation. The risks include radiation exposure and nuclear waste. The same isotopes that treat cancer can cause it." }
        ], connections: ["Atomic structure is the starting point.", "Thermodynamics governs the energy release.", "Environmental chemistry tracks fallout and waste."], uncertainty: "Whether fusion power can be made practical, and on what timescale, is still an open engineering question despite decades of progress.", career: "Nuclear medicine, radiochemistry, and energy.",
        sources: [
          { label: "OpenStax Chemistry 2e, 21.1 Nuclear Structure and Stability", url: "https://openstax.org/books/chemistry-2e/pages/21-1-nuclear-structure-and-stability" },
          { label: "Wikipedia, \"Nuclear chemistry\"", url: "https://en.wikipedia.org/wiki/Nuclear_chemistry" }
        ]
      }
    ] },
    { id: "environmental-chemistry", title: "Environmental Chemistry", intro: "Chemistry in the air, water and soil.", topics: [
      { id: "environmental-chemistry", title: "Environmental Chemistry", kicker: "The one pollution problem the world actually solved", minutes: 16,
        story: "In 1985 a team measuring ozone from the ground in Antarctica reported a hole where the instruments had previously found a stable layer. The chlorine chemistry that explained it had been published eleven years earlier and largely ignored. Within two years the world signed a treaty to stop making the chemicals, and that treaty now has universal participation. The ozone story is the rare case where the chemistry, the evidence and the politics lined up in time, and it is worth knowing in detail because most other environmental problems have not gone that way.",
        sections: [
          {
            heading: "A cycle, and what it means to push one",
            body: "Carbon moves between the atmosphere, the ocean, living things and rock, and the amounts are large enough that a small change in one reservoir moves the others. Burning fossil carbon has taken the atmosphere from about 280 parts per million of carbon dioxide before industrialisation to more than 420 today, and the ocean has absorbed a large share of it, which is why seawater is measurably less alkaline than it was. The nitrogen cycle has been changed in a different way: bacteria fix nitrogen slowly, and the Haber-Bosch process now fixes at least as much again for fertiliser, which is why nitrate reaches rivers and groundwater that never had it.",
          },
          {
            heading: "Smog and acid, the two problems regulation fixed",
            body: "Photochemical smog is made in sunlight, not in a chimney. Nitrogen oxides and volatile organic compounds react in the air to form ozone and a soup of irritants, and Arie Haagen-Smit worked out the mechanism in the 1950s by reproducing Los Angeles air in a laboratory. Acid rain is simpler: sulphur dioxide and nitrogen oxides dissolve in cloud droplets to make sulphuric and nitric acid, and the damage shows up in lakes and forests far from the source. The 1990 Acid Rain Program in the United States cut sulphur dioxide emissions with a cap-and-trade market, and the measured deposition fell, which is one of the few clean before-and-after results in the field.",
          },
          {
            heading: "The ozone layer, and why the fix worked",
            body: "Chlorofluorocarbons were ideal refrigerants: unreactive, non-toxic and cheap. That same inertness is why they rose into the stratosphere, where ultraviolet light breaks them apart and releases chlorine, and one chlorine atom can destroy thousands of ozone molecules in a chain reaction before it leaves. Mario Molina and Sherwood Rowland published that mechanism in 1974 and were attacked for it. The 1985 hole was the proof, and the 1987 Montreal Protocol phased the chemicals out. The layer is now recovering slowly, with the Antarctic hole expected to close around the middle of this century, and the 2016 Kigali amendment extended the treaty to the gases that replaced the CFCs.",
          },
          {
            heading: "The one idea",
            body: "An environmental problem is a chemical cycle being pushed faster than it can rebalance, and the fix is usually to stop pushing rather than to clean up afterwards.",
          },
          {
            heading: "Worked example",
            body: "Convert a concentration from parts per million, which is how the atmosphere is reported, into a mass per cubic metre, which is how a regulation is written. At 420 parts per million of carbon dioxide and a molar volume of about 24.45 litres at 25 degrees Celsius, the mass concentration is 420 multiplied by 44 grams per mole divided by 24.45 litres, which is about 756 milligrams per cubic metre. The same arithmetic on a trace pollutant at one part per billion gives a microgram per cubic metre, and that is the bridge between an atmospheric measurement and a legal limit.",
          },
          {
            heading: "Common mistake",
            body: "People say ozone is pollution, and mean both things at once. Stratospheric ozone is a shield that absorbs ultraviolet light; tropospheric ozone is an irritant made by sunlight acting on vehicle exhaust. Same molecule, opposite verdicts, and the confusion is why a headline saying ozone is increasing can be good news or bad. The second mistake is the dilution argument, which says a discharge is acceptable because the sea is large. A persistent substance accumulates wherever it is stable, which is why polychlorinated biphenyls were found in Arctic animals that had never been near a factory.",
          },
          {
            heading: "Remember it",
            body: "A cycle, a push, and a threshold. Three checks: (1) Why did the inertness of CFCs matter for the ozone layer? (2) What is the difference between stratospheric and tropospheric ozone? (3) Convert 100 parts per billion of a gas of molar mass 64 into milligrams per cubic metre.",
          },
          {
            heading: "Go deeper",
            body: "Read Molina and Rowland's 1974 paper, then read the Montreal Protocol itself, which is short and full of escape clauses that made agreement possible. Then read about the substances that replaced CFCs, the hydrofluorocarbons, which are harmless to ozone and powerful greenhouse gases, and the Kigali amendment that followed. For the unsolved end, read about PFAS: carbon-fluorine bonds are so strong that the compounds persist for decades, which is why they are called forever chemicals.",
          },
          {
            heading: "Difficult words",
            body: "Persistent means it does not break down in the environment, which is why a small discharge can become a global one. {{Half-life}} is the measure of how long that takes, and for some of these compounds it is measured in decades. Bioaccumulation means it concentrates in living tissue, so the animal at the top of a food chain carries more than the water it drank. {{Entropy}} is why a discharge spreads out from its source, and why spreading is not the same as being destroyed.",
          },
        ], connections: ["Non-metals cycle through the environment.", "Analytical chemistry is what makes a part per billion measurable.", "Industrial chemistry is the source of most of the substances concerned."], uncertainty: "How the climate system will respond to continued emissions is the central uncertainty, and it is a question of physics and chemistry together. How much of a legacy pollutant is stored in soil and sediment, waiting to move, is usually estimated rather than measured.", career: "Environmental regulation, water treatment, air quality monitoring and contaminated land assessment all run on these measurements.",
        sources: [
          { label: "Wikipedia, \"Environmental chemistry\" (the cycles, pollutants and their measurement)", url: "https://en.wikipedia.org/wiki/Environmental_chemistry" },
          { label: "Wikipedia, \"Ozone depletion\" (Molina and Rowland, and the chemistry of chlorine)", url: "https://en.wikipedia.org/wiki/Ozone_depletion" },
          { label: "Wikipedia, \"Montreal Protocol\" (1987, and the Kigali amendment)", url: "https://en.wikipedia.org/wiki/Montreal_Protocol" }
        ]
      }
    ] },
    { id: "industrial-chemistry", title: "Industrial Chemistry", intro: "Chemistry at scale.", topics: [
      { id: "industrial-chemistry", title: "Industrial Chemistry", kicker: "Half your nitrogen was made in a reactor", minutes: 16,
        story: "Roughly half the nitrogen atoms in your body came out of a pressure vessel at about 450 degrees Celsius and 200 times atmospheric pressure, on an iron catalyst that costs almost nothing per tonne. Nitrogen from the air and hydrogen from natural gas, in the ratio the plants have used for a century. The reaction is energetically uphill at low pressure and destroys itself with heat at high pressure, and running it in the narrow window between those two facts is what feeds several billion people.",
        sections: [
          {
            heading: "Three processes under everything",
            body: "Ammonia comes from Haber-Bosch, which takes nitrogen from air and hydrogen from reforming natural gas over an iron catalyst promoted with potassium, at 400 to 500 degrees Celsius and 150 to 300 bar. Sulphuric acid comes from the Contact process: burn sulphur to sulphur dioxide, oxidise it to trioxide over a vanadium pentoxide catalyst, then absorb it in acid. Soda ash comes from the Solvay process, which passes ammonia and carbon dioxide through brine. Ammonia feeds fertiliser, sulphuric acid is the reagent behind phosphate fertiliser and metal processing, and soda ash goes into glass, soaps and detergents. Between them they are the reason modern chemical manufacture exists at all.",
          },
          {
            heading: "Why scale changes the problem",
            body: "A reaction that works in a flask can kill people in a thousand-cubic-metre reactor, and the reason is geometry. Heat generated by a reaction grows with volume, which scales as the cube of the vessel's size, while heat removed through its walls grows with surface area, which scales as the square. Double the reactor and the cooling capacity per unit of reaction volume halves. That is why stirred vessels, cooling coils, relief systems and the discipline of process safety exist, and why a runaway in a large vessel is not a slower version of a runaway in a small one.",
          },
          {
            heading: "Bhopal, and what it changed",
            body: "On the night of 2 December 1984, water entered a tank of methyl isocyanate at a pesticide plant in Bhopal, and the resulting reaction released a cloud over a crowded city. The immediate death toll was in the thousands and the injury toll in the hundreds of thousands. The components of the failure are taught to every chemical engineering student: a reaction whose heat is not removed, relief devices that could not cope, refrigeration that had been switched off to save money, instrumentation that did not alarm, staffing cut, and a community built against the fence. The lessons are the ordinary ones, which is why the disaster is still used as a case study rather than as history.",
          },
          {
            heading: "The one idea",
            body: "A working reaction is the easy part. The engineering question is whether it can be run in a big vessel without running away, and that is a question about heat, mixing and time.",
          },
          {
            heading: "Worked example",
            body: "A large ammonia plant makes about 1,000 tonnes a day, which is roughly 680 moles of ammonia per second. Each two moles of ammonia needs three of hydrogen, so the reactor consumes about 1,000 moles of hydrogen a second, which is about 2 kilograms of hydrogen, about 4 kilograms of methane once reforming is counted. That is why the plant is built next to a gas pipeline and why a gas price change moves the cost of fertiliser within a season, and it is the arithmetic behind every ammonia announcement: the process is cheap chemistry and expensive gas.",
          },
          {
            heading: "Common mistake",
            body: "People say a catalyst makes more product. It does not. A catalyst lowers the activation energy and so shortens the time to reach {{thermal-equilibrium}}, and it cannot move the equilibrium position itself. If a reaction is not favoured at a given pressure and temperature, the best catalyst in the world will give you the unfavourable amount faster. Haber-Bosch works because the equilibrium is favourable at high pressure, and the iron catalyst is what makes it happen in seconds instead of years.",
          },
          {
            heading: "Remember it",
            body: "Three processes, one geometry, one poison. Three checks: (1) Which process makes ammonia, and at what pressure? (2) Why does cooling get harder as a reactor gets bigger? (3) What can a catalyst change, and what can it not?",
          },
          {
            heading: "Go deeper",
            body: "Read about the Haber-Bosch process and then about Fritz Haber himself, who also led the development of chemical weapons, which is the uncomfortable part of the story that the fertiliser statistic tends to skip. Then read about green chemistry and atom economy, and notice how a process can be efficient at every step and still generate a mountain of salt. For the live question, read about ammonia as a hydrogen carrier and as a shipping fuel, where the same century-old reactor is being reconsidered as a way to move energy rather than nitrogen.",
          },
          {
            heading: "Difficult words",
            body: "{{Thermal-equilibrium}} is the balance point a reversible reaction reaches, where forward and reverse rates are equal. Atom economy is the fraction of the starting material's mass that ends up in the product you want. Process safety is the engineering discipline that treats a release as the design case rather than an accident.",
          },
        ], connections: ["Thermodynamics sets whether the equilibrium is favourable; kinetics sets how fast.", "Catalysis is where most industrial research money goes.", "Environmental chemistry is where the waste and the emissions end up."], uncertainty: "How to decarbonise the industry is unsolved. Ammonia and methanol can be made from green hydrogen, but the plants would need electricity at a scale and price that does not yet exist, and the high-temperature processes have few alternatives.", career: "Chemical engineering, process design, plant operation and process safety all sit between a laboratory and a tonne of product.",
        sources: [
          { label: "Wikipedia, \"Haber process\" (the catalyst, the pressure and the equilibrium)", url: "https://en.wikipedia.org/wiki/Haber_process" },
          { label: "Wikipedia, \"Chemical industry\" (the processes and their scale)", url: "https://en.wikipedia.org/wiki/Chemical_industry" },
          { label: "OpenStax Chemistry 2e, 12.7 Catalysis", url: "https://openstax.org/books/chemistry-2e/pages/12-7-catalysis" }
        ]
      }
    ] },
    { id: "materials-chemistry", title: "Materials Chemistry", intro: "Designing substances with useful properties.", topics: [
      { id: "materials-chemistry", title: "Materials Chemistry", kicker: "The blade that runs hotter than the metal it is made from", minutes: 16,
        story: "A modern jet engine runs its turbine blades at around 1,500 degrees Celsius, and the nickel superalloy they are cast from melts at about 1,350. The metal is not defying physics. Three separate tricks are keeping it alive at once: the blade is grown as a single crystal, it is coated in a ceramic that conducts heat badly, and it is drilled with channels that bleed cool air through it. Materials chemistry is the discipline of finding those three tricks and making them cheap enough to repeat a million times.",
        sections: [
          { heading: "Four things, not one", body: "A material is not a substance with properties. It is a chain: structure, then properties, then processing, then performance. Change the processing and the structure changes, and the same alloy becomes tough or brittle. Cast a nickel blade with many grains and, at high temperature, the grains slide past each other and the blade stretches, which is called creep. Cast it as one crystal with no grain boundaries at all and the mechanism has nowhere to start. Nothing about the atoms changed. The arrangement did." },
          { heading: "Strong, stiff, tough: three words people use as one", body: "Strength is how much stress a material takes before it fails. Stiffness is how much it bends under that stress, and it does not change with heat treatment. Toughness is how much energy it absorbs before breaking, which is why glass can be stronger than steel in compression and still shatter when you drop it. Ceramics are stiff, hard and brittle: alumina cutting tools keep an edge that steel loses, and the same tool fails by chipping rather than bending. Composites are the other trade: carbon fibre in a polymer matrix is about fifteen times the specific strength of steel, and it is also anisotropic, so a layup that is wrong for one load direction has strength in the wrong place." },
          { heading: "Glass that survives a pocket", body: "Ordinary glass is strong in compression and weak in tension, which is why a scratch on the surface matters so much: the crack opens under tension and runs. Chemically strengthened glass deals with that by putting the surface into permanent compression. Sodium ions near the surface are swapped for larger potassium ions in a hot salt bath, and the bigger ions jam into the same spaces, squeezing the surface layer. A crack now has to fight that compression before it can grow. The method is why a phone screen survives a fall that would destroy a window of the same thickness, and it is also why the edges, where the treatment is weakest, are where phones break." },
          { heading: "The one idea", body: "A material is a structure, and its behaviour follows from the structure plus how it was processed, so changing one changes the others." },
          { heading: "Worked example", body: "Compare steel and a carbon-fibre composite on specific strength, which is strength divided by density. Steel at 500 megapascals and 7,800 kilograms per cubic metre gives about 64 kilonewtons per kilogram. A composite at 1,500 megapascals and 1,600 kilograms per cubic metre gives about 940. That fifteenfold difference is why an aircraft wing can be lighter for the same load, and it is also why the same wing is harder to inspect: a composite can delaminate internally after an impact that leaves no visible mark, so the maintenance schedule changes with the material. A better material is not a free upgrade. It is a different set of failure modes." },
          { heading: "Common mistake", body: "People say a material is better when they mean one property is higher. A dental crown needs hardness and chemical inertness, and zirconia gives both; a bicycle frame needs stiffness and toughness together, which is why carbon fibre wins there and not in a kitchen knife. The second mistake is to treat nanotechnology as miniature machinery. The useful effects are usually duller and stranger than that: gold nanoparticles are red or purple because the electrons on the surface respond to light at a different wavelength from bulk gold, and a catalyst with more surface per gram does more chemistry per gram." },
          { heading: "Remember it", body: "Structure, property, processing, performance. Three checks: (1) Why does a single-crystal blade resist creep? (2) Why is glass strong in compression and weak in tension? (3) Which property decides whether a material survives a drop, and which decides whether it bends first?" },
          { heading: "Go deeper", body: "Look up an Ashby chart, which plots one property against another for hundreds of materials at once, and read it as a map of trade-offs rather than a ranking. Then read about thermal barrier coatings on turbine blades, where a ceramic that barely conducts heat sits on a metal that must not oxidise, and ask what happens when the two expand differently as the engine heats. For the glass, read about ion exchange and then look at the failure pattern in a broken screen, which usually starts at an edge." },
          { heading: "Difficult words", body: "Anisotropic means having different properties in different directions, which is normal for a fibre composite and for wood. Creep is slow stretching under a load held for a long time at high temperature. {{refractive-index}} is the property that makes glass bend light and also predicts how much a lens will bend it. {{superconductivity}} is the extreme version of what a material can do when structure and electrons line up, and it is why materials chemistry and condensed matter physics share their hardest problems." }
        ], connections: ["Solid-state chemistry gives the crystal structures.", "Polymers are a class of materials with their own processing rules.", "Semiconductors show the same logic: the structure decides how electrons move."], uncertainty: "How a material will fail after ten thousand hours in service is still predicted from accelerated tests rather than known, and the gap between a lab coupon and a real component is where most materials failures live. Scaling a nanomaterial from a gram to a tonne usually changes the particle size distribution, and with it the property that made it interesting.", career: "Aerospace and automotive engineering, semiconductor fabrication, medical implants, battery development and civil infrastructure all depend on choosing and processing materials rather than merely specifying them.",
        sources: [
          { label: "Wikipedia, \"Materials science\" (structure, processing and the tetrahedron)", url: "https://en.wikipedia.org/wiki/Materials_science" },
          { label: "Wikipedia, \"Superalloy\" (nickel alloys, single-crystal casting and creep)", url: "https://en.wikipedia.org/wiki/Superalloy" },
          { label: "OpenStax Chemistry 2e, 10.6 Lattice Structures in Crystalline Solids", url: "https://openstax.org/books/chemistry-2e/pages/10-6-lattice-structures-in-crystalline-solids" }
        ]
      }
    ] },
    { id: "computational-chemistry", title: "Computational Chemistry", intro: "Modelling molecules with computers.", topics: [
      { id: "computational-chemistry", title: "Computational Chemistry", kicker: "Solving an equation nobody can solve, on purpose", minutes: 16,
        story: "In 1964 two physicists proved that everything about a molecule in its ground state is fixed by one quantity: the density of its electrons. The proof was exact and it was useless on its own, because the function that connects density to energy is unknown. Chemistry then did what it does: it approximated the unknown part, checked the answers against experiment, and built a method so useful that it won a Nobel Prize and now runs on ordinary laptops. Density functional theory is a controlled guess that works.",
        sections: [
          { heading: "Balls and springs, and the price of speed", body: "The cheapest approach does not use electrons at all. Molecular mechanics treats every atom as a ball and every bond as a spring, with charges sticking the pieces together, and the whole model is a force field fitted to experimental and calculated data. It is fast enough to move a protein with a hundred thousand atoms for microseconds, which is why it does drug docking: pose the molecule in the binding site, score the fit, repeat for a million candidates. The limit is built into the design. A spring cannot break, so a force field cannot describe a reaction, and a docking score is a guess about binding that has to be checked in a lab." },
          { heading: "The ladder, and what each rung costs", body: "Above molecular mechanics sits a ladder of quantum methods. Hartree-Fock replaces the repulsion between electrons with an average field, which is fast and misses the correlation that keeps electrons apart. Second-order perturbation, MP2, adds some of it back. Coupled cluster with singles, doubles and a perturbative triples correction, written CCSD(T), is accurate enough to be called the gold standard and expensive enough to be used on molecules of a few dozen atoms. {{gradient descent}} on the energy surface is how any of them finds a geometry, step by step, until the forces fall to zero." },
          { heading: "Why DFT is the workhorse anyway", body: "Density functional theory sits in the middle: it treats the electron density as the variable and folds the hard part into an exchange-correlation functional that is not known exactly. Every practical calculation uses an approximation to it, and the approximations are chosen by {{benchmark}}ing against a set of known results. That is the honest description of the field: not solving the equation, but choosing which approximation has failed least often for the system at hand. Walter Kohn shared the 1998 Nobel Prize in Chemistry with John Pople for this work and for the software that made it ordinary." },
          { heading: "The one idea", body: "A calculation is an approximation chosen on purpose, and its value depends on whether that choice has been checked for the problem at hand." },
          { heading: "Worked example", body: "Compare the cost of two methods on the same molecule of 100 atoms. With DFT the cost grows roughly with the cube of the size, so take 100 cubed, which is about one million units of work. With CCSD(T) the growth is nearer the seventh power, so 100 to the seventh is about one hundred trillion, or a hundred million times more. If the DFT calculation takes one minute, the coupled cluster one takes about 190 years. That single comparison explains why drug discovery uses force fields and why catalysis studies use DFT on a cluster of a few dozen atoms: the method is chosen by what the question can afford." },
          { heading: "Common mistake", body: "People say the computer predicts the answer, as if a calculation were an experiment with better manners. Every number carries the error of the method, the basis set and the model of the solvent, and a predicted energy difference of two kilojoules per mole can reverse when the method changes. The second mistake is to compare numbers from different methods as though they shared a scale. A force-field binding score and a DFT reaction barrier are not the same kind of quantity, and putting them in one table is how a project convinces itself of something untrue." },
          { heading: "Remember it", body: "Force fields for size, DFT for chemistry, coupled cluster for accuracy. Three checks: (1) Why can a force field not describe a bond breaking? (2) What does the exchange-correlation functional hide? (3) How much more expensive is the seventh-power method than the third-power one at 100 atoms?" },
          { heading: "Go deeper", body: "Read about the Hohenberg-Kohn theorems and then read a paper that benchmarks functionals against a reference set, where the interesting part is the spread between the approximations rather than the headline error. Then read about AlphaFold, which shared the 2024 Nobel Prize in Chemistry with David Baker: it solved a prediction problem with a learned model rather than a physical one, which is the newest rung on the ladder and the one whose errors are hardest to characterise. For the older tool, run a geometry optimisation yourself on a small molecule with a free package and watch the energy fall step by step." },
          { heading: "Difficult words", body: "A force field is a set of fitted equations for the energy of a molecule, not a field in the electromagnetic sense. Exchange and correlation are the two quantum effects that Hartree-Fock and simple DFT approximations handle badly. A basis set is the collection of functions used to build the orbitals. {{Benchmark}} is the test set that decides whether any of it can be trusted, and {{gradient descent}} is the stepping rule that finds a minimum." }
        ], connections: ["Quantum mechanics supplies the equation being approximated.", "Chemical kinetics and catalysis are what the calculated barriers are for.", "Machine-learned potentials are now the fastest-growing branch, and they trade interpretability for speed."], uncertainty: "Whether a given functional will work on a new class of molecule cannot be known in advance, and the field still has no general theory of its own errors. Machine-learned potentials are faster and often more accurate for the data they were trained on, and nobody can yet say how they fail outside it.", career: "Drug discovery, catalyst design, battery chemistry and materials screening all run computational triage first, because a calculation is cheaper than a synthesis and a failed synthesis costs a month.",
        sources: [
          { label: "Wikipedia, \"Computational chemistry\" (force fields, quantum methods and their scope)", url: "https://en.wikipedia.org/wiki/Computational_chemistry" },
          { label: "Wikipedia, \"Density functional theory\" (Hohenberg-Kohn, Kohn-Sham and the functional problem)", url: "https://en.wikipedia.org/wiki/Density_functional_theory" },
          { label: "Wikipedia, \"Coupled cluster\" (why CCSD(T) is called the gold standard)", url: "https://en.wikipedia.org/wiki/Coupled_cluster" }
        ]
      }
    ] },
    { id: "medicinal-chemistry", title: "Medicinal Chemistry", intro: "Designing molecules that treat disease.", topics: [
      { id: "medicinal-chemistry", title: "Medicinal Chemistry", kicker: "From target to drug", minutes: 13,
        story: "Medicinal chemistry designs and synthesises compounds for use as medicines. It sits between biology, which identifies targets, and pharmacology, which tests them, and it is where the molecule itself is made.",
        sections: [
          { heading: "Drug targets", body: "A drug usually acts on a protein target: an enzyme, a receptor or an ion channel. The target must be validated, meaning that modulating it actually affects the disease. Many candidate targets fail this test." },
          { heading: "Structure-activity relationships", body: "SAR studies how changes in chemical structure affect biological activity. A lead compound is optimised by making analogues, testing them, and learning which parts of the molecule matter. This is the core iterative loop of medicinal chemistry." },
          { heading: "Pharmacokinetics", body: "A drug must be absorbed, distributed, metabolised and excreted. ADMET properties often fail before efficacy does. Lipinski's rule of five is a rough guide to oral bioavailability: molecular weight under 500, logP under 5, and limited hydrogen bond donors and acceptors." },
          { heading: "Development", body: "From lead to drug takes years and hundreds of compounds. Preclinical testing is followed by clinical trials in phases I, II and III. Most compounds fail, and the cost of the failures is what makes drugs expensive." }
        ], connections: ["Organic chemistry provides the synthesis.", "Biochemistry provides the targets.", "Pharmacology tests the result."], uncertainty: "How to predict ADMET properties and clinical success from structure is still poor; most candidates fail in trials for reasons not visible in the lab.", career: "Medicinal chemistry, drug discovery, and pharmaceutical research.",
        sources: [
          { label: "Wikipedia, \"Medicinal chemistry\"", url: "https://en.wikipedia.org/wiki/Medicinal_chemistry" },
          { label: "OpenStax Chemistry 2e, 20.4 Amines and Amides", url: "https://openstax.org/books/chemistry-2e/pages/20-4-amines-and-amides" }
        ]
      }
    ] }

  ]
};
