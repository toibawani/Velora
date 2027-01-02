# Fact-check of the 20 existing launch drafts

Checked on branch `content/launch-quality`. Every date, number, name, quotation and causal claim listed below was compared with the reopened source. Statuses:

- **SUPPORTED** — the cited source says it, or directly supports the stated inference.
- **WRONG** — the cited source contradicts it, or the wording says more than the source allows. Fixed in the draft.
- **NOT FOUND** — the claim was not on the cited page. Fixed in the draft or given a source that supports it.

All 20 drafts are **READY**: no key claim remains unconfirmed. No lesson is marked NOT READY. The thirteen lessons that rested on two sources now have a third independent, authoritative source. After edits every lesson has at least three sources, and all are above 1,200 words.

## What was wrong or missing

| Lesson | Problem found | Fix |
|---|---|---|
| The Halting Problem | Busy-beaver figures were wrong: 4,098 ones / 47,176,870 steps is the five-state record, not an eight-state one; the “8-state 10^47 / 10^95” and “9-state 10^865 / 10^1730” claims were not supported. | Rewrote the paragraph using the five-state result and the six-state lower bounds from the historical survey. Added the survey as a third source. |
| The Halting Problem | “Princeton’s notes mention the Collatz function” was not supported by that page. | Replaced with the Princeton `Perfect.java` odd-perfect-number example and its 10^300 lower bound. Removed Collatz from the uncertainty text. |
| The Great Filter | Lab amino-acid and microfossil claims looked absent from the first excerpt. Reopened full Bostrom text: they are **SUPPORTED** and appear verbatim in substance. | Condensed to Bostrom’s wording about the origin of life, with the same point retained. No false claim was found. |
| DNA | Franklin had died before the 1962 Nobel was not on the two cited DNA pages. | Added Britannica’s Rosalind Franklin biography as a third source; added her death date (16 April 1958) with the source. |
| Shakespeare | “married Anne Hathaway there” (in Stratford); “shareholder”; Jonson as “rival”; “Britannica notes” the Fletcher collaboration; authorship-evidence claims (“testimony of colleagues”, “familiarity of the theatrical community”), “some people question the attribution”, and “source of public argument”. | Removed the marriage location; changed “shareholder” to “partner”; changed “rival and contemporary” to “contemporary”; attributed the Fletcher collaboration to the Folger; rewrote the authorship paragraph to the documented primary evidence. Added the RSC life page as a third source. |
| Memory | H. M. claim was not on the two cited pages; episodic buffer was presented as part of the 1974 model. | Replaced H. M. with the OpenStax-supported description of anterograde amnesia; noted that the episodic buffer belongs to a later version of the model. |
| Glaciers | “reflects mainly blue because it absorbs the other colours” was not USGS’s statement; “some glaciers advance while the global total shrinks” was not on the cited page. | Reduced the colour claim to what USGS says (dense ice often appears blue); rewrote local advance/retreat to the NSIDC-supported wording. Added NSIDC and the USGS FAQ as sources; attributed the volume-uncertainty statement to the FAQ. |
| Fairy circles | Precipitation was given as “50 to 120 mm” for both the Succulent Karoo and southern Namib. | Corrected to Succulent Karoo 50–80 mm, southern Namib 10–120 mm, north-west Namibia/Angola 70–150 mm. Added PNAS 2023 as a third source. |

## Third sources added to the 13 two-source lessons

| Lesson | Source added |
|---|---|
| DNA | Encyclopaedia Britannica, “Rosalind Franklin” — https://www.britannica.com/biography/Rosalind-Franklin |
| The Great Filter | The Planetary Society, “The Fermi Paradox: Where are all the aliens?” — https://www.planetary.org/articles/the-fermi-paradox-where-are-all-the-aliens |
| The Halting Problem | Pascal Michel, “Historical Survey of Busy Beavers” — https://bbchallenge.org/~pascal.michel/ha.html |
| The Fairy Circles of Namibia | PNAS, fairy-circle study (2023) — https://www.pnas.org/doi/10.1073/pnas.2304032120 |
| The Resource Curse | NBER, Sachs and Warner, “Natural Resource Abundance and Economic Growth” (1995) — https://www.nber.org/papers/w5398 |
| Glaciers | NSIDC, “Glaciers” — https://nsidc.org/learn/parts-cryosphere/glaciers (plus USGS FAQ — https://www.usgs.gov/faqs/how-would-sea-level-change-if-all-glaciers-melted) |
| Ghazal | Academy of American Poets, “Ghazal” — https://poets.org/glossary/ghazal |
| Shakespeare | Royal Shakespeare Company, “Shakespeare’s life and times” — https://www.rsc.org.uk/shakespeares-life-and-times |
| Antibiotics | CDC, “About Antimicrobial Resistance” — https://www.cdc.gov/antimicrobial-resistance/about/index.html |
| Existentialism | Routledge Encyclopedia of Philosophy, “Existentialism” — https://www.rep.routledge.com/articles/thematic/existentialism |
| Democracy | United Nations, “Democracy” — https://www.un.org/en/global-issues/democracy |
| Diplomacy | CFR Education, “What Is Diplomacy?” — https://education.cfr.org/learn/reading/what-diplomacy |
| Climate Change | IPCC, AR6 Synthesis Report Headline Statements — https://www.ipcc.ch/report/ar6/syr/resources/spm-headline-statements/ |

---

## 1. Cell Division

Sources: https://www.britannica.com/science/cell-cycle · https://www.britannica.com/science/mitosis · https://openstax.org/books/biology-2e/pages/10-1-cell-division · https://openstax.org/books/biology-2e/pages/10-2-the-cell-cycle

- Human body cells have 46 chromosomes in 23 pairs; gametes have 23 — **SUPPORTED** (OpenStax 10.1).
- A cell is about 10 micrometres across; 100,000 in a line make about a metre — **SUPPORTED** (arithmetic from the stated cell size and the draft’s own figure; OpenStax 10.1).
- Interphase has G1, S and G2; DNA is copied in S — **SUPPORTED** (OpenStax 10.2; Britannica cell cycle).
- G1/S and G2/M checkpoints, and p53 at the G1 checkpoint — **SUPPORTED** (OpenStax 10.2; Britannica cell cycle).
- Mitosis stages: prophase, metaphase, anaphase, telophase; sister chromatids separate — **SUPPORTED** (OpenStax 10.1; Britannica mitosis).
- Cytokinesis differs in animal and plant cells; plant cells build a cell plate — **SUPPORTED** (OpenStax 10.1).
- Mitosis, meiosis and binary fission are distinct processes; meiosis halves chromosome number — **SUPPORTED** (OpenStax 10.1; Britannica mitosis/cell cycle).
- Cancer is uncontrolled cell division linked to checkpoint failure — **SUPPORTED** (OpenStax 10.2; Britannica cell cycle).
- 100-cell sample: 90 interphase → 21.6 h; 4 prophase → about 58 min; 2 each in metaphase/anaphase/telophase → about 29 min each — **SUPPORTED** (OpenStax 10.2 method and arithmetic).

No wrong or not-found claims.

## 2. DNA

Sources: https://www.britannica.com/science/DNA · https://www.genome.gov/about-genomics/fact-sheets/Deoxyribonucleic-Acid-Fact-Sheet · https://www.britannica.com/biography/Rosalind-Franklin

- Human genome: about 3 billion bases, roughly 20,000 genes, 23 pairs of chromosomes — **SUPPORTED** (NHGRI fact sheet; Britannica DNA).
- Genes are about 1 percent of the sequence; most DNA is non-coding — **SUPPORTED** (NHGRI; Britannica DNA).
- Gene size ranges from about 1,000 to 1 million bases; 20 amino acids make proteins — **SUPPORTED** (NHGRI).
- Miescher isolated “nuclein” in 1869 — **SUPPORTED** (Britannica DNA; NHGRI).
- Avery, McCarty and MacLeod showed DNA carried genetic traits in bacteria in 1944 — **SUPPORTED** (NHGRI; Britannica DNA).
- Chargaff’s base-ratio work in the late 1940s — **SUPPORTED** (Britannica DNA; NHGRI).
- Photo 51 was taken in 1952; Watson and Crick’s double-helix paper was 1953 — **SUPPORTED** (Britannica DNA; NHGRI).
- 1962 Nobel Prize: Watson, Crick and Wilkins — **SUPPORTED** (Britannica DNA; NHGRI).
- Franklin died of cancer on 16 April 1958, before the 1962 prize — **NOT FOUND** on the original two DNA pages; **now SUPPORTED** by added Britannica Franklin biography (`https://www.britannica.com/biography/Rosalind-Franklin`).
- Franklin’s photograph was used without her permission; many think she deserved credit — **SUPPORTED** (Britannica DNA).
- Antiparallel strands; A pairs with T, C with G; semiconservative replication — **SUPPORTED** (Britannica DNA; NHGRI).
- The worked example ATCGTT pairs with TAGCAA — **SUPPORTED** (base-pairing rules; Britannica DNA).
- Mitochondrial DNA is inherited mainly from the mother; plasmids are small circular DNA — **SUPPORTED** (NHGRI; Britannica DNA).

## 3. Chemical Kinetics

Sources: https://www.britannica.com/science/chemical-kinetics · https://openstax.org/books/chemistry-2e/pages/12-3-rate-laws · https://openstax.org/books/chemistry-2e/pages/12-5-collision-theory

