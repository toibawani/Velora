export const BIOLOGY_IMMUNOLOGY = {
  id: 'extra-immunology',
  title: 'Immunology',
  intro: 'The body\'s defence system: how we fight infection without destroying ourselves.',
  topics: [
    {
      id: 'immunology',
      title: 'Immunology',
      kicker: 'The body\'s defence system',
      minutes: 15,
      reviewed: false,
      story:
        'In 1796 Edward Jenner noticed that milkmaids who caught cowpox — a mild disease — never caught smallpox, the deadly disease that killed millions. He tested the idea by injecting a boy with cowpox matter and then exposing him to smallpox — the boy did not get sick. Jenner had created the first vaccine, and he had discovered the principle of immunity: exposure to a mild form of a disease protects against the severe form. It took until the late 19th century for the cellular basis of immunity to be understood — Metchnikoff discovered phagocytes (cells that engulf pathogens) in 1882, and Ehrlich discovered antibodies in the 1890s. The discovery of the immune system — the the body\'s defence network — transformed medicine: vaccines prevent disease, antibiotics fight infection, and immunotherapy is now being used to treat cancer — the immune system\'s own weapons turned against the body\'s traitors. Immunology is the study of how the body distinguishes self from non-self and defends against invaders without destroying itself.',
      sections: [
        {
          heading: 'The two arms of immunity',
          body:
            'The immune system has two main branches: innate and adaptive. Innate immunity is the first line of defence — it is present from birth, responds quickly (minutes to hours), and is non-specific: it attacks any foreign [[pathogens|pathogen]]. It includes physical barriers (skin, mucous membranes), chemical barriers (stomach acid, lysozyme in tears), cellular barriers (phagocytes — macrophages and neutrophils that engulf pathogens; natural killer cells that kill infected cells; mast cells that release histamine), and molecular barriers (complement proteins that punch holes in pathogen membranes, interferons that warn neighbouring cells). Adaptive immunity is the second line — it develops over time, responds slowly (days), and is highly specific: it targets particular pathogens with antibodies and T cells. It has memory — once it has fought a pathogen, it remembers it and responds faster next time. The two systems work together: innate immunity provides the first response and activates adaptive immunity, which provides the specific, long-lasting defence.',
        },
        {
          heading: 'Antibodies and B cells',
          body:
            '[[antibodies|Antibody]]s — also called immunoglobulins — are proteins produced by B cells that specifically bind to antigens (foreign molecules) on pathogens. Each antibody has a unique binding site that recognises a specific antigen — like a key fitting a lock. There are five classes of antibodies: IgM (first produced, pentameric, strong complement activation), IgG (most abundant, crosses placenta, long-lasting), IgA (found in mucous membranes, breast milk, saliva), IgE (allergic responses, parasite defence), and IgD (B cell receptor). B cells are produced in the bone marrow and mature there before entering the bloodstream. When a B cell encounters its specific antigen, it is activated — it proliferates and differentiates into plasma cells (which produce antibodies) and memory B cells (which persist for years, providing long-term immunity). Antibodies neutralise pathogens by blocking their attachment to host cells, opsonising them for phagocytosis (marking them for destruction), activating complement, and triggering allergic responses. The antibody response is the basis of vaccination — exposing the [[immune system]] to a harmless form of an antigen produces [[antibodies|antibody]]s and memory cells that protect against future infection — this is how [[vaccines|vaccine]]s work.',
        },
        {
          heading: 'T cells and cell-mediated immunity',
          body:
            'T cells — produced in the bone marrow but matured in the thymus — are the soldiers of cell-mediated immunity: they recognise and kill infected cells directly, rather than producing antibodies. There are several types: helper T cells (CD4+) coordinate the immune response by releasing cytokines that activate other immune cells; cytotoxic T cells (CD8+) kill infected cells by releasing perforin and granzymes that destroy the cell membrane; regulatory T cells (Tregs) suppress the immune response and prevent autoimmunity; and memory T cells persist after infection, providing long-term immunity. T cells recognise antigens through T cell receptors — proteins that bind to antigen fragments presented by MHC molecules on the surface of infected cells. This is why T cells can recognise infected cells even if the pathogen is inside them — the infected cell displays fragments of the pathogen on its surface, and the T cell recognises them. Cell-mediated immunity is essential for fighting viruses (which hide inside cells), cancer (which arises from self but expresses abnormal antigens), and intracellular bacteria (like tuberculosis).',
        },
        {
          heading: 'The immune response in action',
          body:
            'The immune response is a coordinated cascade: when a pathogen breaches the barriers, innate immune cells (macrophages, dendritic cells) engulf it and present its antigens to T cells; helper T cells activate B cells and cytotoxic T cells; B cells produce antibodies that neutralise the pathogen; cytotoxic T cells kill infected cells; memory B and T cells persist for future protection. The response is regulated by cytokines — signalling molecules that coordinate immune activity: interleukins (IL-2 activates T cells, IL-4 promotes antibody production), interferons (warn neighbouring cells of viral infection), tumour necrosis factor (TNF, promotes inflammation), and chemokines (attract immune cells to infection sites). Inflammation — redness, swelling, heat, pain — is the visible sign of the immune response: blood vessels dilate, immune cells migrate to the site, and the pathogen is attacked. The response is powerful but must be controlled — excessive inflammation causes tissue damage (septic shock, autoimmune disease), while insufficient response allows infection to spread (immunodeficiency).',
        },
        {
          heading: 'Autoimmunity and immunodeficiency',
          body:
            'The immune system can fail in two ways: it can attack self (autoimmunity) or fail to defend (immunodeficiency). Autoimmune diseases — rheumatoid arthritis, lupus, type 1 diabetes, multiple sclerosis, psoriasis — occur when the [[immune system]] mistakenly attacks the body\'s own tissues. This can happen because of genetic predisposition, environmental triggers (infections, chemicals), or failure of regulatory mechanisms (Tregs, tolerance). Immunodeficiency — primary (genetic, like SCID) or secondary (acquired, like HIV/AIDS) — occurs when the immune system is weakened or absent, leaving the body vulnerable to infections and cancers. HIV specifically attacks CD4+ helper T cells, progressively destroying the immune system and leading to AIDS. Immunology has produced treatments for both: immunosuppressants for autoimmune disease (steroids, biologics), and antiretroviral therapy for HIV (which controls but does not cure). Understanding the immune system is thus essential for treating both too-much and too-little immunity.',
        },
        {
          heading: 'Vaccines and immunotherapy',
          body:
            'Vaccines are the greatest triumph of immunology — they harness the immune system\'s memory to prevent disease without causing infection. Traditional vaccines use weakened or killed pathogens (smallpox vaccine, polio vaccine), inactivated toxins (tetanus vaccine), or subunit vaccines (hepatitis B vaccine — uses just the surface protein). Modern vaccines include mRNA vaccines (COVID-19 — deliver instructions for making viral proteins), viral vector vaccines (AstraZeneca, Johnson & Johnson — use a harmless virus to deliver genetic material), and conjugate vaccines (pneumococcal vaccine — link polysaccharides to proteins for better immune response). Immunotherapy — using the immune system to treat disease — is the newest frontier: checkpoint inhibitors (drugs that release the brakes on T cells) have revolutionised cancer treatment; CAR-T cell therapy (engineering T cells to recognise cancer) has cured some leukaemias; and monoclonal antibodies (lab-made antibodies) treat autoimmune disease, cancer and infectious disease. Immunology is thus not just about defending against infection — it is about harnessing the [[immune system]] to fight disease — the ultimate [[adaptation|adaptation]] of medicine to biology.',
        },
      ],
      connections: [
        'Innate immunity is fast and non-specific; adaptive immunity is slow and specific.',
        'Antibodies (B cells) and T cells provide complementary defence.',
        'The immune response is coordinated by cytokines and regulated by checkpoints.',
        'Autoimmunity and immunodeficiency are failures of immune regulation.',
      ],
      uncertainty:
        'The mechanisms of immune tolerance — how the immune system distinguishes self from non-self — are still being studied, and the causes of autoimmune disease — why the immune system attacks self — are incompletely understood.',
      career:
        'Immunologists, infectious disease specialists, vaccine researchers and oncologists study immunology — from developing vaccines to treating autoimmune disease to engineering immunotherapies for cancer.',
      sources: [
        { label: 'Wikipedia, "Immune system"', url: 'https://en.wikipedia.org/wiki/Immune_system' },
        { label: 'Wikipedia, "Antibody"', url: 'https://en.wikipedia.org/wiki/Antibody' },
        { label: 'Wikipedia, "T cell"', url: 'https://en.wikipedia.org/wiki/T_cell' },
        { label: 'Wikipedia, "Vaccination"', url: 'https://en.wikipedia.org/wiki/Vaccination' },
      ],
    },
  ],
};
