export const REPLACES = 'chemistry/chemical-kinetics';

export const GLOSSARY = [
  {
    term: 'chemical kinetics',
    definition:
      'The study of how fast chemical reactions happen and by what molecular steps they proceed.',
  },
  {
    term: 'reaction rate',
    definition:
      'The change in concentration of a reactant or product per unit time, often in moles per litre per second.',
  },
  {
    term: 'concentration',
    definition:
      'The amount of a substance in a given volume, usually moles per litre in chemistry.',
  },
  {
    term: 'rate law',
    definition:
      'An equation that links reaction rate to reactant concentrations and a rate constant, with exponents found by experiment.',
  },
  {
    term: 'rate constant',
    definition:
      'The constant k in a rate law. It depends on the reaction and temperature, not on reactant concentrations.',
  },
  {
    term: 'reaction order',
    definition:
      'The exponent of a reactant’s concentration in the rate law. The overall order is the sum of those exponents.',
  },
  {
    term: 'activation energy',
    definition:
      'The minimum extra energy a collision needs for the reaction to form products.',
  },
  {
    term: 'catalyst',
    definition:
      'A substance that speeds up a reaction by providing a lower-energy pathway without being consumed.',
  },
  {
    term: 'collision theory',
    definition:
      'The idea that reactions occur when particles collide with enough energy and the right orientation.',
  },
  {
    term: 'transition state',
    definition:
      'The short-lived, high-energy arrangement of atoms at the top of the reaction energy barrier.',
  },
  {
    term: 'arrhenius equation',
    definition:
      'The equation k = A e raised to the power −Ea/RT, linking rate constant to activation energy and temperature.',
  },
  {
    term: 'frequency factor',
    definition:
      'The constant A in the Arrhenius equation, related to how often molecules collide in a useful orientation.',
  },
  {
    term: 'half-life',
    definition:
      'The time it takes for half of a reactant to be used up. For first-order reactions it does not depend on the starting amount.',
  },
];