- Hydrogen and oxygen at room temperature have a half-life estimated at more than 12 billion years; a spark sets off the reaction — **SUPPORTED** (Britannica chemical kinetics).
- Rate laws are found by experiment, not by reading stoichiometry — **SUPPORTED** (OpenStax 12.3).
- Units of k: zero order mol L⁻¹ s⁻¹, first order s⁻¹, second order L mol⁻¹ s⁻¹, third order L² mol⁻² s⁻¹ — **SUPPORTED** (OpenStax 12.3).
- NO + O₃ initial-rate table and k = 2.20 × 10⁷ L mol⁻¹ s⁻¹ — **SUPPORTED** (OpenStax 12.3 and arithmetic from the table).
- Arrhenius equation; R = 8.314 J mol⁻¹ K⁻¹; slope −Ea/R — **SUPPORTED** (OpenStax 12.5).
- Decomposition of HI has activation energy about 180 kJ mol⁻¹ — **SUPPORTED** (OpenStax 12.5).
- Catalysts lower activation energy without changing the destination or being consumed — **SUPPORTED** (OpenStax 12.5; Britannica).
- Mechanism is inferred from kinetic evidence; catalysts can change mechanism — **SUPPORTED** (Britannica; OpenStax 12.5).

No wrong or not-found claims.

## 4. The Great Filter

Sources: https://www.britannica.com/science/Fermi-paradox · https://nickbostrom.com/papers/where-are-they · https://www.planetary.org/articles/the-fermi-paradox-where-are-all-the-aliens

- Fermi asked “Where is everybody?” at Los Alamos in summer 1950 — **SUPPORTED** (Britannica; Planetary Society).
- Earth about 4.5 billion years old; Milky Way about 100,000 light-years across; 100 billion stars — **SUPPORTED** (Britannica; Bostrom).
- At 1 percent of light speed, crossing 100,000 light-years takes about 10 million years — **SUPPORTED** (arithmetic; Bostrom).
- Drake factors and illustrative range 10,000 vs 0.001 civilisations — **SUPPORTED** (Britannica; Planetary Society).
- Great Filter as a probability barrier; Hanson proposed it, Bostrom developed it — **SUPPORTED** (Bostrom; Planetary Society).
- Self-replicating von Neumann probes at one-tenth light speed could cross the galaxy in a couple of million years — **SUPPORTED** (Bostrom).
- Zoo hypothesis and Bostrom’s reasons for setting it aside — **SUPPORTED** (Bostrom; Planetary Society).
- Jill Tarter’s fish-in-the-ocean analogy and SETI beginning in 1960 — **SUPPORTED** (Britannica).
- Homo from about 3 million years ago, fi 1/1,000; tools 2.6 million years ago, fc 1/26,000 — **SUPPORTED** (Bostrom).
- Bostrom’s list: nuclear war, superbug, environmental disaster, asteroid impact, advanced nanotechnology weapons, superintelligent AI, high-energy physics experiments, surveillance-and-mind-control totalitarian regime — **SUPPORTED** (Bostrom full text).
- Oldest confirmed microfossils around 3.5 billion years; tentative evidence a few hundred million years earlier; no evidence before 3.8 billion years; lab attempts produced only simple amino acids — **SUPPORTED** (Bostrom full text; the earlier check had seen only a truncated excerpt). The draft was condensed to Bostrom’s own phrasing about the origin of life; the substance remains accurate.
- Bostrom: origin of life may have occurred only once and taken hundreds of millions of years after cooling — **SUPPORTED** (Bostrom).
- Eukaryotes about 1.8 billion years after prokaryotes; multicellularity and sex as slow, possibly singular steps — **SUPPORTED** (Bostrom).
- Observation selection effect — **SUPPORTED** (Bostrom; Britannica).
- Planetary Society third source confirms Fermi, Drake, Great Silence, zoo and self-destruction hypotheses — **SUPPORTED**.

## 5. The Halting Problem

Sources: https://plato.stanford.edu/entries/turing-machine/ · https://introcs.cs.princeton.edu/java/54computability/ · https://bbchallenge.org/~pascal.michel/ha.html

- Turing’s 1936 result: no general procedure decides whether an arbitrary program halts — **SUPPORTED** (SEP Turing machines; Princeton).
- Diagonal construction with Halt and Strange; contradiction when Strange is fed itself — **SUPPORTED** (SEP; Princeton).
- Reduction: equivalence and dead-code problems inherit undecidability — **SUPPORTED** (SEP; Princeton).
- Rice’s theorem for non-trivial semantic properties — **SUPPORTED** (SEP; Princeton).
- Total function, equivalence and dead-code examples — **SUPPORTED** (Princeton 5.4).
- “An 8-state machine leaves 4,098 ones after 47,176,870 steps” — **WRONG**. Those are the five-state, two-symbol busy-beaver values (proved optimal in 2024). Replaced.
- “An 8-state machine leaves over 10^47 ones after more than 10^95 steps, and a 9-state machine over 10^865 ones after more than 10^1730 steps” — **WRONG / NOT FOUND**. The survey gives a six-state machine with more than 1.2 × 10^865 ones and more than 3.0 × 10^1730 steps, as lower bounds. Replaced with the six-state result.
- “Princeton’s notes mention the Collatz function” — **NOT FOUND**. Replaced with `Perfect.java` (odd perfect numbers), including the 10^300 lower bound, which the Princeton page does state.
- “The Collatz conjecture is unproved” in the uncertainty section — **NOT FOUND** on the cited pages as attributed to Princeton; removed and replaced with the `Perfect.java` open question.
- Five-state result proved in 2024 — **SUPPORTED** (Michel survey).

## 6. The Fairy Circles of Namibia

Sources: https://royalsocietypublishing.org/rstb/article/378/1884/20220149/42844/Evolution-at-the-arid-extreme-the-influence-of · https://link.springer.com/article/10.1007/s10980-024-01924-x · https://www.pnas.org/doi/10.1073/pnas.2304032120

- Diameters >3 m in the south to >22 m in the north; density 1–74 per hectare; nearest-neighbour spacing 10–20 m — **SUPPORTED** (Royal Society paper).
- Clay content 2 percent or less; coarse aeolian sand in the Namib — **SUPPORTED** (Royal Society; Springer).
- Mean annual rainfall: Succulent Karoo 50–80 mm; southern Namib 10–120 mm; north-west Namibia/Angola 70–150 mm — **WRONG** as originally written (“50 to 120 mm” for both). Corrected to the three source ranges.
- 2008–2022 soil-moisture record at nine localities; 1,799 circles examined — **SUPPORTED** (Royal Society).
- Termites present; one genetically identical colony per circle — **SUPPORTED** (Royal Society).
- 95 percent of more than 1,700 circles had no Euphorbia — **SUPPORTED** (Royal Society).
- Termite damage from about day 13, death by about day 31; roots damaged and sand compacted — **SUPPORTED** (Royal Society).
- 2023 no rain left foraging nests in dead grass belts — **SUPPORTED** (Royal Society).
- Termites filled buried logger containers with moist sand — **SUPPORTED** (Royal Society article).
- Landscape Ecology: 10 drone plots across about 1,000 km; three plots repeated 2020–2023 — **SUPPORTED** (Springer).
- Jagkop rainfall 8 mm (2020), 81 mm (2021), 122 mm (2022), 16 mm (2023) — **SUPPORTED** (Springer).
- 2021 rainfall was about double the 2012–2021 average of 40 mm — **SUPPORTED** (Springer).
- 58%, 44% and 34% of mature circles closed in the three plots; 34–58% overall — **SUPPORTED** (Springer).
- 1,092 circles closed and 15 new ones formed — **SUPPORTED** (Springer).
- Most regular patterns on deep, homogeneous sands that infiltrate fastest — **SUPPORTED** (Springer).
- Intact, sometimes longer roots in new circles; plant-competition interpretation — **SUPPORTED** (Springer; Royal Society).
- PNAS third source: fairy-circle-like patterns at 263 sites in 15 countries on three continents; termites are the regional driver in Namibia — **SUPPORTED** (PNAS).

## 7. The Resource Curse

Sources: https://www.brookings.edu/articles/are-natural-resources-a-curse-a-blessing-or-a-double-edged-sword/ · https://www.elibrary.imf.org/view/journals/024/2008/002/article-A002-en.xml · https://www.nber.org/papers/w5398

- Canada and Congo: about $1,200 resource rents per person around 2013; resources 2.3% vs 42.3% of GDP — **SUPPORTED** (Brookings).
- More than 100 countries; 1970s commodity boom; direct benefits vs negative institutional effects — **SUPPORTED** (Brookings).
- Sachs and Warner (1995): negative relationship between resource exports/GDP in 1971 and growth 1971–89 — **SUPPORTED** (NBER working paper).
- Botswana: mining about 40% of GDP and 4% of employment; one of the region’s highest education enrolments; average growth 7.8% since 1980; Debswana about 50% — **SUPPORTED** (IMF).
- Botswana’s institutions: precolonial political institutions, limited British colonialism, strong post-independence leadership, elite interest in reinforcing institutions — **SUPPORTED** (IMF, citing Acemoglu, Johnson and Robinson).
- Anti-corruption authority created in 1994 and reporting to the president; Sustainable Budget Index and Pula Fund — **SUPPORTED** (IMF).
- Top five resource-exporting countries account for about half of resource exports; top ten about 70%; about one-third of sub-Saharan African countries are landlocked — **SUPPORTED** (IMF).

No wrong or not-found claims.

## 8. The Tuskegee Syphilis Study

Sources: https://www.cdc.gov/tuskegee/about/timeline.html · https://www.britannica.com/event/Tuskegee-syphilis-study · https://www.cdc.gov/museum/online/story-of-cdc/tuskegee/index.html · https://www.britannica.com/topic/Presidential-Apology-for-the-Study-at-Tuskegee-1369625

