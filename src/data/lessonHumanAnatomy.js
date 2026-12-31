export const HUMAN_ANATOMY = {
  id: 'extra-human-anatomy',
  title: 'Human Anatomy',
  intro: 'The map of the human body: organs, systems, and the anatomy you can see in a mirror.',
  topics: [
    {
      id: 'anatomy',
      title: 'Human Anatomy',
      kicker: 'The map of the body',
      minutes: 15,
      reviewed: false,
      story:
        'For most of history, dissecting a human body was forbidden — by religion, by law, by custom. The knowledge of anatomy survived in fragments: Galen\'s dissections of animals, mistaken for human; medieval surgical manuals copied for centuries without correction. It took the Renaissance — Vesalius publishing De humani corporis fabrica in 1543 with detailed illustrations drawn from actual human dissection — to replace two thousand years of error with observation. Anatomy is the oldest descriptive science: it asks what the body is made of, where each part sits, and how the parts connect. It is also the foundation of medicine, because you cannot fix what you cannot locate.',
      sections: [
        {
          heading: 'Levels of organisation in the human body',
          body:
            'The human body is organised in the same hierarchy as every animal: [[cells|cell]] → [[tissues|tissue]] → [[organs|organ]] → [[organ systems|organ system]] → [[organism]]. There are about 37 trillion cells in an adult, organised into four basic [[tissue|tissue]] types — epithelial (lining and covering), connective (support and transport), muscle (contraction) and nervous (signalling). Tissues combine into organs: the heart is cardiac muscle plus connective tissue plus nerves; the skin is epithelial tissue over connective tissue with glands and nerves. Organs form systems: the digestive system is mouth, oesophagus, stomach, intestines, liver, pancreas. The systems interact constantly — you cannot digest without blood flow, cannot breathe without nerves, cannot think without oxygen delivered by circulation. Anatomy is the map of these levels and how they connect.',
        },
        {
          heading: 'The skeletal system',
          body:
            'The human [[skeleton]] has 206 bones in adults, though the count varies — some people have extra sesamoid bones, others fuse vertebrae. Bones are not inert scaffolding: they are living tissue, constantly remodelled by osteoblasts that build and osteoclasts that break down. The skeleton has five functions: support (holding the body upright against gravity), protection (skull around brain, ribs around heart and lungs), movement (serving as levers for [[muscles|muscle]]), blood cell production (in red marrow), and mineral storage (calcium and phosphorus). Bones come in shapes — long bones like the femur, short bones like the carpals, flat bones like the skull plates, irregular bones like the vertebrae. Joints connect them: immovable (skull sutures), slightly movable (vertebrae), and freely movable (knees, shoulders) — and the freely movable ones are where most injuries happen.',
        },
        {
          heading: 'The muscular system',
          body:
            'The human body has over 600 [[muscles|muscle]], divided into three types. Skeletal muscle — the kind you control — attaches to bones and produces movement; it is striated, voluntary, and can generate remarkable force (the masseter can exert over 100 pounds of pressure). Cardiac muscle — in the heart — is striated but involuntary, beating ~100,000 times a day without conscious control. Smooth muscle — in the walls of organs — is involuntary and non-striated, controlling digestion, blood vessel diameter and pupil size. Muscles work by sliding filaments — actin and myosin proteins ratchet past each other — powered by ATP. They are also metabolically expensive: skeletal muscle accounts for about 40% of body mass and burns most of the energy at rest. Muscle is the only tissue that can regenerate substantially, which is why athletes can rebuild after injury but heart damage is permanent.',
        },
        {
          heading: 'The nervous system',
          body:
            'The [[nervous system]] is the body\'s communication network, and it has two main divisions. The central nervous system — brain and spinal cord — processes information. The peripheral nervous system — nerves branching to every part of the body — carries signals to and from it. The peripheral system splits again: somatic nerves control voluntary movement and conscious sensation; autonomic nerves control involuntary functions, split into sympathetic (fight-or-flight) and parasympathetic (rest-and-digest). The brain itself has roughly 86 billion [[neurons|neuron]] organised into regions: the cerebrum for thinking and sensation, the cerebellum for movement coordination, the brainstem for vital functions. Neurons communicate by electrical impulses and chemical neurotransmitters across synapses. The system is both fast — signals travel at up to 120 metres per second — and plastic: the brain rewires itself throughout life in response to experience.',
        },
        {
          heading: 'The organ systems',
          body:
            'Beyond skeleton, muscle and nerves, the body has systems dedicated to specific tasks. The circulatory system — heart, blood vessels, blood — transports oxygen, nutrients, hormones and waste. The respiratory system — nose, trachea, lungs — exchanges gases. The digestive system — mouth to anus plus liver and pancreas — extracts nutrients from food. The urinary system — kidneys, bladder — filters blood and regulates water and salt. The endocrine system — glands like thyroid, pancreas, adrenal — releases [[hormones|hormone]] that coordinate metabolism, growth and reproduction. The immune system — lymph nodes, spleen, white blood cells — defends against pathogens. The integumentary system — skin, hair, nails — protects and regulates temperature. Each system has a primary function but none works alone; health is the integration of all of them. The body is also divided into regions — head and neck, trunk, upper and lower limbs — and into cavities: the cranial cavity holds the brain, the thoracic cavity holds heart and lungs, the abdominal cavity holds most digestive organs, and the pelvic cavity holds reproductive and excretory organs. These cavities are not arbitrary boxes; they reflect the embryonic folding that packed a tube-like body plan into a compact bipedal form. Clinical anatomy uses standardized terms — anterior/posterior, superior/inferior, medial/lateral — to describe position unambiguously, and imaging technology (X-ray, CT, MRI, ultrasound) lets us see inside the living body without cutting it. Anatomy is thus both the oldest and one of the most technologically current of the biological sciences. The body\'s architecture also has deep evolutionary history: the recurrent laryngeal nerve detours from brain to larynx via the chest — a route inherited from fish ancestors whose gills sat behind the heart — and the human spine\'s curvature is a compromise for upright walking that leaves us uniquely prone to back pain. Fossil evidence shows the same trade-off repeated across human evolution: as brains grew and posture straightened, the spinal column had to be reforged — and the reforging is never perfect. Comparative anatomy reminds us that the human body is one solution among many — impressive, but constrained by the same physical and evolutionary rules as every other animal.',
        },
        {
          heading: 'Anatomy and variation',
          body:
            'Human anatomy is not identical in every person. Height, build, organ position and even organ number vary — the appendix, spleen and gallbladder are absent or atypical in some people; situs inversus reverses left-right organ placement entirely. Sex differences are real and medically relevant — females typically have smaller hearts, different fat distribution and distinct hormonal profiles — but the differences are smaller than the variation within each sex. Anatomy also changes with age: infants have unfused skull bones and fewer vertebrae; older adults lose bone density, muscle mass and brain volume. Understanding anatomical variation matters clinically — a doctor who assumes "normal" anatomy misses the patient whose organs are in unusual places. The map is a guide, not a guarantee.',
        },
      ],
      connections: [
        'The body is organised in levels: cells → tissues → organs → systems.',
        'The skeleton supports, protects and produces blood cells.',
        'The nervous system coordinates everything through fast electrical signals.',
        'Organ systems are interdependent — failure cascades.',
      ],
      uncertainty:
        'The exact number of cells and the degree of left-right asymmetry vary between individuals, and the functional significance of many anatomical variants — like the appendix — is still debated. How much anatomical variation is genetic versus environmental is an active research area.',
      career:
        'Anatomists, surgeons, radiologists, physiotherapists and medical illustrators all work with human anatomy — from dissection labs to surgical planning to medical education.',
      sources: [
        { label: 'Wikipedia, "Human anatomy"', url: 'https://en.wikipedia.org/wiki/Human_anatomy' },
        { label: 'Wikipedia, "Skeletal system"', url: 'https://en.wikipedia.org/wiki/Skeletal_system' },
        { label: 'Wikipedia, "Muscular system"', url: 'https://en.wikipedia.org/wiki/Muscular_system' },
        { label: 'Wikipedia, "Nervous system"', url: 'https://en.wikipedia.org/wiki/Nervous_system' },
      ],
    },
  ],
};
