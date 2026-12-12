export const MATHEMATICS_TOPOLOGY = {
  id: 'extra-topology',
  title: 'Shape without distance',
  intro: 'The branch of mathematics that cannot tell a cup from a doughnut.',
  topics: [
    {
      id: 'topology',
      title: 'Topology',
      kicker: 'What survives when you can stretch but not tear',
      minutes: 14,
      reviewed: false,
      story:
        'In 1736 the citizens of Königsberg had a puzzle. The city sat on both banks of a river and on two islands, with seven bridges connecting the parts. Was there a walk that crossed every bridge exactly once? Leonhard Euler answered no, and the argument did not need distances, angles or the lengths of the bridges. It needed only the pattern of connections. Count the land areas as points and the bridges as lines: four points, with degrees 3, 3, 3 and 5. A walk that uses every line once must start and end at points with odd degree, and a graph can have at most two odd-degree points. Königsberg has four, so the walk is impossible. Euler had founded a new subject without naming it: the study of shape that ignores measurement. Topology is what remains when you allow a figure to bend and stretch but not to tear or glue.',
      sections: [
        {
          heading: 'The equivalence that defines the subject',
          body:
            'Two shapes are [[homeomorphic|homeomorphic]] if one can be deformed into the other by stretching, bending and twisting, without cutting or joining. A coffee cup and a doughnut are the same to a topologist, because both have exactly one hole: the handle of the cup and the hole of the doughnut. A sphere and a cube are the same, because both are closed surfaces with no holes. A sphere and a torus are not, and no amount of squeezing will change that, because the number of holes is preserved. That number is an invariant, and the search for invariants is most of topology. The question "are these two spaces the same?" becomes "does some invariant differ?", which is a question that can sometimes be answered.',
        },
        {
          heading: 'Euler\'s formula and the first invariant',
          body:
            'For any connected map drawn on a sphere, the number of vertices minus the number of edges plus the number of faces equals 2. Draw a triangle on a sphere: 3 − 3 + 2 = 2. Draw a cube as a map: 8 − 12 + 6 = 2. The quantity is called the [[Euler characteristic|Euler characteristic]], and it does not change when the map is redrawn, because any redrawing can be built from steps that leave it fixed. On a torus the same calculation gives 0. On a surface with two holes it gives −2. So the Euler characteristic distinguishes surfaces that cannot be deformed into each other, and it does so with arithmetic rather than with pictures. That is the pattern the whole subject follows: find a number attached to a shape, show that deformation cannot change it, and use the number to tell shapes apart. The Euler characteristic is also the first example of a deeper theorem, the Gauss-Bonnet theorem, which says that the total curvature of a closed surface is fixed by its topology. A sphere must have total curvature 4π, whatever its shape, and a torus must have zero. You can dent a sphere, stretch it into a potato, and the curvature at each point changes, but the total does not. That is a surprising statement, because curvature sounds like the most local property a surface has, and the theorem ties it to the global count of holes. A proof fits on a page and uses only the definition of curvature and the fact that a surface can be triangulated.',
        },
        {
          heading: 'Why a torus is not a sphere, proved',
          body:
            'Cut a torus along a loop that goes around the hole and it becomes a cylinder. Cut the cylinder along its length and it becomes a rectangle. The rectangle is simply connected: any loop in it can be shrunk to a point. A sphere is also simply connected, and that is the interesting part, because it means simple connectivity alone cannot tell them apart. What separates them is the existence of a loop on the torus that cannot be shrunk without leaving the surface: the loop around the hole. A space where every loop can be shrunk is called simply connected. The torus is not. The sphere is. This is the beginning of the fundamental group, which records the loops of a space up to continuous deformation, and it is the tool that made topology a powerful subject rather than a collection of puzzles.',
        },
        {
          heading: 'Worked example: the bridges, generalised',
          body:
            'Euler\'s argument generalises to a rule about any network. A walk that traverses every edge exactly once is possible only if the graph is connected and has zero or two vertices of odd degree. If there are zero, the walk can start anywhere and ends where it began. If there are two, it must start at one and end at the other. The rule is easy to check on a small graph and it settles the Königsberg question in a sentence. Now apply it to a delivery route: model junctions as vertices and streets as edges, count the odd-degree junctions, and you know whether a single non-repeating route exists. If there are more than two, you must repeat some streets, and the minimum number of repeats is half the number of odd vertices. That is a real result used by postal services and refuse collectors, derived from a puzzle about a river.',
        },
        {
          heading: 'The mistake: topology is geometry without numbers',
          body:
            'The common mistake is to think topology is just geometry with the measurements removed, and therefore vague. It is the opposite: topology is precise, and its proofs are often harder than geometry\'s because intuition is a poor guide in high dimensions. A second mistake is to think that because a cup and a doughnut are the same, the distinction is trivial. It is trivial only if you care about shape in the metric sense; if you care about holes, the distinction is the whole point, and it is the reason topology is used to study knots, DNA and the structure of the universe. A third mistake is to assume that topology says nothing about the real world. The shape of the universe is a topological question as well as a geometrical one, and the classification of knots is used in chemistry and in biology.',
        },
        {
          heading: 'What is not settled',
          body:
            'The Poincaré conjecture, that every simply connected closed three-dimensional space is a sphere, was open for a century and proved by Grigori Perelman in work published in 2002 and 2003. He declined the Fields Medal and the million-dollar prize, which is a story about mathematics rather than about topology, but the proof itself settled a question that had resisted the best tools. The generalisation to higher dimensions is settled in some cases and open in others. The classification of four-dimensional spaces is undecidable in a precise sense, which means there is no algorithm that will settle every question. And the question of which topological invariants are computable is an active field. Topology is unusually good at proving that some questions cannot be answered by any method, which is a strange kind of success and a real one.',
        },
      ],
      connections: [
        'Graph theory begins with the same problem and is used in every routing system.',
        'Physics uses topology to classify states of matter and to describe the shape of spacetime.',
        'The infinity lesson is the other place where a simple question about the obvious turns out to need a new definition.',
      ],
      uncertainty:
        'The classification of higher-dimensional spaces, the computability of invariants and the topology of the universe are all open. The classical results in two and three dimensions are settled, and the four-dimensional case is not.',
      career:
        'Network design, robotics, materials science, data analysis and cosmology all use invariants of this kind, often without the name.',
      sources: [
        {
          label: 'Wikipedia, Topology (homeomorphism, invariants and history)',
          url: 'https://en.wikipedia.org/wiki/Topology',
        },
        {
          label: 'Wikipedia, Seven Bridges of Königsberg (Euler, 1736)',
          url: 'https://en.wikipedia.org/wiki/Seven_Bridges_of_K%C3%B6nigsberg',
        },
        {
          label: 'Wikipedia, Poincaré conjecture (Perelman\'s proof)',
          url: 'https://en.wikipedia.org/wiki/Poincar%C3%A9_conjecture',
        },
      ],
    },
  ],
};