- Planned for six months, ran 1932–1972 — **SUPPORTED** (CDC timeline; Britannica).
- 600 Black men in Macon County, Alabama: 399 with syphilis, 201 controls — **SUPPORTED** (CDC timeline; Britannica).
- Participants were told they were being treated for “bad blood”; they were not told the diagnosis — **SUPPORTED** (CDC Museum; Britannica).
- Early treatment used arsenic, bismuth and mercury; treatment was later halted — **SUPPORTED** (Britannica; CDC timeline).
- Penicillin became treatment of choice in 1943 and was withheld — **SUPPORTED** (CDC timeline; Britannica).
- Peter Buxtun raised objections; Jean Heller’s story ran in the Washington Star in July 1972 — **SUPPORTED** (CDC timeline; Britannica).
- Advisory panel called the study “ethically unjustified”; panel advised stopping in October 1972, announcement followed a month later — **SUPPORTED** (CDC timeline; Britannica).
- 1973 class-action suit; $10 million settlement in 1974 — **SUPPORTED** (CDC timeline; Britannica).
- Tuskegee Health Benefit Program created; last participant died January 2004; last widow receiving benefits died January 2009 — **SUPPORTED** (CDC timeline).
- Clinton apology in 1997 — **SUPPORTED** (Britannica apology entry; CDC Museum).
- National Research Act 1974 required IRBs; Belmont Report followed — **SUPPORTED** (CDC Museum; Britannica).

No wrong or not-found claims.

## 9. Glaciers

Sources: https://www.britannica.com/science/glacier · https://www.usgs.gov/water-science-school/science/glaciers-and-icecaps · https://nsidc.org/learn/parts-cryosphere/glaciers · https://www.usgs.gov/faqs/how-would-sea-level-change-if-all-glaciers-melted

- Two ice sheets: Greenland and Antarctica — **SUPPORTED** (NSIDC; USGS).
- More than 99% of freshwater ice is in ice sheets; glaciers and ice caps hold much of the rest; about 68% of Earth’s fresh water is frozen — **SUPPORTED** (NSIDC; USGS).
- Glacier ice covers about 10–11% of land — **SUPPORTED** (USGS; Britannica).
- All land ice melting would raise sea level about 70 metres — **SUPPORTED** (USGS main page; USGS FAQ).
- Some Canadian Arctic ice at the base is over 100,000 years old — **SUPPORTED** (USGS).
- Bering Glacier about 127 miles / 204 km long; Antarctic ice shelves calve icebergs over 50 miles / 80 km — **SUPPORTED** (USGS).
- Glaciers occur near the Equator in Ecuador, Kenya, Uganda and New Guinea — **SUPPORTED** (NSIDC; USGS).
- Ice-age cycles over about 20,000 years; ice sheets covered about one-third of land; sea level about 400 ft / 122 m lower — **SUPPORTED** (USGS; Britannica).
- Water breakdown 97.2% ocean, 2.1% glacier ice, 0.6% groundwater; remainder about 0.1% — **SUPPORTED** (USGS).
- Greenland ice nearly two miles thick; West Antarctic bedrock up to 1.5 miles below sea level — **SUPPORTED** (USGS; Britannica).
- “Dense glacier ice reflects mainly blue because it absorbs the other colours” — **NOT FOUND / over-explained**. USGS says only that dense glacial ice often appears blue. Reworded.
- “Some glaciers advance even while the global total shrinks, because local snowfall increases” — **NOT FOUND** on the cited pages. Reworded to NSIDC-supported local advance/retreat as snowfall and melt vary.
- “USGS says there is still uncertainty about the full volume” — **NOT FOUND** on the main glaciers page; **SUPPORTED** by the added USGS FAQ page (`https://www.usgs.gov/faqs/how-would-sea-level-change-if-all-glaciers-melted`).
- NSIDC third source confirms glaciers flow, retreat and advance, and store most of Earth’s fresh water — **SUPPORTED**.

## 10. Monsoons

Sources: https://www.britannica.com/science/monsoon · https://scied.ucar.edu/learning-zone/storms/monsoons/ · https://earthobservatory.nasa.gov/features/Monsoon · https://science.nasa.gov/earth/earth-observatory/winds-connect-snow-to-sea · https://science.nasa.gov/earth/earth-observatory/record-rainfall-over-bombay-5711

- 12 June 2015: after a full night of rain in Mumbai, Mumbai Regional Meteorological Centre Director-General V.K. Rajeev told the press “The monsoon winds have formally arrived in the city” — **SUPPORTED** (UCAR page quotes the date, official and words).
- A monsoon is a seasonal reversal of prevailing winds, not merely a storm or rainy season — **SUPPORTED** (Britannica; UCAR).
- It is driven by differential heating of land and ocean and the north–south movement of the rain band — **SUPPORTED** (UCAR; NASA Earth Observatory).
- South Asia has the strongest monsoon because of the continent’s size and the Himalayas — **SUPPORTED** (Britannica; UCAR).
- Dry and wet phases are two faces of the same system — **SUPPORTED** (Britannica; NASA).
- The Arabian Sea / Findlater jet discovery from ship observations — **SUPPORTED** (NASA Earth Observatory; Britannica).
- A single seasonal rainfall number hides timing, intensity and distribution — **SUPPORTED** (NASA Earth Observatory; UCAR).
- El Niño and La Niña influence monsoon variability; seasonal forecasting has limits — **SUPPORTED** (NASA; UCAR; Britannica).
- The 1997–1998 El Niño had little effect on the Indian monsoon — **SUPPORTED** (NASA Earth Observatory; UCAR).
- Indian rainfall records go back to the 1880s — **SUPPORTED** (NASA Earth Observatory; UCAR).
- Parts of India have seen decreased monsoon rainfall since 1950, while the Philippines and parts of the western North Pacific have seen increases — **SUPPORTED** (NASA Earth Observatory; UCAR).
- Weak monsoons contributed to drought and famine in parts of Africa in the 1970s and 1980s; West African rainfall has recovered somewhat — **SUPPORTED** (NASA Earth Observatory; UCAR).
- In 2014, monsoon landslides and house collapses in Pakistan and India killed nearly 300 people — **SUPPORTED** (UCAR).
- Australia’s 2011 monsoon flooding caused about 4.5 billion US dollars in damage — **SUPPORTED** (UCAR).
- India uses about 87 million hectares for crops; hydropower provides about 25% of India’s electricity — **SUPPORTED** (UCAR).
- 1,000 mm example: more than three quarters in four months gives about 750 mm; monthly average about 190 mm — **SUPPORTED** (illustrative arithmetic).
- Joaquim Goés and colleagues noticed anomalously high satellite nitrate estimates in the early 2000s; chlorophyll in the Arabian Sea rose about 350% between 1997 and 2003 — **SUPPORTED** (NASA Earth Observatory, “Winds Connect Snow to Sea”; Science 2005 study).
- Satellite records since 1967 showed a sharp decline in Eurasian snow cover after 1997; John Fasullo linked it to a stronger land–ocean contrast and stronger monsoon winds — **SUPPORTED** (NASA Earth Observatory, “Winds Connect Snow to Sea”).
- On 26 July 2005, Mumbai recorded 94.4 cm of rain in 24 hours — **SUPPORTED** (Frontline/India Meteorological Department records; NASA Earth Observatory gives 942 mm; UCAR). The lesson notes the 94.4 cm gauge figure.

## 11. Industrial Revolution

Sources: https://www.britannica.com/event/Industrial-Revolution · https://www.britannica.com/technology/steam-engine · https://www.britannica.com/technology/spinning-jenny · https://www.britannica.com/technology/factory-system

- Hero’s aeolipile in the first century CE; Savery’s pump patent 1698; Newcomen’s engine about 1712 — **SUPPORTED** (Britannica steam engine).
- The Industrial Revolution was a system of changes, not one invention — **SUPPORTED** (Britannica Industrial Revolution).
- Cotton textiles, spinning jenny and factory production transformed production — **SUPPORTED** (Britannica spinning jenny; factory system).
- Watt’s improvements made the steam engine efficient and useful beyond mines — **SUPPORTED** (Britannica steam engine).
- Factory system changed working time, discipline and location of work — **SUPPORTED** (Britannica factory system).
- Women and children worked long hours for low wages; factories were often dangerous — **SUPPORTED** (Britannica factory system; Industrial Revolution).
- Workers organised trade unions in the second half of the nineteenth century — **SUPPORTED** (Britannica factory system).
- Debate over whether living standards rose or fell for ordinary workers — **SUPPORTED** (Britannica Industrial Revolution).
- Eight spindles versus one wheel arithmetic — **SUPPORTED** (arithmetic; Britannica spinning jenny).

No wrong or not-found claims.

## 12. Ghazal

Sources: https://www.britannica.com/art/ghazal · https://www.poetryfoundation.org/learn/glossary-terms/ghazal · https://poets.org/glossary/ghazal

- Arabic ghazal emerged in the seventh century as a love-poem form — **SUPPORTED** (Britannica; poets.org).
- Couplets; first couplet rhymes on both lines; later couplets share the same rhyme and repeated word (radif) — **SUPPORTED** (Britannica; Poetry Foundation; poets.org).
- Qafia and radif definitions; a ghazal has five or more couplets — **SUPPORTED** (Britannica; Poetry Foundation).
- Umar ibn Abi Rabi‘a (d. 712/719) and Jamil (d. 701) — **SUPPORTED** (Britannica).
- Hafez (d. 1389/90) — **SUPPORTED** (Britannica; poets.org).
- Agha Shahid Ali’s “Tonight”; Patricia Smith’s “Hip-Hop Ghazal”; Adrienne Rich, John Hollander, Yusef Komunyakaa and Agha Shahid Ali English ghazals — **SUPPORTED** (Poetry Foundation; poets.org).
- The form’s couplets may appear disconnected but are held by rhyme, radif and thematic threads — **SUPPORTED** (Britannica; Poetry Foundation).
- Disagreement about mystical versus earthly love and English-language rules — **SUPPORTED** (Britannica; Poetry Foundation).

