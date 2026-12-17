export const DEEP_ADVANCED_P = {
  id: 'extra-advanced-physics-p',
  title: 'Advanced Physics: Quantum Error Correction',
  intro:
    'How many noisy qubits can be woven into one reliable one, and why a quantum computer needs a code to work at all.',
  topics: [
    {
      id: 'quantum-error-correction',
      title: 'Quantum Error Correction',
      kicker: 'Advanced Physics',
      minutes: 22,
      reviewed: false,
      story:
        'In 1994, Peter Shor at Bell Labs was thinking about how to protect a quantum state from noise. Classical computers copy a bit three times and take a majority vote. Quantum mechanics forbids copying: the no-cloning theorem says an unknown state cannot be duplicated. Worse, measuring a qubit to check it destroys the information stored in it. Shor found a way around both rules. He spread one qubit over nine entangled qubits and made measurements that revealed only whether an error had happened, not what the state was. A year later Andrew Steane found a seven-qubit version, and Alexei Kitaev introduced the toric code on a two-dimensional lattice. The idea became [[quantum error correction]]. With it came a theorem: below a certain physical error rate, adding more qubits can make the logical error rate arbitrarily small. That result turned quantum computing from a hope into an engineering target.',
      sections: [
        {
          heading: 'Why a quantum error is not just a flipped bit',
          body:
            'A classical bit is either 0 or 1, so the only error is a flip. A [[qubit]] can be in any superposition alpha |0> + beta |1>, and noise acts in three ways. A bit flip exchanges 0 and 1. A phase flip changes the sign of |1>, turning alpha |0> + beta |1> into alpha |0> minus beta |1>. A combined flip changes both. In density matrix language, the error can be any [[Pauli operator|pauli operator]]: identity, bit flip, phase flip or both. The general theory of [[decoherence]] says the environment couples to the qubit through some combination of these.\n\nA code must protect the two amplitudes alpha and beta without ever learning them. It does this by spreading the state across many physical qubits and storing the logical information in delicate correlations. The state of the logical qubit is never measured directly. Instead, the control system measures the code syndrome, a small set of [[stabiliser|stabiliser code]] generators that act like parity checks. A parity check answers a yes or no question about the pattern of errors, and the pattern depends on the error, not on the encoded state. That is the trick that lets the quantum information survive.',
        },
        {
          heading: 'A repetition code and its quantum cousin',
          body:
            'Start with three physical qubits and encode a logical bit as |000> or |111>. This is a simple repetition code. One bit flip produces |100>, |010> or |001>, and the parity checks can tell which qubit differs without revealing whether the logical bit was 0 or 1. Correct the single error and the state is restored. The same works for phase flips if the code is set up in the Hadamard basis.\n\nShor nine-qubit code stacked a three-qubit phase code inside a three-qubit bit-flip code, protecting against any single-qubit error. The [[stabiliser code]] formulation treats an error as a Pauli operator and a code as a commuting group of Pauli checks. A [[toric code]] places qubits on the edges of a square lattice and checks the parity around plaquettes and at vertices. The toric code is [[topological|topological qubit]]: the encoded information lives in global loops that cannot be destroyed by local errors. Kitaev showed that an error string has to wrap around the torus to flip the logical state, which costs a factor that grows with the lattice size.',
        },
        {
          heading: 'Worked example: how fast does the error rate fall?',
          body:
            'In the [[surface code]], a two-dimensional version of the toric code with open boundaries, the logical qubit is separated by a distance d, the length of the shortest error string that can flip it. The code corrects up to (d minus 1)/2 single-qubit errors. For small physical error probability p, the logical failure probability scales approximately as a binomial tail. For d = 3, it is about 3 p squared; for d = 5, about 10 p cubed; for d = 7, about 35 p to the fourth.\n\nPut p = 0.001. Then d = 3 gives 3 times 10^-6; d = 5 gives 10 times 10^-9; d = 7 gives 35 times 10^-12. Each increase of two in distance buys a factor of about p squared times a small factor, so if p is well below the threshold, the logical error rate plummets. Now put p = 0.01. Then d = 3 gives 3 times 10^-4; d = 5 gives 10^-5; d = 7 gives 3.5 times 10^-7. Still improving, but more slowly. Above a threshold around 1 percent for the surface code, the code makes things worse. The [[threshold theorem]] says that if all physical operations have error rates below a threshold, and below one well-defined threshold value, arbitrarily long quantum algorithms are possible with enough qubits. The catch is the overhead: for a target failure rate with p just under threshold, you may need millions of physical qubits.',
        },
        {
          heading: 'The experiments: logical beats physical',
          body:
            'The first demonstrations corrected a single error in a few qubits. The race turned to showing that a logical qubit can outperform the best physical qubits in the same device. In 2023, Google reported a distance-5 surface code on 49 data qubits and 24 measure qubits that reduced the logical error per cycle compared with a distance-3 code on the same chip. The margins were small, but the direction was right. In 2024, the same group introduced the Willow chip with distance-7 codes and reported that the logical error rate fell further as distance increased, showing operation below threshold.\n\nOther platforms moved too. A team at Harvard, MIT and QuEra demonstrated dozens of logical qubits in neutral-atom arrays. Quantinuum reported real-time error correction on trapped ions with very low error rates. The experiments are early: logical gate error rates need to fall many orders of magnitude before useful fault-tolerant algorithms run, and most groups have demonstrated memory or a few logical operations, not full logical circuits at scale. Still, the key sign is present. Scaling the code suppresses errors rather than adding them.',
        },
        {
          heading: 'Fault tolerance: errors in the error correction itself',
          body:
            'A [[logical qubit]] is only useful if the corrections themselves do not introduce more errors than they fix. Fault-tolerance theory treats the entire machine, including ancilla qubits, measurement devices and classical decoders, as part of the noisy system. The syndrome extraction circuit must be designed so that a single fault in the ancilla can produce at most a harmless set of data errors, not spread into a logical failure. This is done with careful circuit schedules and flagged checks.\n\nDecoding is the hard classical step. Given syndrome outcomes from many rounds, the decoder must guess the most likely pattern of errors. Surface code decoding maps to a matching problem on a graph and can be solved in real time, while better decoders based on belief propagation and neural networks reduce logical error rates further. For topological codes, the threshold depends on the circuit-level noise model and is roughly around 1 percent, which is why hardware teams focus on getting physical two-qubit gate errors well below that. Superconducting two-qubit gates are now around 0.1 to 0.5 percent in the best devices, and trapped-ion gates approach 0.1 percent or lower, so the margin is real but not generous.',
        },
        {
          heading: 'Codes tailored to the hardware',
          body:
            'The surface code is not the only choice. Quantum low-density parity-check codes, known as qLDPC codes, spread each logical qubit across fewer physical qubits than the surface code by connecting qubits over longer distances. In 2024 and 2025, several theoretical papers showed that families of qLDPC codes could achieve constant-rate encoding with good distance, and experimental groups began to explore their layouts. The catch is that they need connectivity and syndrome checks that are hard to implement in planar chips.\n\nOther designs use the physics of the hardware itself. Bosonic codes store a qubit in the energy levels of a microwave cavity, so a single photon loss is an error that can be detected and corrected with fewer hardware qubits. Cat codes and GKP codes have been demonstrated in superconducting circuits. [[Topological qubits|topological qubit]] based on Majorana modes promise hardware-level protection but remain unproven. No platform has a clear winning code yet, and the best choice probably depends on whether the machine prioritises gate speed, connectivity or coherence time.',
        },
        {
          heading: 'What makes this different from classical error correction',
          body:
            'Classical error correction protects bits, and quantum error correction protects amplitudes. Two differences change the engineering. First, the no-cloning theorem forbids backups, so errors must be corrected in place by producing a fresh encoded state. Second, measurement disturbs the state, so syndromes cannot be read without care: the checks must commute with each other and with the logical operators, and the measurement devices must be reset without revealing the encoded information. Quantum error correction is also more powerful than the classical kind in one sense: a classical code can copy, whereas a quantum code must route information through entanglement.\n\nThere is a deep conceptual link to physics. The same tensor network structure used to describe quantum error-correcting codes, with bulk degrees of freedom encoded in boundary correlations, appears in the [[holographic principle]] and in the AdS/CFT correspondence. In 2015, Almheiri, Dong and Harlow argued that a black hole behaves like a quantum error-correcting code: information that falls into the interior is spread over the Hawking radiation and can be recovered from it in principle. The code properties of the boundary explain why the interior is protected from local errors and why information can survive. This connection is one of the most striking transfers of ideas between computer science and quantum gravity.',
        },
        {
          heading: 'The road ahead',
          body:
            'The remaining problems are practical and deep. A useful fault-tolerant machine needs quantum error correction at a scale of thousands of logical qubits and millions of physical qubits, with gate and measurement errors well below threshold and reliable cryogenic engineering. The overhead is enormous: magic state distillation, needed for non-Clifford gates, is expensive, though code switching and new protocols are cutting it. Quantum error correction also demands new kinds of fault-tolerant compilation, where the compiler knows the code distance and schedules operations to respect it.\n\nOn the conceptual side, questions remain about whether certain hardware noise is biased in helpful ways, how to define thresholds for leakage to states outside the code space, and whether novel codes can reduce the overhead dramatically. But the basic theory is solid. Shor initial nine qubits have grown into a field that spans coding theory, computer science, condensed matter and high-energy physics. The message is clear: a quantum computer will not succeed by making qubits perfect. It will succeed by arranging many imperfect qubits so that their errors cancel, and the mathematics of how to do that is now known.',
        },
      ],
      connections: [
        'Quantum mechanics: no-cloning and measurement disturbance shape the design of every code.',
        'Computing: the threshold theorem makes large-scale quantum algorithms possible in principle.',
        'Quantum gravity: holographic codes connect error correction to black hole interiors.',
      ],
      uncertainty:
        'Small codes below threshold are demonstrated. Scaling to useful logical qubits and reducing overhead remain engineering challenges, and the best code family is not settled.',
      career:
        'Quantum hardware engineers, coding theorists, cryogenic engineers and experimentalists in superconducting, trapped-ion, neutral-atom and photonic platforms.',
      sources: [
        { label: 'Wikipedia, "Quantum error correction"', url: 'https://en.wikipedia.org/wiki/Quantum_error_correction' },
        { label: 'Shor, "Scheme for reducing decoherence in quantum computer memory", Phys. Rev. A 52 (1995)', url: 'https://doi.org/10.1103/PhysRevA.52.R2493' },
        { label: 'Wikipedia, "Surface code"', url: 'https://en.wikipedia.org/wiki/Quantum_error_correction#Surface_code' },
      ],
    },
  ],
};