const lesson = {
  id: 'chemical-kinetics',
  title: 'Chemical Kinetics',
  kicker: 'Why a mixture can wait for billions of years, then react in a spark',
  minutes: 20,
  replaces: 'chemistry/chemical-kinetics',
  story:
    'Mix hydrogen and oxygen gases at room temperature and ordinary atmospheric pressure. According to Encyclopaedia Britannica, nothing observable happens for long periods. The reaction that would make water has a [[half-life]] estimated at more than 12 billion years, roughly the age of the universe. Now send a spark through the same mixture. The reaction becomes explosively fast, with a half-life of less than one-millionth of a second. The atoms did not change. The possible products did not change. What changed was the pathway available to the reaction and the energy of the collisions.\n\nThis is the subject of [[chemical kinetics]]: not whether a reaction can happen, but how fast it happens and by what route. A thermodynamically favourable reaction can be slow enough to ignore. A reaction with a modest energy barrier can be fast enough to boil a flask. Kinetics explains why food browns in a hot pan but not on a cool shelf, why a car’s catalytic converter can clean exhaust gas without being used up, and why a small change in temperature can change the speed of a reaction by a large factor.',
  sections: [
    {
      heading: 'Rate is a change divided by time',
      body:
        'A [[reaction rate]] tells you how quickly a reactant is consumed or a product appears. In chemistry it is usually written as a change in [[concentration]] per unit time, such as moles per litre per second. The rate is not a property of a substance alone. It depends on which reaction and which conditions are present.\n\nBritannica lists the main influences: the concentration of reactants, temperature, catalysts and pressure. Higher concentration means more particles in a given volume, so collisions are more frequent. Higher temperature means the average kinetic energy of particles is greater, so a larger fraction of collisions can clear the energy barrier. A catalyst provides a different pathway with a lower barrier. Pressure matters mainly when gases are involved because it changes concentration, and because some mechanisms pass through tightly packed transition states.\n\nThose factors are not all saying the same thing. Concentration mostly changes how often molecules meet. Temperature mostly changes how energetic the meeting is. A catalyst changes the route. [[Collision theory]] ties these ideas together: particles must meet, meet in a useful orientation, and carry enough energy to form the unstable [[transition state]].',
    },
    {
      heading: 'The rate law is found by experiment, not by reading the equation',
      body:
        'For a reaction such as aA + bB → products, chemists often write a [[rate law]] in the form rate = k[A]^m[B]^n. Here [A] and [B] are concentrations, k is the [[rate constant]], and m and n are [[reaction orders|reaction order]]. The exponents are not necessarily the coefficients a and b from the balanced equation. OpenStax’s Chemistry 2e makes the point sharply: rate laws are determined by experiment only and are not reliably predicted by reaction stoichiometry.\n\nOrders can be positive, zero, fractional or even negative. A zero order means the rate does not depend on that reactant’s concentration at all. A negative order means that raising the concentration of a reactant slows the reaction, which can happen when the substance interferes with a step in the mechanism. The overall order is the sum of the individual orders. The units of k change with the overall order so that the rate always comes out in concentration per time. OpenStax gives a table: a zero-order reaction has k in mol L⁻¹ s⁻¹, a first-order reaction has k in s⁻¹, a second-order reaction has k in L mol⁻¹ s⁻¹, and a third-order reaction has k in L² mol⁻² s⁻¹.',
    },
    {
      heading: 'Reading reaction orders from a table',
      body:
        'OpenStax walks through the reaction of nitric oxide with ozone:\n\nNO(g) + O₃(g) → NO₂(g) + O₂(g)\n\nAt 25 °C, the measured initial rates are:\n\nTrial 1: [NO] = 1.00 × 10⁻⁶ M, [O₃] = 3.00 × 10⁻⁶ M, rate = 6.60 × 10⁻⁵ M s⁻¹.\nTrial 2: [NO] = 1.00 × 10⁻⁶ M, [O₃] = 6.00 × 10⁻⁶ M, rate = 1.32 × 10⁻⁴ M s⁻¹.\nTrial 3: [NO] = 1.00 × 10⁻⁶ M, [O₃] = 9.00 × 10⁻⁶ M, rate = 1.98 × 10⁻⁴ M s⁻¹.\nTrial 4: [NO] = 2.00 × 10⁻⁶ M, [O₃] = 9.00 × 10⁻⁶ M, rate = 3.96 × 10⁻⁴ M s⁻¹.\nTrial 5: [NO] = 3.00 × 10⁻⁶ M, [O₃] = 9.00 × 10⁻⁶ M, rate = 5.94 × 10⁻⁴ M s⁻¹.\n\nCompare trials 1 and 2. [O₃] doubles while [NO] stays fixed, and the rate doubles. Compare trials 1 and 3. [O₃] triples, and the rate triples. So the reaction is first order in ozone. Compare trials 3 and 4. [NO] doubles while [O₃] is fixed, and the rate doubles. Compare trials 3 and 5. [NO] triples, and the rate triples. So the reaction is first order in NO as well. The rate law is rate = k[NO][O₃].\n\nNow use trial 1 to find k. Rearranging gives k = rate divided by ([NO][O₃]). That is 6.60 × 10⁻⁵ divided by (1.00 × 10⁻⁶ × 3.00 × 10⁻⁶), which equals 2.20 × 10⁷ L mol⁻¹ s⁻¹. The number is large because the concentrations are tiny but the rate is still measurable. A rate constant is only meaningful with its units and its temperature.',
    },
    {
      heading: 'The barrier and the exponential',
      body:
        '[[Activation energy]], written Ea, is the minimum energy a collision needs to reach the transition state. OpenStax describes the transition state as a very short-lived arrangement that is usually undetectable, though sophisticated spectral measurements have observed some. A reaction with a high barrier is slow at ordinary temperature because only the fastest-moving molecules can cross it. A reaction with a low barrier is fast because a large fraction of collisions has enough energy.\n\nTemperature matters because it changes the shape of the energy distribution. Raising the temperature shifts more molecules into the high-energy tail, so the fraction able to clear Ea rises. In 1889 Svante Arrhenius explained why rates climb so steeply with temperature. The [[Arrhenius equation]] expresses this relation: k = A e^(−Ea/RT). Here R is the ideal gas constant, 8.314 J mol⁻¹ K⁻¹, T is the temperature in Kelvin, and A is the [[frequency factor]], which reflects collision frequency and orientation. The exponential term means the effect of temperature is not linear. A modest warming can produce a large change in k when Ea is high.\n\nOpenStax gives a real example: the decomposition of hydrogen iodide, 2HI(g) → H₂(g) + I₂(g). Using rate constants measured at several temperatures and plotting ln k against 1/T gives a straight line with slope −Ea/R. For that reaction, the slope yields an activation energy of about 180 kJ mol⁻¹. A two-point version of the equation gives the same result from two temperatures. Temperature control is therefore central in industrial chemistry: a change of a few tens of degrees can move a reaction from inconveniently slow to dangerously fast.',
    },
    {
      heading: 'Catalysts lower the hill, not the destination',
      body:
        'A [[catalyst]] speeds up a reaction without being consumed. Britannica explains that it works by lowering the activation energy, often by forming intermediates and providing a more accessible pathway. A single catalyst molecule can transform many reactant molecules, sometimes millions per minute. Importantly, a catalyst does not change the equilibrium position of a reaction. It changes how fast equilibrium is reached.\n\nOpenStax uses the reaction of carbon monoxide with oxygen to illustrate both collision theory and catalysis. In the gas phase, CO and O₂ must collide with the carbon end of CO facing oxygen for CO₂ to form. Cars use catalytic converters to carry out this reaction at lower temperature than it would otherwise require. The converter is not a fuel or a reactant that gets used up; it is a surface and a set of sites that makes a difficult collision path easier.\n\nCatalysts also appear in living things. Michaelis and Menten described their kinetics in 1913 with an equation that is still in use. Carbonic anhydrase converts carbon dioxide and water into bicarbonate at up to a million reactions per second per molecule. Enzymes are biological catalysts, and Britannica notes that they operate within specific temperature ranges. Too much heat can denature an enzyme and destroy its activity. That is one reason cooking changes food and one reason living cells keep their temperature inside a narrow range. The same principle \u2014 a protein’s shape matters for its catalytic activity \u2014 links chemistry to biology.',
    },
    {
      heading: 'Mechanisms: the steps behind the equation',
      body:
        'A balanced equation shows the overall change. It does not show the steps. Britannica distinguishes elementary reactions, which occur in a single step, from stepwise or complex reactions that involve intermediates. Measuring rates under different conditions can reveal whether a reaction is one step or several, and can give evidence for the individual steps. That evidence is rarely final. Britannica notes that "some doubt must always remain about a reaction mechanism," because a mechanism is inferred from kinetic data, not photographed directly.\n\nA rate law can therefore surprise you. In the reaction of nitrogen dioxide with carbon monoxide at 100 °C, OpenStax reports that the reaction is second order in NO₂ and zero order in CO. The rate law is rate = k[NO₂]²; the CO concentration term drops out because [CO]⁰ = 1. CO is still a reactant in the balanced equation, but it does not appear in the rate law. A later step in the mechanism probably controls the overall speed, or CO enters after the slow step. The rate law is a clue to the hidden pathway.',
    },
    {
      heading: 'Where prediction still fails',
      body:
        'Kinetics can measure extremely fast events. Britannica notes that modern work follows the breakdown of energetic molecules on timescales of femtoseconds, one quadrillionth of a second. Some reactions are so slow that they cannot be observed directly at ordinary temperatures, so chemists raise the temperature or find a catalyst and then extrapolate carefully. Both approaches bring uncertainty.\n\nSome mechanisms remain debated even for familiar reactions, and predicting a rate from molecular structure alone is still difficult. Catalysts are often discovered by screening many materials rather than by pure deduction. The gap between a plausible mechanism and a proven one is where much of the research lives. Kinetics gives strong evidence, but it rarely gives the whole story without other kinds of data.',
    },
  ],
  connections: [
    'Biology: enzymes are catalysts, and metabolism depends on reaction rates that stay controlled inside a narrow temperature range.',
    'Engineering: reactor design, safety and manufacturing depend on rate laws and heat management.',
    'Environment: catalytic converters and atmospheric chemistry both use kinetics to reduce harmful gases.',
    'Thermodynamics: thermodynamics says whether a reaction is favourable; kinetics says whether it will happen quickly enough to matter.',
  ],
  uncertainty:
    'Rate laws and the Arrhenius relation are well established for many reactions. The exact mechanism of a reaction is inferred from evidence and can remain uncertain; predicting rates and designing new catalysts from first principles is still an active research problem.',
  career:
    'Chemical engineers, atmospheric chemists, pharmaceutical scientists, materials researchers and safety specialists use kinetics. The work spans laboratory measurement, computer modelling and the design of industrial processes.',
  sources: [
    {
      label: 'Encyclopaedia Britannica, "Chemical kinetics"',
      url: 'https://www.britannica.com/science/chemical-kinetics',
    },
    {
      label: 'OpenStax, Chemistry 2e, "12.3 Rate Laws"',
      url: 'https://openstax.org/books/chemistry-2e/pages/12-3-rate-laws',
    },
    {
      label: 'OpenStax, Chemistry 2e, "12.5 Collision Theory"',
      url: 'https://openstax.org/books/chemistry-2e/pages/12-5-collision-theory',
    },
    {
      label: 'Wikipedia, "Arrhenius equation" (Arrhenius, 1889)',
      url: 'https://en.wikipedia.org/wiki/Arrhenius_equation',
    },
  ],
};

export default lesson;