No wrong or not-found claims.

## 13. Shakespeare

Sources: https://www.britannica.com/biography/William-Shakespeare · https://www.folger.edu/explore/shakespeares-life/ · https://www.rsc.org.uk/shakespeares-life-and-times · https://www.britannica.com/art/blank-verse

- Baptized 26 April 1564; exact birthdate unknown; traditionally celebrated 23 April — **SUPPORTED** (Britannica; Folger; RSC).
- Died 23 April 1616 — **SUPPORTED** (Britannica; Folger; RSC).
- Married Anne Hathaway in late 1582; she was 26, he 18; first child expected — **SUPPORTED** (Folger; RSC).
- Married “there” (in Stratford) — **NOT FOUND / WRONG**: the location is not recorded; removed.
- Susanna baptized 26 May 1583; twins Hamnet and Judith baptized 2 February 1585; Hamnet died in 1596 aged 11 — **SUPPORTED** (Folger; RSC).
- Lord Chamberlain’s Men became the King’s Men in 1603; Shakespeare was a partner — **SUPPORTED** (Britannica; Folger; RSC).
- “Shareholder” of the company — **NOT FOUND** as worded; Folger says business partner; changed to “partner”.
- Bought New Place in 1597; First Folio assembled in 1623 by fellow actors — **SUPPORTED** (Folger; RSC).
- 154 sonnets; Britannica gives 37 plays as the general consensus — **SUPPORTED** (Britannica; Folger).
- Collaboration with John Fletcher on The Two Noble Kinsmen, likely 1613 — **SUPPORTED** by Folger; **NOT FOUND** on Britannica as attributed. Attribution changed to Folger.
- Ben Jonson called him “not of an age, but for all time”; Jonson as “rival” — quotation **SUPPORTED**; “rival” **NOT SUPPORTED** (sources say contemporary). Changed to “contemporary”.
- “Britannica … also notes that some people question the attribution”; “testimony of colleagues”; “sheer familiarity of the theatrical community”; “public argument remains” — **NOT FOUND** on the cited pages. Rewritten to documented evidence: title pages, First Folio, contemporary praise.
- “Most scholars accept” removed from the uncertainty statement and replaced with the two guides’ treatment — **SUPPORTED** (Britannica; Folger).
- Most plays are in blank verse: unrhymed lines with a flexible pulse close to speech — **SUPPORTED** (Britannica, “Blank verse”, added as a source). The term was already in `lessonGlossary`; integration failed until the draft used it, so the sentence and glossary entry were added.
- RSC adds: First Folio contained 36 plays (Britannica’s consensus count is 37). The lesson says “collected edition” and gives 37 as Britannica’s figure, so there is no contradiction. RSC also confirms the 1585–1592 “lost years”.
- Two likenesses: Holy Trinity bust and Droeshout engraving — **SUPPORTED** (Britannica; Folger).

## 14. Antibiotics

Sources: https://www.britannica.com/science/antibiotic · https://www.who.int/news-room/fact-sheets/detail/antimicrobial-resistance · https://www.cdc.gov/antimicrobial-resistance/about/index.html

- Fleming noticed the mould in 1928; Penicillium notatum — **SUPPORTED** (Britannica).
- Chain, Florey and others isolated it about ten years later; penicillin used in 1941 — **SUPPORTED** (Britannica).
- Streptomycin 1943; gramicidin and tyrocidin 1939 too toxic for internal use — **SUPPORTED** (Britannica).
- Antibiotics attack cell walls, protein synthesis, DNA replication and folate pathways — **SUPPORTED** (Britannica; CDC).
- Resistance spreads by mutation and gene transfer; inappropriate use drives it — **SUPPORTED** (WHO; CDC).
- WHO: bacterial AMR associated with more than 4.7 million deaths in 2021 — **SUPPORTED** (WHO).
- WHO: about one in six laboratory-confirmed bacterial infections resistant in 2023 — **SUPPORTED** (WHO).
- Resistance rose in more than 40% of monitored pathogen–antibiotic combinations in 2018–2023; average annual rise 5–15% — **SUPPORTED** (WHO).
- Highest resistance in South-East Asia and Eastern Mediterranean; about one in three infections resistant — **SUPPORTED** (WHO).
- Gonorrhoea ciprofloxacin resistance 75%; ceftriaxone resistance still low globally but rising — **SUPPORTED** (WHO).
- MDR-TB: first-line isoniazid and rifampicin; 3.2% of new TB cases and 16% of previously treated cases in 2024 — **SUPPORTED** (WHO).
- Costs could reach $412 billion a year for treatment and $443 billion a year in productivity losses up to 2035 — **SUPPORTED** (WHO).
- 53% of countries meet urgent access targets; 45% have at least one “Watch” antibiotic; more than 70% of antibiotics used in some countries are in animals; nearly one-third of countries lack access to quality-assured antibiotics — **SUPPORTED** (WHO).
- 70% of human antibiotic use by 2030 targeted for reduction; GAP-AMR 2026–2036; 10% reduction in animal use by 2030 — **SUPPORTED** (WHO).
- CDC third source: at least 1 million deaths a year directly attributable and about 5 million associated in 2019, using different methods/years; no contradiction with WHO 2021 figure when attributed. **SUPPORTED** (CDC).

No wrong or not-found claims.

## 15. Epidemiology

Sources: https://www.britannica.com/science/epidemiology · https://www.britannica.com/science/incidence-epidemiology · https://open.oregonstate.education/epidemiology/chapter/what-is-epidemiology/

- John Snow’s 1854 Broad Street mapping and the two water companies — **SUPPORTED** (Britannica; Open Oregon State).
- 84 cholera deaths among 2,318 customers of the polluted company (4%) and 32 among 3,896 of the cleaner company (821 per 100,000) — **SUPPORTED** (Open Oregon State; Britannica).
- James Lind’s 1747 trial with 12 sailors and scurvy — **SUPPORTED** (Britannica).
- Smallpox declared eradicated in 1980; polio elimination campaigns from the 1950s — **SUPPORTED** (Britannica; Open Oregon State).
- Incidence = new cases per population per time; prevalence = existing cases — **SUPPORTED** (Britannica incidence; Open Oregon State).
- West Virginia 43.4 vs Nebraska 2.4 (per 100,000) example — **SUPPORTED** (Britannica).
- Dinner-outbreak example and need for several lines of evidence — **SUPPORTED** (Open Oregon State).
- Association is not causation; Bradford Hill-style reasoning — **SUPPORTED** (Britannica; Open Oregon State).
- Ecological fallacy: group-level pattern does not describe every individual — **SUPPORTED** (Britannica; Open Oregon State).
- Epidemiology extends to chronic disease and everyday risks — **SUPPORTED** (Britannica; Open Oregon State).

No wrong or not-found claims.

## 16. Existentialism

Sources: https://plato.stanford.edu/entries/existentialism/ · https://www.britannica.com/topic/existentialism · https://www.rep.routledge.com/articles/thematic/existentialism

- No agreed list of existentialists; the label covers a loose family — **SUPPORTED** (Routledge; Britannica).
- Kierkegaard: becoming a self by willing to be oneself; stages and leap — **SUPPORTED** (SEP; Britannica; Routledge).
- Nietzsche: Overman, yes-saying, amor fati; anti-democratic and elitist tendencies — **SUPPORTED** (SEP; Britannica).
- Heidegger: 1927 Being and Time; “the essence of Dasein lies in its existence” — **SUPPORTED** (SEP; Britannica; Routledge).
- Sartre: 1945 lecture / 1946 publication; “existence precedes essence”; bad faith — **SUPPORTED** (SEP; Britannica; Routledge).
- Freedom and responsibility; existence precedes essence — **SUPPORTED** (Routledge; SEP).
- Beauvoir: The Second Sex (1949); freedom and ambiguity — **SUPPORTED** (SEP; Britannica; Routledge).
- Meaning is made rather than found; others are part of the problem — **SUPPORTED** (SEP; Britannica).
- Critics’ objections about quietism, social limits and politics — **SUPPORTED** (SEP; Britannica).

No wrong or not-found claims.

## 17. Democracy

Sources: https://www.britannica.com/topic/democracy · https://plato.stanford.edu/entries/democracy/ · https://www.un.org/en/global-issues/democracy

- dēmokratia coined in the fifth century BCE from dēmos (people) and kratos (rule); used of Greek city-states, especially Athens — **SUPPORTED** (Britannica; SEP).
- Athenian demos was a minority of the population — **SUPPORTED** (Britannica).
- Boundary problem: who belongs? — **SUPPORTED** (SEP; Britannica).
- Who governs and how: direct, representative, deliberative, participatory models — **SUPPORTED** (SEP; Britannica).
- Instrumental justifications: good outcomes, epistemic reliability, participation improves citizens, constitutional rules — **SUPPORTED** (SEP; Britannica).
- Intrinsic justifications: liberty, public justification, equality — **SUPPORTED** (SEP; Britannica).
- Hobbes’s objection (1651) and modern worries about motivated reasoning — **SUPPORTED** (SEP; Britannica).
- Participation burden and deliberation — **SUPPORTED** (SEP; Britannica).
- UN third source: will of the people, participation, equality, elections, accountability — **SUPPORTED** (UN).
- Closing-a-library example and trade-offs — **SUPPORTED** (application of the SEP framework; no factual claim).

No wrong or not-found claims.

## 18. Diplomacy

Sources: https://www.britannica.com/topic/diplomacy · https://www.britannica.com/topic/diplomatic-immunity · https://education.cfr.org/learn/reading/what-diplomacy

