const BIG_BANG_MODULE = {
  id: 'extra-big-bang',
  title: 'Big Bang',
  intro:
    'The evidence for a hot, dense early universe, the equations that describe its expansion, and the problems that cosmic inflation was invented to solve.',
  topics: [
    {
      id: 'big-bang',
      title: 'Big Bang',
      kicker: 'Space Science',
      minutes: 25,
      reviewed: false,
      story:
        'In 1964, Arno Penzias and Robert Wilson were testing a large horn antenna at Bell Labs in Holmdel, New Jersey. They could not get rid of a faint hiss. They checked every electronic component, chased away a pair of pigeons nesting in the horn, cleaned out the droppings, and still the noise remained, the same in every direction and at every hour of the day. A conversation with Robert Dicke at Princeton explained it. The hiss was radiation left over from a hot early universe, cooled by expansion to a temperature of about 3 kelvin. The [[cosmic microwave background]] had been predicted by Ralph Alpher and Robert Herman in 1948 and by George Gamow earlier, and by Dicke\'s group independently. The [[big bang|Big Bang]] model changed that year from a bold extrapolation into the best-measured part of cosmology.',
      sections: [
        {
          heading: 'The evidence in three observations',
          body:
            'Three facts force the Big Bang picture. The first is the spectrum of the cosmic microwave background. It follows a blackbody curve at 2.7255 kelvin with distortions below one part in 10^5, the most perfect blackbody measured in nature. A blackbody spectrum comes from a system in thermal equilibrium, so the early universe was hot, dense and well mixed. The second is the abundance of light elements. Hydrogen, helium and a trace of deuterium and lithium match the yields predicted for a universe about three minutes old, with a baryon density of roughly one proton or neutron per cubic metre today. The third is the expansion itself, discovered from the [[redshift]] of distant galaxies.\n\nTogether these facts show that the universe was once much hotter and denser. The Big Bang is not an explosion in space. It is an expansion of space itself, and in the standard description every point was close to every other point in the early dense state. A galaxy cluster a billion light-years away recedes because the space between us and it has stretched.',
        },
        {
          heading: 'The Friedmann equation',
          body:
            'General relativity reduces a universe that is homogeneous and isotropic to one function of time, the [[scale factor]] a(t). The [[cosmological principle]] says the universe looks the same on large scales to every observer. Einstein\'s equations then give the [[Friedmann equations|Friedmann equation]], written in terms of the expansion rate H = da/dt divided by a.\n\nThe first equation balances the expansion rate squared against the total energy density: H squared equals 8 pi G rho over 3 plus a curvature term minus k c squared over a squared plus a cosmological constant term. The density rho includes matter, radiation and dark energy. The second equation relates the deceleration of expansion to pressure plus density. Together they show what each component does. Radiation dilutes as a to the power minus 4, matter as a to the power minus 3, and the cosmological constant stays constant. As the universe grows, matter and radiation fall behind and the constant term takes over.\n\nAstronomers measure a at different times through redshift. For light emitted at scale factor a and observed today, redshift plus one equals one over a. A galaxy seen at redshift 2 emitted its light when the universe was one third its present size.',
        },
        {
          heading: 'Thermal history from three minutes to today',
          body:
            'Trace the expansion backward in time. At about 13.8 billion years ago, the density and temperature rise. At a temperature of about 10^9 kelvin, protons and neutrons fuse into deuterium and then into helium. Nearly all the deuterium and lithium made in that window survived, and almost all the neutrons ended up in helium-4. The calculation of [[nucleosynthesis]] depends on the expansion rate and the number of neutrino species. Measurements of light-element abundances agree with the prediction and also show that three neutrino families existed, a result that preceded the direct measurement at the Large Electron-Positron collider.\n\nEarlier, at a temperature of 10^10 kelvin, protons and neutrons formed from quarks. Above that, quarks and gluons were free in a quark-gluon plasma. The universe passed through this state in the first microsecond. Heavy elements were not made in the Big Bang in appreciable amounts; carbon, oxygen and iron came later from stars.\n\nAround 380,000 years after the beginning, the universe cooled to about 3,000 kelvin, low enough for electrons and nuclei to combine into neutral atoms. This event, usually called recombination, is better named [[last scattering]], because photons stopped scattering off free electrons and began to travel freely. The early universe became transparent, and those photons are what we see today as the cosmic microwave background, stretched by a factor of about 1,100 into microwaves.',
        },
        {
          heading: 'Anisotropies that seed the structure',
          body:
            'The cosmic microwave background is uniform to one part in 100,000. The small variations carry the seeds of galaxies. Gravity pulls denser regions together, and before last scattering acoustic waves in the photon-baryon fluid created alternating hot and cold spots at a characteristic scale. The angular size of that scale on the sky measures the geometry of the universe.\n\nThree space missions measured the pattern with increasing precision. COBE in 1992 detected the fluctuations. WMAP between 2001 and 2010 mapped them over the whole sky. Planck between 2009 and 2013 measured them with an angular resolution of about five arcminutes. The Planck 2018 analysis gives a flat universe with matter density about 0.315 of the critical value and dark energy about 0.685. It pins the age at 13.797 billion years with an uncertainty of 0.023 billion, fixes the baryon density and the tilt of the initial perturbations, and confirms that the fluctuations are nearly scale-invariant and Gaussian, as the simplest models predict.\n\nThe matching of peak positions and heights to a six-parameter model is one of the strongest successes of modern physics. A few additional amplitudes also agree with Big Bang description, while some derived parameters are sensitive to assumptions about the nature of dark energy and neutrino masses.',
        },
        {
          heading: 'Worked example: critical density and flatness',
          body:
            'Define the [[critical density]] as the value for which the spatial curvature term vanishes, equal to 3 H0 squared over 8 pi G. Take the [[Hubble constant]] H0 to be 70 kilometres per second per megaparsec. Convert to SI units: 70 km/s/Mpc is about 2.27 times 10^-18 per second. Square that and multiply by 3, divide by 8 pi times the gravitational constant of 6.674 times 10^-11. The result is about 9.2 times 10^-27 kilograms per cubic metre, roughly five protons per cubic metre.\n\nMultiply by the Planck matter density fraction of 0.315 and the result is about 2.9 times 10^-27 kilograms per cubic metre. Radiation contributes about 10^-31 kilograms per cubic metre, negligible today but four orders of magnitude more important at a redshift of 3,000, which is why it dominated the early universe.\n\nThe density parameter Omega is the actual density divided by the critical value. Measurements give Omega total equal to 1.000 within a few thousandths. A universe with exactly this value is spatially flat on large scales. If it had been even one part in 10^15 away from flatness at the Planck time, the deviation would have grown enormously by today. The near-exact flatness is one of the puzzles that cosmic inflation was proposed to explain.',
        },
        {
          heading: 'Inflation and the horizon problem',
          body:
            'The [[horizon problem]] is simple. Two opposite points on the cosmic microwave background sky have nearly the same temperature, yet in the standard expansion history their past [[light cones|light cone]] never overlapped. Without a causal connection, why are they so uniform? The monopole problem and the flatness problem add two more puzzles: no magnetic monopoles are seen, and the universe is too close to flat.\n\nThe proposed answer, [[cosmic inflation]], was worked out by Alan Guth in 1981 and by Andrei Linde, Andreas Albrecht and Paul Steinhardt in 1982. A brief period of very rapid expansion, driven by a field with negative pressure, stretches a tiny smooth patch to a size far larger than today\'s [[observable universe]]. Before inflation the patch was small enough to reach equilibrium, so uniformity is explained. The rapid stretch also flattens the geometry and dilutes any monopoles. Quantum fluctuations in the inflating field are stretched to cosmic scales and become the seeds of galaxies. Different models of the field give different predictions for the tilt and for primordial gravitational waves, and observations of the spectral index and its slight deviation from one fit the simplest models.\n\nInflation is a class of theories rather than one theory. The energy scale and the shape of the potential are unknown. Its simplest forms are consistent with data, and the BICEP/Keck array and Planck set upper limits on tensor perturbations. Many cosmologists treat inflation as the leading explanation while acknowledging that it has not been derived from first principles.',
        },
        {
          heading: 'Problems with the standard picture',
          body:
            'The [[hubble tension]] is the sharpest current discrepancy. Measurements of the Hubble constant from the cosmic microwave background, assuming the standard model, give about 67.4 kilometres per second per megaparsec. Measurements that build a distance ladder from Cepheid variables and Type Ia supernovae give about 73 or more. The gap is about five sigma in some analyses. It could come from unknown systematic errors in one method, or from new physics in the early universe. A related set of disagreements concerns the growth of structure, summarized as the S8 tension.\n\nThe [[baryon asymmetry]] is a deeper puzzle. The Big Bang produced matter and antimatter in nearly equal amounts. Nearly all pairs annihilated, leaving one proton for every billion photons. The standard model has the ingredients for asymmetry described by Sakharov in 1967, but the known interactions produce far too little. A new source of charge-parity violation is needed.\n\nThe initial conditions themselves are unknown. Why did the universe start so smooth, so flat and with such small perturbations? Inflation provides a mechanism but not a unique one. And what set the initial entropy, which is astonishingly low compared with what a random state would have? These questions keep cosmology a live research field.',
        },
        {
          heading: 'Before the Big Bang?',
          body:
            'The standard model of cosmology describes the universe from a fraction of a second after the beginning to today. It does not describe a time zero. As the scale factor approaches zero, density and temperature diverge in the classical equations, a [[singularity]] signalling that general relativity has broken down. Quantum gravity is needed to say what happens, and there is no confirmed theory.\n\nSome proposals replace the beginning with a bounce, in which a previous contracting phase turns into expansion. Loop cosmology produces bounce solutions. Eternal inflation suggests our observable universe is a bubble in a much larger spacetime, with no single beginning. Other scenarios have a cyclic universe. None has observational support yet. The cosmic microwave background is consistent with a simple history back to inflation, and experiments search for signatures of pre-inflationary physics in its polarization, so far without a confirmed signal.\n\nWhat is firmly established is the thermal history. From nucleosynthesis to the release of the microwave background, the predictions of the hot Big Bang model agree with light-element abundances, the blackbody spectrum, the acoustic peaks and the growth of galaxies. That agreement makes the Big Bang the backbone of modern astronomy, whatever its earliest chapter turns out to be.',
        },
        {
          heading: 'How the measurements are made',
          body:
            'Three kinds of observation test the Big Bang. Microwave telescopes measure temperature and polarization across the sky, separating the signal from galactic foregrounds with several frequency bands. Ground-based arrays such as the Atacama Cosmology Telescope and the South Pole Telescope map small patches at higher resolution than Planck. Balloon experiments test detectors for future satellites.\n\nGalaxy surveys measure the large-scale structure at lower redshifts. Baryon acoustic oscillations, the frozen imprint of the acoustic scale, appear as a preferred separation of about 150 megaparsecs in the distribution of galaxies. Sloan Digital Sky Survey and the Dark Energy Spectroscopic Instrument map millions of galaxies to trace this ruler at different epochs. Their measurements constrain the expansion history and the growth of structure.\n\nLight-element abundances come from spectroscopy of old stars and gas clouds, and from the cosmic microwave background itself. Deuterium is measured in high-redshift absorption systems, which give a clean primordial value. Helium is measured in low-metallicity gas. Lithium shows a puzzle: the predicted abundance of lithium-7 exceeds what old stars show by a factor of about three. This lithium problem might come from stellar depletion, from unknown nuclear physics, or from new particles. It is one of the few places where the standard Big Bang calculation and observation still disagree.',
        },
        {
          heading: 'The open question: what happened at the start?',
          body:
            'The open questions line up like a ladder. At the lowest level, the Hubble tension asks whether the standard expansion history needs to change. Above it, the nature of inflation and the origin of the primordial perturbations are unknown. At the top, the initial singularity requires quantum gravity.\n\nProgress comes from precision. CMB experiment CMB-S4 aims to measure the polarization to detect or rule out tensor modes from inflation, which would pin the energy scale. Next-generation galaxy surveys will tighten the neutrino mass sum and test whether dark energy is constant. Laboratory experiments search for axion-like particles that could make up dark matter and for signals of new interactions in the early universe.\n\nThe Big Bang model is not a story about a beginning. It is a well-tested account of how the universe expanded, cooled and formed structure. Its remaining puzzles are about the initial conditions, and each one points to physics beyond the standard models of particles and cosmology.',
        },
      ],
      connections: [
        'Particle physics: the first microsecond involves energies and densities tested at colliders, linking cosmology with the standard model and beyond.',
        'Nuclear physics: primordial abundances depend on the same cross sections measured in accelerator experiments.',
        'Astronomy: galaxy surveys and supernova measurements trace how the expansion rate changed over cosmic time.',
      ],
      uncertainty:
        'The hot Big Bang history, the neutrino limit and the CMB acoustic pattern are firmly established. The cause of the Hubble tension, the origin of the baryon asymmetry and the physics of inflation are open.',
      career:
        'Cosmology combines data analysis, detector engineering, theory and simulation. Skills in statistics, computing and instrument design lead into universities, national labs and data-heavy industry.',
      sources: [
        { label: 'Dicke, R. H., Peebles, P. J. E., Roll, P. G. and Wilkinson, D. T., "Cosmic black-body radiation", Astrophysical Journal 142, 414-419, 1965.', url: 'https://doi.org/10.1086/148306' },
        { label: 'Penzias, A. A. and Wilson, R. W., "A measurement of excess antenna temperature at 4080 Mc/s", Astrophysical Journal 142, 419-421, 1965.', url: 'https://doi.org/10.1086/148307' },
        { label: 'Guth, A. H., "Inflationary universe: a possible solution to the horizon and flatness problems", Physical Review D 23, 347-356, 1981.', url: 'https://doi.org/10.1103/physrevd.23.347' },
        { label: 'Planck Collaboration, "Planck 2018 results. VI. Cosmological parameters", Astronomy and Astrophysics 641, A6, 2020.', url: 'https://doi.org/10.1051/0004-6361/201833910' },
        { label: 'Fields, B. D. et al., "Big-Bang nucleosynthesis after Planck", Journal of Cosmology and Astroparticle Physics 2020(03), 010, 2020.', url: 'https://doi.org/10.1088/1475-7516/2020/03/010' }
      ],
    },
  ],
};

export default BIG_BANG_MODULE;