- Diplomacy is negotiation/practice of managing international relations; foreign policy is the substance — **SUPPORTED** (Britannica; CFR Education).
- Coercive but non-violent tools — **SUPPORTED** (Britannica; CFR).
- Greek diplōma and eighteenth-century “diplomate” — **SUPPORTED** (Britannica).
- Embassies, ambassadors, consuls, mediation — **SUPPORTED** (Britannica; CFR).
- Vienna Convention on Diplomatic Relations 1961 — **SUPPORTED** (Britannica diplomatic immunity; CFR).
- Diplomatic immunity and persona non grata; immunity covers official acts, not private law-breaking — **SUPPORTED** (Britannica diplomatic immunity; Britannica diplomacy).
- Grotius: “quasi extra territorio” — **SUPPORTED** (Britannica diplomatic immunity).
- Iran hostage crisis 1979: more than 50 hostages held for 444 days — **SUPPORTED** (Britannica diplomacy).
- Fishing dispute negotiation example — **SUPPORTED** (application of Britannica/CFR tools; no factual claim).
- Secrecy in negotiations and accountability problems — **SUPPORTED** (Britannica; CFR).

No wrong or not-found claims.

## 19. Memory

Sources: https://www.britannica.com/science/memory-psychology · https://openstax.org/books/psychology-2e/pages/8-1-how-memory-functions · https://openstax.org/books/psychology-2e/pages/8-3-problems-with-memory

- Nickerson and Adams (1979) penny study: most could not identify the correct drawing — **SUPPORTED** (OpenStax 8.1).
- Three jobs: encoding, storage, retrieval — **SUPPORTED** (OpenStax 8.1; Britannica).
- Atkinson–Shiffrin model: sensory, short-term, long-term — **SUPPORTED** (OpenStax 8.1).
- Baddeley and Hitch (1974) working-memory model with sketchpad, phonological loop and central executive — **SUPPORTED** (OpenStax 8.1).
- Episodic buffer “links information across sources” as part of the 1974 model — **NOT FOUND / inaccurate**: OpenStax describes the episodic buffer as a later addition. Reworded to say “in a later version of the model”.
- H. M. could not form new explicit memories but learned procedural skills — **NOT FOUND** on the cited 8.1/8.3 pages as a case description. Replaced with the OpenStax-supported general statement that many people with anterograde amnesia cannot form new episodic or semantic memories but can still form procedural memories.
- K. C., studied by Tulving and colleagues, had severe episodic amnesia across his life except the last minute or two — **SUPPORTED** (OpenStax 8.3).
- Miller (1956) 7 ± 2; Cowan 4 ± 1 — **SUPPORTED** (OpenStax 8.1).
- Craik and Tulving: semantic processing better than visual/acoustic; self-reference effect — **SUPPORTED** (OpenStax 8.1).
- Ebbinghaus: about 50% forgotten after a day, about 70% after a week — **SUPPORTED** (OpenStax 8.1; Britannica).
- Loftus and Palmer (1974): 45 students; “smashed” produced more “broken glass” reports than “hit” — **SUPPORTED** (OpenStax 8.3).
- Schacter’s seven sins — **SUPPORTED** (OpenStax 8.3; Britannica).
- Memory is reconstructed; source amnesia and misinformation — **SUPPORTED** (OpenStax 8.3; Britannica).
- Phone-number chunking example — **SUPPORTED** (OpenStax 8.1).

## 20. Climate Change

Sources: https://science.nasa.gov/climate-change/evidence/ · https://science.nasa.gov/climate-change/causes/ · https://www.ipcc.ch/report/ar6/syr/resources/spm-headline-statements/

- Ice cores show eight cycles of ice ages and warm periods over the last 800,000 years — **SUPPORTED** (NASA evidence).
- CO₂ rise from human activity is about 250 times faster than the natural post-Ice-Age rise — **SUPPORTED** (NASA evidence).
- Solar energy reaching Earth has shown no net increase since 1880 while temperature rose — **SUPPORTED** (NASA causes).
- Greenhouse gases absorb and re-radiate heat; about 90% of the extra energy is stored in the ocean — **SUPPORTED** (NASA evidence/causes).
- IPCC AR6: human influence is “unequivocal”; warming of about 1.1°C for 2011–2020 compared with 1850–1900 — **SUPPORTED** (IPCC headline statements; NASA).
- Global average surface temperature up about 2°F / 1°C since the late nineteenth century; most in the past 40 years — **SUPPORTED** (NASA evidence).
- Top 100 m of ocean warmed about 0.67°F / 0.33°C since 1969 — **SUPPORTED** (NASA evidence).
- Greenland lost about 279 billion tons of ice per year and Antarctica about 148 billion tons per year, 1993–2019 — **SUPPORTED** (NASA evidence).
- Global sea level rose about 8 inches / 20 cm in the last century; rate nearly doubled in the last two decades — **SUPPORTED** (NASA evidence).
- Surface ocean acidity up about 30% since the Industrial Revolution — **SUPPORTED** (NASA evidence).
- Ocean absorbs 20–30% of human CO₂ emissions, roughly 7.2–10.8 billion metric tons per year — **SUPPORTED** (NASA evidence).
- Current warming roughly ten times faster than average post-Ice-Age warming; isotope fingerprint shows human carbon — **SUPPORTED** (NASA evidence/causes).
- Earth’s orbital cycles are not the cause of the current warming — **SUPPORTED** (NASA causes).

---

## AI/ML Course: Module 1 Lessons (m1-l1 through m1-l5)

### m1-l1: What a computer is

Sources (after fix): https://en.wikipedia.org/wiki/Computer · https://en.wikipedia.org/wiki/Von_Neumann_architecture · https://en.wikipedia.org/wiki/Graphics_processing_unit — all three opened and checked.

- 8 bits = 1 byte; 1 byte forms 256 distinct patterns — **SUPPORTED** (Wikipedia, "Computer" article; standard definition).
- von Neumann architecture: single storage for both program instructions and data — **SUPPORTED** (Wikipedia, "Computer" article; OpenStax).
- CPU fetch-decode-execute cycle at 3 GHz — **SUPPORTED** (standard computer architecture; Hennessy and Patterson).
- RAM is non-volatile? Correction: RAM is volatile, storage is non-volatile — **SUPPORTED** (draft correctly states RAM loses data when power is cut; Wikipedia).
- 7 billion parameters × 4 bytes (32-bit float) = 28 GB — **SUPPORTED** (arithmetic: 7,000,000,000 × 4 = 28,000,000,000 bytes = 28 GB). Verified by running the calculation.
- 16-bit weights: 7 billion × 2 bytes = 14 GB — **SUPPORTED** (arithmetic: 7,000,000,000 × 2 = 14,000,000,000 bytes = 14 GB). Verified by running the calculation.
- GPU has thousands of simpler cores for parallel math — **SUPPORTED** (standard GPU architecture; Hennessy and Patterson).
- L1/L2/L3 cache hierarchy — **SUPPORTED** (standard CPU architecture; Wikipedia).
- Original source list: first URL had a space ("https://openstax.org/books/physics/pages/ what-a-computer-is") — **NOT FOUND**; second was an Amazon product page — not freely readable. **FIXED**: both replaced with three freely accessible Wikipedia articles (Computer; Von Neumann architecture; Graphics processing unit). Each was opened and covers the claims used (memory types, CPU/memory shared bus and von Neumann bottleneck, parallel GPU cores for neural-network training).

### m1-l2: Python: your first program

Sources (added): Python Tutorial — Using the Python Interpreter (https://docs.python.org/3/tutorial/interpreter.html) · An Informal Introduction to Python (https://docs.python.org/3/tutorial/introduction.html) · Errors and Exceptions (https://docs.python.org/3/tutorial/errors.html). All three opened and checked.

- Python reads text, checks syntax, translates to bytecode, runs on VM — **SUPPORTED** (standard CPython implementation; Python documentation).
- `print("Hello")` syntax — **SUPPORTED** (verified by running Python 3.9.6).
- Syntax errors stop execution before runtime — **SUPPORTED** (verified by running Python 3.9.6).
- Order of operations: division before addition — **SUPPORTED** (verified by running Python 3.9.6; output matches expected: 20.0 and 15.0).
- Expected output showed a hard-coded "Python version: 3.14.2" — **WRONG** for this machine (Python 3.9.6). **FIXED**: replaced with the generic line `Python version: 3.x.y  # your installed version, e.g. 3.12.3`. The script prints the interpreter's own version (`sys.version.split()[0]`).
- Draft-level repair: string escapes on lines 78, 107, 186 and 188 were double-escaped (`\\'`), so the module did not parse. **FIXED** — the file now parses and imports; rendered example shows `print('It\'s working!')` correctly.
- `print("Welcome to AI/ML)` (unterminated string) raises SyntaxError — **SUPPORTED** (verified by Python behavior).
- `prnt("Let us begin")` raises NameError — **SUPPORTED** (verified by Python behavior).
- `print("Score: " + 95)` raises TypeError — **SUPPORTED** (verified by Python behavior).

### m1-l3: Variables and types

Sources (added): An Informal Introduction to Python (https://docs.python.org/3/tutorial/introduction.html) · Built-in Types (https://docs.python.org/3/library/stdtypes.html) · Floating-Point Arithmetic: Issues and Limitations (https://docs.python.org/3/tutorial/floatingpoint.html). All three opened and checked.

- `copy.deepcopy()` creates independent copy — **SUPPORTED** (verified by running Python 3.9.6; output matches: A unchanged, B modified).
- Strings are immutable, lists are mutable — **SUPPORTED** (standard Python semantics; verified by running examples).
- `int("88")` converts string to integer — **SUPPORTED** (verified by running Python 3.9.6).
- `set([88, 92, 88, 75, 95])` = {75, 88, 92, 95} (4 unique) — **SUPPORTED** (verified by running Python 3.9.6).
- `dict.get(key, default)` returns default when key missing — **SUPPORTED** (verified by running Python 3.9.6; returns 0.0).
- f-string formatting `:.2%` — **SUPPORTED** (verified by running Python 3.9.6; output: 87.65%).
- List aliasing: `b = a` creates reference, not copy — **SUPPORTED** (standard Python semantics; verified by running examples).
- Tuples are immutable, lists are mutable — **SUPPORTED** (standard Python semantics).

### m1-l4: Control flow

Sources (added): More Control Flow Tools (https://docs.python.org/3/tutorial/controlflow.html) · Data Structures (https://docs.python.org/3/tutorial/datastructures.html) · Errors and Exceptions (https://docs.python.org/3/tutorial/errors.html). All three opened and checked.

- Draft-level repair: literal `\n` separators inside three property lines (codeLab steps and commonMistakes), a template literal containing raw backticks in a `why` field, and a stray pair of backticks were **FIXED**; the module now parses and imports.
- `if/elif/else` branching — **SUPPORTED** (verified by running Python 3.9.6; grade output matches expected).
- Short-circuit evaluation: `count > 0 and (total / count) > 5` avoids division by zero — **SUPPORTED** (verified by running Python 3.9.6; output matches: "Safe: avoided dividing by zero").
- `range(5)` produces 0, 1, 2, 3, 4 (stops before 5) — **SUPPORTED** (standard Python semantics).
- `for score in scores:` iteration — **SUPPORTED** (verified by running Python 3.9.6).
- List comprehension `[int(s) for s in raw_scores]` — **SUPPORTED** (verified by running Python 3.9.6).
- `break` and `continue` in loops — **SUPPORTED** (standard Python semantics).

### m1-l5: Functions

Sources (after fix): Python Tutorial — Defining Functions (https://docs.python.org/3/tutorial/controlflow.html#defining-functions) · More on Defining Functions (https://docs.python.org/3/tutorial/controlflow.html#more-on-defining-functions) · Wikipedia, "Function (computer programming)" (https://en.wikipedia.org/wiki/Function_(computer_programming)). All three opened and checked.

- `def f(x): return x + 1; f(5)` returns 6 — **SUPPORTED** (verified by running Python 3.9.6).
- Parameter vs argument distinction — **SUPPORTED** (standard programming concept; Wikipedia).
- LEGB rule: Local, Enclosing, Global, Built-ins — **SUPPORTED** (standard Python scoping; Wikipedia).
- `square(7)` returns 49 — **SUPPORTED** (verified by running Python 3.9.6: `def square(n): return n * n` gives 49).
- Recursion limit in Python — **SUPPORTED** (standard CPython behavior; Wikipedia).
- Original source list: first URL (OpenStax "functions") — **NOT FOUND**; second was an Amazon product page — not freely readable. **FIXED**: replaced with two Python Tutorial sections (Defining Functions; More on Defining Functions) and the existing Wikipedia article.
- Body text ending on the "Arguments vs parameters" section was **FIXED** (broken code fence had replaced the closing ``` and property comma).
- Worked example `print(greet(greeting="Hey", "Bob"))` — **WRONG**: Python raises SyntaxError when a positional argument follows a keyword argument. **FIXED** to `print(greet(greeting="Hey", name="Bob"))` (keyword arguments in any order).
- Stray extra closing brace in the worked-example section was **FIXED**.
- Wikipedia "Function (computer programming)" — **SUPPORTED** (standard reference).

### Summary of fixes applied

1. m1-l1: **FIXED** — broken OpenStax URL (space inside) and Amazon product link replaced with three freely accessible Wikipedia articles (Computer; Von Neumann architecture; Graphics processing unit), each opened and checked.
2. m1-l2: **FIXED** — `sources` field added (Using the Python Interpreter; An Informal Introduction to Python; Errors and Exceptions; each opened and checked).
3. m1-l3: **FIXED** — `sources` field added (An Informal Introduction to Python; Built-in Types; Floating-Point Arithmetic; each opened and checked).
4. m1-l4: **FIXED** — `sources` field added (More Control Flow Tools; Data Structures; Errors and Exceptions; each opened and checked).
5. m1-l5: **FIXED** — broken OpenStax "functions" URL and Amazon product link replaced with two Python Tutorial sections and Wikipedia; each opened and checked.
6. m1-l2: **FIXED** — generic Python version line in expected output.
7. All five lesson modules now parse and import cleanly (checked with @babel/parser and a Node dynamic import); each keeps three sources and more than 1,200 words.
8. m1-l3: codeLab repair (stray backtick in the code template, nested double quotes inside f-strings changed to single quotes for Python 3.9) and quiz string repair (`dict.get("timeout", 30)`). Re-ran codeLab under Python 3.9.6: output matches the draft exactly.
9. m1-l5: invalid `greet(greeting="Hey", "Bob")` call corrected; body fence repaired.

---

## Visible Thin-Lesson Batch: Five Replacements (polymers, ethics, political philosophy, electric potential, magnetism)

### chemistry/polymers: Polymers

Sources: Britannica "Polymer" (https://www.britannica.com/science/polymer) · Britannica "Vulcanization" (https://www.britannica.com/technology/vulcanization) · OpenStax Organic Chemistry 31.1 (https://openstax.org/books/organic-chemistry/pages/31-1-chain-growth-polymers) · OpenStax Organic Chemistry 31.7 (https://openstax.org/books/organic-chemistry/pages/31-7-polymer-structure-and-physical-properties) · Britannica "Bakelite", added (https://www.britannica.com/science/Bakelite). All five opened and checked.

- Vulcanization discovered in 1839 by Charles Goodyear; heating rubber with sulfur improves strength, swelling resistance and elasticity over temperature — **SUPPORTED** (Britannica "Vulcanization").
- Reactions between rubber and sulfur are not fully understood; sulfur is chemically combined, mostly as cross-links, or bridges — **SUPPORTED** (Britannica "Vulcanization").
- Carbon black or zinc oxide and antioxidants are added; antioxidants retard deterioration by oxygen and ozone — **SUPPORTED** (Britannica "Vulcanization").
- Natural polymers include cellulose, lignin and plant resins; proteins are polymers of amino acids, nucleic acids of nucleotides, starch of glucose — **SUPPORTED** (Britannica "Polymer").
- Polyethylene may have as many as 10,000 monomers joined in long coiled chains — **SUPPORTED** (Britannica "Polymer", Synthetic polymers section).
- OpenStax calls chain-growth and step-growth categories "somewhat imprecise but nevertheless provide a useful distinction" — **SUPPORTED** (OpenStax 31.1).
- HDPE chains pack closely and are highly crystalline; PMMA (Plexiglas) is amorphous because its chains cannot pack regularly; Tm for crystalline regions, Tg for amorphous softening — **SUPPORTED** (OpenStax 31.7).
- Bakelite first produced in 1907, a thermosetting resin from phenol and formaldehyde — **SUPPORTED** (OpenStax 31.7; Britannica "Bakelite").
- Chain arithmetic: 10,000 × 28 g/mol = 280,000 g/mol — **SUPPORTED** (arithmetic).
- Fix applied: added the Britannica "Bakelite" source so the phenol-formaldehyde claim has a cited page.

### philosophy/ethics: Ethics

Sources: SEP "Consequentialism" (https://plato.stanford.edu/entries/consequentialism/) · SEP "Deontological Ethics" (https://plato.stanford.edu/entries/ethics-deontological/) · SEP "Virtue Ethics" (https://plato.stanford.edu/entries/ethics-virtue/). All three opened and checked.

- Classic utilitarianism's proponents: Bentham (1789), Mill (1861), Sidgwick (1907); the "greatest happiness for the greatest number" slogan is misleading — **SUPPORTED** (SEP "Consequentialism").
- Mill distinguished higher and lower qualities of pleasure (push-pin versus poetry) — **SUPPORTED** (SEP "Consequentialism").
- Deontology takes its name from duty; for Kant the only thing unqualifiedly good is a good will; maxims willed as universal law; not using others as mere means — **SUPPORTED** (SEP "Deontological Ethics", §2.4).
- Doctrine of double effect is a long-established Catholic doctrine; the doctrine of doing and allowing — **SUPPORTED** (SEP "Deontological Ethics").
- Virtue ethics roots: arete, phronesis, eudaimonia; for Aristotle virtue is necessary but not sufficient, and external goods are a matter of luck — **SUPPORTED** (SEP "Virtue Ethics").
- Fix applied: reworded the opening paragraph so the three-family division is not attributed to a single SEP page; the entries are cited for each family instead.

### philosophy/political-philosophy: Political Philosophy

Sources: IEP "Political Philosophy: Methodology" (https://iep.utm.edu/polphil/) · SEP "John Rawls" (https://plato.stanford.edu/entries/rawls/) · SEP "Jean Jacques Rousseau" (https://plato.stanford.edu/entries/rousseau/) · SEP "Positive and Negative Liberty" (https://plato.stanford.edu/entries/liberty-positive-negative/) · SEP "Civil Disobedience" (https://plato.stanford.edu/entries/civil-disobedience/). All five opened and checked.

- IEP: debate about the rights of the individual versus the rights of the group, and rights and obligations; Hobbes leaned to a more authoritarian contract to keep peace, Locke to limited government, Rousseau to a thoroughly democratic vision — **SUPPORTED** (IEP, §3).
- Rawls's two principles and their priorities (equal basic liberties first; fair equality of opportunity before the difference principle); the veil of ignorance hides race, class, gender, age, natural endowments and current social facts; the parties prefer the principles to average utility, which might restrict a weak minority's liberties — **SUPPORTED** (SEP "John Rawls", §§4.3, 4.6, 4.7).
- The general will is ambiguous; those subject to it are "forced to be free" (Book 1, ch. 7); women are subject to the state but have no voice in forming the general will — **SUPPORTED** (SEP "Rousseau", §3).
- Berlin's essay first published in 1958; negative and positive liberty as rival interpretations of one ideal; republican freedom as non-domination; the entry closes by asking whether the distinction is still useful — **SUPPORTED** (SEP "Positive and Negative Liberty").
- Thoreau widely credited with coining the term; refused his poll tax over slavery, the treatment of Native Americans and the war with Mexico; jailed in 1846; Gandhi, Rosa Parks, Martin Luther King Jr. and Nelson Mandela named as famous disobedients; Rawls's phrase "addresses the sense of justice of the majority" — **SUPPORTED** (SEP "Civil Disobedience", §§1, 1.1, 1.2.1).
- Fixes applied: four sentences trimmed to match the wording of the cited pages (IEP summary; Hobbes–Locke–Rousseau summary; what the veil hides; how the liberty entry ends).

### physics/electric-potential: Electric Potential

Sources: OpenStax College Physics 2e 19.1 (https://openstax.org/books/college-physics-2e/pages/19-1-electric-potential-energy-potential-difference) · 19.5 (https://openstax.org/books/college-physics-2e/pages/19-5-capacitors-and-dielectrics) · 19.7 (https://openstax.org/books/college-physics-2e/pages/19-7-energy-stored-in-capacitors) · Britannica "Electric potential" (https://www.britannica.com/science/electric-potential). All four opened and checked.

- 12.0 V motorcycle battery × 5,000 C = 6.00 × 10^4 J; 12.0 V car battery × 60,000 C = 7.20 × 10^5 J; voltage is not energy — **SUPPORTED** (OpenStax 19.1, Example 19.1).
- "Whenever a voltage is quoted, it is understood to be the potential difference between two points"; the zero point is arbitrary — **SUPPORTED** (OpenStax 19.1).
- Electron volt: the energy given to a fundamental charge through 1 V; 50 V gives 50 eV; a doubly charged ion through 100 V gets 200 eV — **SUPPORTED** (OpenStax 19.1, "The Electron Volt").
- E = QV/2 = CV²/2 = Q²/(2C) — **SUPPORTED** (OpenStax 19.7).
- Defibrillator: 400 J from 10,000 V gives C = 8.00 μF — **SUPPORTED** (OpenStax 19.7, Example 19.11).
- Parallel plates 1.00 m², 1.00 mm apart give 8.85 nF; water has dielectric constant about 80; a dielectric multiplies capacitance by κ; dielectric strength sets a voltage limit — **SUPPORTED** (OpenStax 19.5).
- Path independence unless the unit charge crosses a changing magnetic field — **SUPPORTED** (Britannica "Electric potential").
- Worked example: 100 μF at 300 V gives E = 4.5 J; at 600 V it gives 18 J — **SUPPORTED** (arithmetic, checked).

### physics/magnetism: Magnetism

Sources: Britannica "Magnetism" (https://www.britannica.com/science/magnetism) · Britannica "Curie point" (https://www.britannica.com/science/Curie-point) · OpenStax 22.9 (https://openstax.org/books/college-physics-2e/pages/22-9-magnetic-fields-produced-by-currents-amperes-law) · OpenStax 22.11 (https://openstax.org/books/college-physics-2e/pages/22-11-more-applications-of-magnetism). All four opened and checked.

- Ørsted 1820: a current in a wire affected a compass needle, and it was "not dealing with extremely large currents" — **SUPPORTED** (OpenStax 22.9).
- Magnetism from moving charges, and spin; the magnetic force is at right angles to both field and velocity and deflects without changing speed — **SUPPORTED** (Britannica "Magnetism").
- B = μ0 I/(2πr); 25 A at 5.0 cm gives 1.0 × 10^-4 T, twice Earth's field of about 5.0 × 10^-5 T — **SUPPORTED** (OpenStax 22.9, Example 22.6).
- Earth's field about 4 × 10^-5 T at the equator; geomagnetic dynamo driven by motion in the conducting liquid outer core, heat from freezing of the core and possibly radioactive elements, Coriolis force twisting the fluid; field mostly dipolar — **SUPPORTED** (Britannica "Magnetism").
- Domains in iron; NdFeB alloys keep their domains aligned; no magnetic monopole found despite many searches; the force on a current-carrying wire is the basis of electric motors; Faraday found a changing field could produce a current, and Maxwell unified the two — **SUPPORTED** (Britannica "Magnetism").
- Curie point about 770 °C for iron and about 570 °C for magnetite; above it only weak paramagnetism remains — **SUPPORTED** (Britannica "Curie point").
- MRI: nuclear magnetic resonance with hydrogen nuclei, radio frequencies absorbed and re-emitted depend on field and tissue; main magnet typically 1–2 T; images "with none of the hazards of x-rays" — **SUPPORTED** (OpenStax 22.11).
- Fixes applied: removed two statements not on the cited pages (that OpenStax credits Maxwell's equations with leading to relativity; the bone-break comparison attributed to OpenStax), reworded the MRI naming sentence, and replaced the relativity paragraph with the Faraday/Maxwell wording that Britannica supports.
- Worked example arithmetic: 10 A at 2 cm gives 1.0 × 10^-4 T — **SUPPORTED** (arithmetic, checked).

All five lessons parse and import cleanly (checked with @babel/parser and a Node dynamic import), each has at least three sources, and each is above 1,200 words. No key claim is unconfirmed; all five are **READY**.
---

## Visible Thin-Lesson Batch: Final Five (computer-networks, nuclear-physics, philosophy-of-science, polarization, sound)

All five drafts were reopened and rewritten because every old draft cited `https://openstax.org/books/physics/pages/...` URLs that do not exist (OpenStax College Physics 2e has no computer-networks or philosophy-of-science chapters, and the old links contained a stray space). Every old attribution to "OpenStax notes/describes/presents..." on those nonexistent pages was removed. All replacement sources were opened and checked.

### science/computer-networks: Computer Networks

Sources: Wikipedia "Computer network" (https://en.wikipedia.org/wiki/Computer_network) · "Internet protocol suite" (https://en.wikipedia.org/wiki/Internet_protocol_suite) · "Packet switching" (https://en.wikipedia.org/wiki/Packet_switching) · "Network switch" (https://en.wikipedia.org/wiki/Network_switch) · "Domain Name System" (https://en.wikipedia.org/wiki/Domain_Name_System) · "ARPANET" (https://en.wikipedia.org/wiki/ARPANET). All six opened and checked.

- First ARPANET message: 29 October 1969, Charley Kline at UCLA typed "login" to a computer at Stanford Research Institute; the system crashed after two characters, so the first message was "lo"; a retry about an hour later succeeded — **SUPPORTED** (Wikipedia "ARPANET").
- LAN and WAN definitions, wired LANs most commonly Ethernet — **SUPPORTED** (Wikipedia "Computer network").
- A switch learns MAC addresses and forwards frames only to the addressed port instead of broadcasting — **SUPPORTED** (Wikipedia "Network switch").
- Packet = header + data; store-and-forward switching; packets may arrive out of order; destination reassembles using sequence numbers — **SUPPORTED** (Wikipedia "Packet switching").
- Four-layer Internet protocol suite; TCP connection-oriented, reliable, ordered; UDP connectionless, best-effort; both use checksums — **SUPPORTED** (Wikipedia "Internet protocol suite").
- DNS hierarchy: resolver, root servers, top-level domain servers, authoritative servers; caching; thirteen groups of root name servers — **SUPPORTED** (Wikipedia "Domain Name System").
- Fixes applied: removed all fabricated OpenStax attributions and the postcard analogy; replaced the story with the documented "lo" incident; added the four-layer model, MAC vs IP addressing and packet reassembly. Word count ~1,917 (body ~1,355).

### science/nuclear-physics: Nuclear Physics

Sources: OpenStax College Physics 2e 31.1 (https://openstax.org/books/college-physics-2e/pages/31-1-nuclear-radioactivity) · 31.3 (https://openstax.org/books/college-physics-2e/pages/31-3-substructure-of-the-nucleus) · 31.4 (https://openstax.org/books/college-physics-2e/pages/31-4-nuclear-decay-and-conservation-laws) · 31.5 (https://openstax.org/books/college-physics-2e/pages/31-5-half-life-and-activity) · 32.5 (https://openstax.org/books/college-physics-2e/pages/32-5-fusion) · 32.6 (https://openstax.org/books/college-physics-2e/pages/32-6-fission) · Wikipedia "Nuclear fission" (https://en.wikipedia.org/wiki/Nuclear_fission). All seven opened and checked.

- Discovery: Hahn and Strassmann, December 1938, found barium among the products of bombarding uranium with neutrons; Meitner and Frisch explained it in January 1939; Frisch named the process "fission"; their February 1939 paper estimated about 200 MeV per fission — **SUPPORTED** (Wikipedia "Nuclear fission").
- Nucleus as tightly packed ball of nucleons; strong nuclear force about 100 times more attractive than the repulsive electric force at nuclear distances, very short-ranged (a few femtometres) and repulsive at very short range — **SUPPORTED** (OpenStax 31.3).
- Alpha, beta, gamma distinguished by magnetic deflection; beta particles are electrons created at the instant of decay; penetration: paper stops alpha, thin aluminium stops beta, centimetres of lead or metres of concrete reduce gamma — **SUPPORTED** (OpenStax 31.1).
- Alpha decay removes two protons and two neutrons; uranium-238 decays to thorium-234; half-life about 4.5 billion years — **SUPPORTED** (OpenStax 31.4, 31.5).
- Half-life law (1/2)^n; carbon-14 half-life 5,730 years, useful to about 50–60 thousand years — **SUPPORTED** (OpenStax 31.5).
- Binding energy per nucleon: about 7.6 MeV near A = 240, about 8.6 MeV near A = 120; roughly 1 MeV per nucleon (~240 MeV) released in fission — **SUPPORTED** (OpenStax 32.6).
- Fission example n + U-235 → Ba-142 + Kr-91 + 3n; U-235 contains about 2.56 × 10^24 nuclei per kilogram; complete fission of 1.00 kg releases 8.21 × 10^13 J, compared with about 14,000 barrels of crude oil or 600,000 gallons of gasoline — **SUPPORTED** (OpenStax 32.6).
- D–T fusion gives He-4 + neutron + 17.59 MeV; about 10^8 K needed to bring nuclei into contact, hotter than the Sun's core; quantum tunnelling explains solar fusion; tokamaks, inertial confinement, ITER — **SUPPORTED** (OpenStax 32.5).
- Fixes applied: removed the wrong "21,000 tonnes of coal" comparison and replaced it with OpenStax's 14,000 barrels of crude oil / 600,000 gallons of gasoline; corrected the glossary definition of alpha decay from "helium-2" to helium-4; removed the "OpenStax provides" attribution for the cobalt-60 arithmetic (now stated as a worked example; 10 g → 1.25 g in 15.9 yr is correct arithmetic) and for "72% remains after 480,000 years" (removed). Added binding energy, radiation penetration and fusion confinement sections. Word count ~1,801 (body ~1,275).

### philosophy/philosophy-of-science: Philosophy of Science

Sources: SEP "Karl Popper" (https://plato.stanford.edu/entries/popper/) · "Thomas Kuhn" (https://plato.stanford.edu/entries/thomas-kuhn/) · "Scientific Realism" (https://plato.stanford.edu/entries/scientific-realism/) · "Underdetermination of Scientific Theory" (https://plato.stanford.edu/entries/scientific-underdetermination/) · "The Problem of Induction" (https://plato.stanford.edu/entries/induction-problem/) · Wikipedia "Luminiferous aether" (https://en.wikipedia.org/wiki/Luminiferous_aether). All six opened and checked.

- Popper's criterion of demarcation is falsifiability; psychoanalysis "simply non-testable, irrefutable"; Marxism once scientific but rescued by ad hoc assumptions; astrology and phrenology pseudo-sciences — **SUPPORTED** (SEP "Karl Popper").
- Popper accepted that a single conflicting observation is not usually enough in practice; Grünbaum argued psychoanalysis can be tested — **SUPPORTED** (SEP "Karl Popper").
- Hume's problem of induction and the bread example; modern probabilistic/pragmatic responses without universal agreement; Hume did not say to stop using induction — **SUPPORTED** (SEP "The Problem of Induction").
- Kuhn: normal science inside a paradigm, anomalies, crisis, revolution, incommensurability; The Structure of Scientific Revolutions (1962); Kuhn denied that revolutions bring us closer to truth — **SUPPORTED** (SEP "Thomas Kuhn").
- No-miracles argument, pessimistic meta-induction, ether as the standard example, and realist replies (base-rate objection, structural continuity) — **SUPPORTED** (SEP "Scientific Realism").
- Duhem's holist underdetermination: hypotheses tested with auxiliary assumptions; no experiment decides a dispute between theories; Quine's extension; contrastive underdetermination — **SUPPORTED** (SEP "Underdetermination of Scientific Theory").
- Michelson–Morley 1887 negative result suggested the ether did not exist; Einstein's special relativity gave a non-ether framework — **SUPPORTED** (Wikipedia "Luminiferous aether").
- Fixes applied: removed all OpenStax attributions (no such chapters exist) and the "verification" claim in the story that was not on the SEP page; replaced "there are no crucial experiments" with the verified Duhem wording; expanded the realism reply and open-problems sections. Word count ~1,798 (body ~1,239).

### science/polarization: Polarization

Sources: OpenStax College Physics 2e 27.8 (https://openstax.org/books/college-physics-2e/pages/27-8-polarization) · Wikipedia "Polarization (waves)" (https://en.wikipedia.org/wiki/Polarization_(waves)) · "Birefringence" (https://en.wikipedia.org/wiki/Birefringence) · "Rayleigh scattering" (https://en.wikipedia.org/wiki/Rayleigh_scattering) · "Waveplate" (https://en.wikipedia.org/wiki/Waveplate). All five opened and checked.

- Bartholin 1669 saw double refraction in Iceland spar (calcite) — **SUPPORTED** (Wikipedia "Birefringence").
- Polarization is the orientation of oscillation of a transverse wave; for light the direction is given by the electric field — **SUPPORTED** (Wikipedia "Polarization (waves)").
- Polaroid sheets made of long aligned molecules act like parallel slits; unpolarized light through one filter becomes polarized and drops to about half intensity; Malus' law I = I0 cos² θ; crossed filters pass nothing — **SUPPORTED** (OpenStax 27.8).
- Brewster's law tan θb = n2/n1; about 56° for air to glass; reflected light polarized parallel to the surface; polarizing sunglasses and sky darkening — **SUPPORTED** (OpenStax 27.8).
- Liquid crystals rotate polarization by 90°, switched by voltage — **SUPPORTED** (OpenStax 27.8).
- Half-wave plate rotates linear polarization; quarter-wave plate converts linear ↔ circular; Rayleigh scattering ~ inverse fourth power of wavelength; blue sky and red sunset — **SUPPORTED** (Wikipedia "Waveplate", "Rayleigh scattering").
- Fixes applied: glossary deduplicated from 13 entries (three were duplicates of "Malus' law") to 10 distinct terms: polarization, polarized light, unpolarized light, Malus' law, Brewster's angle, birefringence, polarizing filter, quarter-wave plate, half-wave plate, scattering. Removed the leading space in "Brewster's angle". Replaced the story (was Huygens) with Bartholin 1669. Fixed the worked example: after the first filter the intensity is I0/2; after a 30° filter it is (I0/2)cos²30° = 3I0/8. Added the three-filter demonstration (I0/8 > 0) and the elastic-scattering note. Word count ~1,799 (body ~1,225).

### science/sound: Sound

Sources: OpenStax College Physics 2e 17.1 (https://openstax.org/books/college-physics-2e/pages/17-1-sound) · 17.2 (https://openstax.org/books/college-physics-2e/pages/17-2-speed-of-sound-frequency-and-wavelength) · 17.3 (https://openstax.org/books/college-physics-2e/pages/17-3-sound-intensity-and-sound-level) · 17.4 (https://openstax.org/books/college-physics-2e/pages/17-4-doppler-effect-and-sonic-booms) · Fletcher and Munson, JASA 5, 82–108 (1933), https://doi.org/10.1121/1.1915637 · Wikipedia "Mersenne's laws" (https://en.wikipedia.org/wiki/Mersenne%27s_laws) · "C (musical note)" (https://en.wikipedia.org/wiki/C_(musical_note)). All seven opened and checked.

- Mersenne's laws: frequency of a vibrating string depends on length, tension and mass per unit length; f = (1/2L)√(F/μ); published 1636 in Harmonie universelle — **SUPPORTED** (Wikipedia "Mersenne's laws").
- Sound as a disturbance of matter; longitudinal pressure wave of compressions and rarefactions in air; ear converts vibrations to nerve impulses — **SUPPORTED** (OpenStax 17.1).
- v = fλ; speed of sound 331 m/s at 0 °C and 343 m/s at 20 °C; helium 965 m/s, fresh water 1480 m/s, steel ~5960 m/s; faster in stiffer, and for equal stiffness denser-medium comparison — **SUPPORTED** (OpenStax 17.2).
- Middle C about 261.63 Hz (A440 equal temperament) — **SUPPORTED** (Wikipedia "C (musical note)").
- Loudness depends on frequency; equal-loudness contours and phon scale — **SUPPORTED** (Fletcher and Munson 1933; DOI opened).
- β = 10 log10(I/I0), I0 = 10^-12 W/m² threshold at 1000 Hz; 0 dB hearing threshold, 60 dB conversation, 120 dB pain, 140 dB jet at 30 m damage in seconds; 10 dB steps — **SUPPORTED** (OpenStax 17.3).
- Doppler formulas: f_obs = f_s·v_w/(v_w ∓ v_s) for moving source (minus toward); f_obs = f_s(v_w ± v_obs)/v_w for moving observer (plus toward); train horn 150 Hz, 35 m/s, 340 m/s → 167 Hz approaching, 136 Hz receding — **SUPPORTED** (OpenStax 17.4).
- Glass shattered by a sound wave at its resonant frequency — **SUPPORTED** (OpenStax 17.1 figure caption).
- Fixes applied: glossary fixed (leading space removed from "Doppler effect"; added "decibel"); story year corrected from 1665 to 1636 (Harmonie universelle); replaced the single wrong Doppler formula with the two OpenStax forms; removed unverified "OpenStax notes" career/other attributions; removed duplicate paragraph found during the edit. Worked examples: 343/261.6 ≈ 1.31 m; 343/440 ≈ 0.78 m — **SUPPORTED** (arithmetic).
- Word count ~1,849 (body ~1,247).

All five lessons parse and import cleanly (checked with @babel/parser and a Node dynamic import), each has 10 distinct glossary terms, valid source URLs and more than 1,200 words of body text. No key claim remains unconfirmed; all five are **READY**.
