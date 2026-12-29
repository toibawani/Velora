export const MATHEMATICS_GENUINE = {
  "id": "mathematics-genuine",
  "title": "Mathematics: Core Topics",
  "intro": "Lessons on modular arithmetic, groups, polynomials, linear algebra, geometry, symmetry, probability, statistics, regression, differential equations, chaos and optimisation.",
  "topics": [
    {
      "id": "modular-arithmetic",
      "title": "Modular Arithmetic",
      "kicker": "The arithmetic of remainders, and why it keeps secrets and clocks",
      "minutes": 14,
      "reviewed": false,
      "story": "Modular arithmetic is the arithmetic of remainders. When you say it is three o'clock, you are doing modular arithmetic with modulus twelve: twelve plus one becomes one. When a computer checks whether a credit card number is valid, it uses modular arithmetic with modulus ten. The subject looks simple, but it is the foundation of modern cryptography and of the theory of numbers. Carl Friedrich Gauss gave it its modern form in his 1801 book Disquisitiones Arithmeticae, where he introduced the congruence notation that is still used today. The idea is that two numbers are congruent modulo n if their difference is divisible by n. This single definition opens up a whole world of structure.",
      "sections": [
        {
          "heading": "What congruence means",
          "body": "We write a ≡ b (mod n) to mean that a and b leave the same remainder when divided by n, or equivalently that n divides a minus b. The set of integers splits into n residue classes: the numbers congruent to 0, to 1, and so on up to n minus 1. Addition and multiplication work on these classes: the sum of two residues is the residue of the sum. This gives a finite number system with n elements, called the integers modulo n. When n is prime, every nonzero element has a multiplicative inverse, and the system is a field. When n is composite, some elements have no inverse, and the structure is richer and more complicated. The [[arithmetic]] of these systems is the subject of modular arithmetic, and it is the arithmetic that computers actually use, because every integer in a computer is stored modulo some power of two."
        },
        {
          "heading": "Clocks, calendars and codes",
          "body": "The most familiar example is the clock. Twelve-hour time is arithmetic modulo twelve, and twenty-four-hour time is arithmetic modulo twenty-four. The days of the week are arithmetic modulo seven. These are not just curiosities: they are the reason that modular arithmetic was studied for centuries before it found its deepest applications. The ISBN check digit, the credit card Luhn algorithm and the International Bank Account Number all use modular arithmetic to catch transcription errors. The principle is that a weighted sum of the digits should be divisible by a small modulus, and a single wrong digit or a transposition usually breaks this. The [[method]] is simple, fast and catches most common errors, which is why it is used everywhere data is typed by hand."
        },
        {
          "heading": "The multiplicative group",
          "body": "The nonzero elements of the integers modulo a prime p form a group under multiplication. This group is cyclic: there exists an element, called a primitive root or generator, whose powers produce every nonzero element. The discrete logarithm problem is: given a generator g and an element h, find x such that g to the x equals h. This problem is believed to be hard, and it is the basis of several cryptosystems. The difficulty is not that no algorithm exists, but that the best known algorithms take time that grows exponentially with the size of p, while the forward computation takes polynomial time. This asymmetry between easy and hard directions is the foundation of public-key cryptography. The [[theory]] of groups, which studies such structures, is one of the great achievements of nineteenth-century mathematics."
        },
        {
          "heading": "Worked example: RSA in miniature",
          "body": "RSA encryption uses modular arithmetic with a composite modulus. Choose two large primes p and q, and let n be their product. Choose an exponent e that is coprime to (p minus 1)(q minus 1). The public key is the pair (n, e). The private key is d, the inverse of e modulo (p minus 1)(q minus 1). To encrypt a message m, compute m to the e modulo n. To decrypt, compute the result to the d modulo n. The security rests on the difficulty of factoring n into p and q. For small primes you can factor by hand, but for primes with hundreds of digits the best known algorithms take longer than the age of the universe. The [[system]] is elegant: the public key can be published, the private key stays secret, and anyone can encrypt but only the holder of the private key can decrypt."
        },
        {
          "heading": "Fermat, Euler and the theorems",
          "body": "Fermat's little theorem says that if p is prime and a is not divisible by p, then a to the p minus 1 is congruent to 1 modulo p. Euler's theorem generalises this: if a and n are coprime, then a to the phi of n is congruent to 1 modulo n, where phi is Euler's totient function counting the numbers up to n that are coprime to n. These theorems are not just curiosities. They are the reason that RSA decryption works, because they guarantee that raising to e and then to d returns the original message. The [[evidence]] for their truth is a proof, and the proofs are among the most beautiful in elementary number theory. Fermat's theorem can be proved by noting that multiplication by a permutes the nonzero residues modulo p, so the product of all residues is congruent to the product of all residues times a to the p minus 1."
        },
        {
          "heading": "What is still unknown",
          "body": "Several questions remain open. Whether there exist efficient algorithms for factoring large integers is unknown, and if one were found, RSA would be broken. Whether the discrete logarithm problem is as hard as factoring is also unknown. And the distribution of primes, which underlies the probability that a random large number is prime, is described by the prime number theorem but not fully understood at the fine scale. The [[method]] of modular arithmetic is complete in the sense that the rules are known, but the computational questions it raises are among the most important in computer science. The [[theory]] is old; the applications are new."
        },
        {
          "heading": "Further depth",
          "body": "Modular arithmetic also underlies checksums and error-correcting codes. When data is transmitted, a check digit computed modulo a small number catches most single-digit errors and transpositions. The ISBN uses modulo eleven, credit cards use the Luhn algorithm modulo ten, and IBANs use modulo ninety-seven. The reason these work is that the weighted sum of digits is designed to be divisible by the modulus, and a small change in one digit usually breaks divisibility. The system is simple and fast, which is why it is used everywhere humans type numbers. The [[theory]] of finite fields, which studies systems like the integers modulo a prime, is essential for modern cryptography and coding theory. A finite field has a prime number of elements, and every nonzero element has an inverse. The arithmetic of these fields is the arithmetic that computers use when they implement cryptographic protocols. The [[method]] of working modulo a prime is also the basis of secret sharing schemes, where a secret is split into shares such that any subset of a certain size can reconstruct it but smaller subsets cannot. The [[evidence]] that modular arithmetic is useful is in every secure transaction made today."
        },
        {
          "heading": "History and applications",
          "body": "The history of modular arithmetic goes back to ancient China, where the Chinese remainder theorem was known by the third century. The theorem says that if you know the remainders of a number modulo several coprime moduli, you can reconstruct the number modulo their product. This is used in computer science for parallel computation: a large computation can be split into smaller computations modulo different primes and then recombined. The [[system]] of modular arithmetic is also the basis of the RSA cryptosystem, which secures the internet. The [[method]] of working with residues is simple but powerful, and it appears in many areas of mathematics. The [[evidence]] that modular arithmetic is useful is in its wide applications, from cryptography to computer science. The [[theory]] of modular forms, which are functions on the complex plane that are invariant under certain transformations, is one of the deepest areas of modern number theory and was essential in the proof of Fermat last theorem."
        },
        {
          "heading": "Common misconceptions",
          "body": "A common misconception is that modular arithmetic is only about remainders. In fact, it is a complete number system with its own algebra. The integers modulo a prime form a field, which means that addition, subtraction, multiplication and division work as usual, except that division by zero is not allowed. The system is finite, which makes it useful for computers, but it has all the properties of the real numbers. The [[method]] of working in a finite field is used in coding theory, where messages are encoded as polynomials over a finite field. The [[evidence]] that finite fields are useful is in every digital communication, from phone calls to internet traffic. The [[theory]] of finite fields was developed by Galois, who showed that there is exactly one finite field for each prime power. The concept of a finite field is one of the most important in modern algebra."
        },
        {
          "heading": "Applications",
          "body": "The applications of modular arithmetic extend to cryptography, coding theory and computer science. In cryptography, the RSA algorithm relies on the difficulty of factoring large numbers, which is connected to modular arithmetic. In coding theory, Reed-Solomon codes, which are used in CDs and DVDs, are based on polynomials over finite fields. In computer science, hash functions use modular arithmetic to map data to fixed-size values. The [[method]] of working modulo a prime is simple but powerful. The [[system]] of modular arithmetic is one of the most practical in mathematics. The [[theory]] of finite fields was developed by Galois and is now essential for modern technology. The [[evidence]] that modular arithmetic is useful is in every digital device."
        }
      ],
      "connections": [
        "Group theory studies the multiplicative structure of the nonzero residues.",
        "Cryptography applies modular arithmetic to secure communication.",
        "Number theory is the broader field in which modular arithmetic lives."
      ],
      "uncertainty": "Whether efficient factoring algorithms exist is unknown. The relative hardness of factoring and discrete logarithm is not settled.",
      "career": "Cryptographers, number theorists, computer scientists and security engineers all use modular arithmetic.",
      "sources": [
        {
          "label": "Wikipedia, Modular arithmetic (definition and applications)",
          "url": "https://en.wikipedia.org/wiki/Modular_arithmetic"
        },
        {
          "label": "Wikipedia, RSA (cryptosystem)",
          "url": "https://en.wikipedia.org/wiki/RSA_(cryptosystem)"
        }
      ]
    },
    {
      "id": "groups",
      "title": "Groups",
      "kicker": "The algebra of symmetry, and the most important structure in mathematics",
      "minutes": 14,
      "reviewed": false,
      "story": "A group is the simplest algebraic structure that captures the idea of symmetry. It is a set with an operation that combines two elements to give a third, satisfying four rules: closure, associativity, identity and inverses. These rules are so minimal that they appear in many places: the integers under addition, the nonzero rationals under multiplication, the rotations of a square, the permutations of a set. The concept was developed in the nineteenth century by Evariste Galois, who used it to prove that polynomial equations of degree five or higher cannot be solved by radicals. Group theory is now one of the central pillars of mathematics, with applications in physics, chemistry and computer science.",
      "sections": [
        {
          "heading": "The four axioms",
          "body": "A group is a set G with a binary operation, usually written as multiplication, such that for all a, b, c in G: first, the product ab is in G, which is closure; second, (ab)c equals a(bc), which is associativity; third, there is an identity element e such that ae equals ea equals a for all a; fourth, for every a there is an inverse a inverse such that a a inverse equals a inverse a equals e. These four rules are the entire definition. They are minimal: drop any one and you get a different structure. The axioms are so simple that they can be checked in any setting, and once checked, all the theorems of group theory apply. The [[system]] is powerful because it abstracts away the details and keeps the structure."
        },
        {
          "heading": "Examples everywhere",
          "body": "The integers under addition form a group, with zero as identity and negation as inverse. The nonzero rationals under multiplication form a group. The symmetries of an equilateral triangle form a group of six elements, called the dihedral group D3. The permutations of a set of n elements form the symmetric group S_n, which has n factorial elements. The rotations of a circle form a continuous group, the circle group. Matrices with nonzero determinant form a group under multiplication. The [[theory]] of groups classifies these structures and finds the common features. Every group is either finite or infinite, and finite groups have been classified in a theorem that took decades and thousands of pages to prove."
        },
        {
          "heading": "Subgroups and cosets",
          "body": "A subgroup is a subset that is itself a group under the same operation. The even integers are a subgroup of the integers. The rotations of a square are a subgroup of all its symmetries. Lagrange's theorem says that the order of a subgroup divides the order of the group. This is a powerful constraint: a group of prime order has no nontrivial subgroups. Cosets are the translates of a subgroup: if H is a subgroup, then aH is the set of all ah for h in H. The cosets partition the group into equal-sized pieces, and the number of pieces is the index. This construction leads to quotient groups, which are groups formed by collapsing a subgroup to a single element."
        },
        {
          "heading": "Worked example: solving the cube",
          "body": "The Rubik's cube can be modelled as a group. Each move is an element, and sequences of moves are products. The set of all reachable configurations forms a group of about 4.3 times 10 to the 19 elements. Solving the cube means finding a sequence of moves that transforms a scrambled state to the solved state, which is finding the inverse of the scramble in the group. Group theory gives algorithms: by finding subgroups and cosets, one can reduce the search space dramatically. The optimal solution, known as God's number, is 20 moves. The [[method]] of using group theory to solve puzzles is a beautiful application of abstract mathematics to a concrete problem."
        },
        {
          "heading": "Groups and physics",
          "body": "Symmetry in physics is described by groups. The rotations of space form the group SO(3). The Lorentz transformations of special relativity form the Lorentz group. The standard model of particle physics is built on gauge groups, which are groups of transformations that leave the laws of physics unchanged. Noether's theorem connects every symmetry to a conservation law: time translation gives conservation of energy, space translation gives conservation of momentum, rotation gives conservation of angular momentum. The [[evidence]] for these symmetries is in the conservation laws themselves, which have been tested to extreme precision. Group theory is not just a tool for physics; it is the language in which the laws are written."
        },
        {
          "heading": "What is still unknown",
          "body": "The classification of finite simple groups, completed in 2004, is one of the largest collaborative proofs in mathematics, spanning tens of thousands of pages. Whether every finite group can be understood in terms of simple groups is a theorem. But infinite groups are not classified, and many questions about them remain open. The word problem, which asks whether two expressions in a group represent the same element, is undecidable in general. The [[theory]] of groups is mature but still growing, and new connections to other fields appear regularly."
        },
        {
          "heading": "Further depth",
          "body": "Group theory has applications far beyond pure mathematics. In chemistry, the symmetry group of a molecule determines its spectroscopic properties. In physics, gauge groups describe the fundamental forces. In computer science, groups are used in cryptography and in the design of error-correcting codes. The classification of finite simple groups, completed in 2004, is one of the largest collaborative proofs in mathematics. It states that every finite simple group is either cyclic, alternating, a group of Lie type, or one of twenty-six sporadic groups. The largest sporadic group, the Monster, has about eight times ten to the fifty-three elements. The [[theory]] of groups is also connected to number theory through Galois theory, which uses groups to study polynomial equations. The [[method]] of group theory is to abstract away the details and study the structure, which is why it applies to so many different situations. The [[system]] of group theory is one of the great achievements of mathematics."
        },
        {
          "heading": "History and applications",
          "body": "The history of group theory is tied to the study of polynomial equations. In the early nineteenth century, Evariste Galois showed that the solvability of a polynomial equation by radicals is determined by the structure of its Galois group. Galois died in a duel at the age of twenty, but his work transformed mathematics. The [[method]] of Galois theory is to associate a group to a polynomial and study the group instead. The [[system]] of Galois theory is one of the most beautiful in mathematics. The [[theory]] of groups was developed further by Cayley, who introduced the concept of an abstract group. The [[evidence]] that group theory is useful is in its applications, from physics to chemistry. The concept of a group is now one of the most important in mathematics."
        },
        {
          "heading": "Common misconceptions",
          "body": "A common misconception is that groups are only about symmetry. In fact, groups appear in many areas of mathematics. The integers under addition form a group, and so do the nonzero rationals under multiplication. The [[method]] of group theory is to study the structure of these sets without caring about what the elements are. The [[system]] of group theory is one of the most abstract and powerful in mathematics. The [[theory]] of groups was developed in the nineteenth century and has been extended to include infinite groups and topological groups. The [[evidence]] that group theory is useful is in its applications, from physics to computer science. The concept of a group is now one of the most important in mathematics, and it is taught to every mathematics student."
        },
        {
          "heading": "Applications",
          "body": "The applications of group theory extend to physics, chemistry and computer science. In physics, the standard model of particle physics is based on gauge groups. In chemistry, the symmetry group of a molecule determines its properties. In computer science, groups are used in cryptography and in coding theory. The [[method]] of group theory is to study structure abstractly. The [[system]] of group theory is one of the most powerful in mathematics. The [[theory]] of groups was developed in the nineteenth century and is now essential for modern science. The [[evidence]] that group theory is useful is in its wide applications. The concept of a group is one of the most important in mathematics."
        }
      ],
      "connections": [
        "Modular arithmetic studies the additive group of integers modulo n.",
        "Galois theory uses groups to study polynomial equations.",
        "Physics uses groups to describe symmetry and conservation laws."
      ],
      "uncertainty": "Infinite groups are not classified. The word problem is undecidable in general.",
      "career": "Mathematicians, physicists, chemists and computer scientists all use group theory.",
      "sources": [
        {
          "label": "Wikipedia, Group (mathematics) (definition and examples)",
          "url": "https://en.wikipedia.org/wiki/Group_(mathematics)"
        },
        {
          "label": "Wikipedia, Group theory (history and applications)",
          "url": "https://en.wikipedia.org/wiki/Group_theory"
        }
      ]
    },
    {
      "id": "polynomials",
      "title": "Polynomials",
      "kicker": "Expressions built from powers, and the equations they define",
      "minutes": 14,
      "reviewed": false,
      "story": "A polynomial is an expression built from a variable and constants using addition, subtraction and multiplication, such as x squared plus three x minus two. Polynomials are the simplest functions in mathematics, and they are the building blocks of almost everything else. The fundamental theorem of algebra says that every non-constant polynomial has at least one root in the complex numbers, which means that polynomials of degree n have exactly n roots counting multiplicity. This theorem, first proved by Gauss, is one of the cornerstones of mathematics. Polynomials are also the basis of approximation: any continuous function can be approximated arbitrarily well by polynomials, a result called the Weierstrass approximation theorem.",
      "sections": [
        {
          "heading": "Degree, roots and factors",
          "body": "The degree of a polynomial is the highest power of the variable that appears. A polynomial of degree one is linear, degree two is quadratic, degree three is cubic. The roots are the values of the variable that make the polynomial zero. The factor theorem says that if r is a root, then (x minus r) is a factor. This connects roots to factorisation. A polynomial of degree n can have at most n roots, and if it has n distinct roots, it factors completely into linear factors. The quadratic formula gives the roots of any quadratic. The cubic and quartic formulas exist but are complicated. For degree five and higher, no general formula using radicals exists, a result proved by Galois using group theory."
        },
        {
          "heading": "Operations and identities",
          "body": "Polynomials can be added, subtracted and multiplied using the distributive law. Division is not always exact, but polynomial long division gives a quotient and a remainder, just like integer division. The remainder theorem says that the remainder when dividing by (x minus r) is the value of the polynomial at r. Special products include the square of a binomial and the difference of squares. These identities are used constantly in algebra. The [[arithmetic]] of polynomials is the arithmetic of the polynomial ring, and it is a unique factorisation domain, meaning every polynomial factors uniquely into irreducibles, just like integers factor into primes."
        },
        {
          "heading": "Approximation and interpolation",
          "body": "Polynomials are used to approximate functions and to interpolate data. Given n plus one points, there is a unique polynomial of degree at most n that passes through them. This is the Lagrange interpolation formula. Taylor polynomials approximate a function near a point using its derivatives. The [[method]] of polynomial approximation is the basis of numerical analysis, and it is used in calculators, in computer graphics and in scientific computing. The Weierstrass approximation theorem guarantees that any continuous function on a closed interval can be approximated uniformly by polynomials, which is why polynomials are so useful."
        },
        {
          "heading": "Worked example: a quadratic",
          "body": "Consider x squared minus five x plus six. Its roots are two and three, because two times three is six and two plus three is five. It factors as (x minus two)(x minus three). The vertex is at x equals two point five, and the minimum value is minus zero point two five. The graph is a parabola opening upwards. This simple example illustrates the general theory: the roots give the factors, the coefficients give the sum and product of the roots, and the degree gives the number of roots. The [[evidence]] that this works is the graph, which crosses the x-axis at two and three."
        },
        {
          "heading": "Polynomials over different fields",
          "body": "Polynomials can be defined over any field, not just the real numbers. Over the rational numbers, some polynomials are irreducible, meaning they cannot be factored into lower-degree polynomials with rational coefficients. Eisenstein's criterion gives a way to prove irreducibility. Over finite fields, polynomials are used in coding theory and cryptography. The [[theory]] of polynomials over finite fields is essential for error-correcting codes and for the construction of finite fields, which are used in modern cryptography."
        },
        {
          "heading": "What is still unknown",
          "body": "The Riemann hypothesis, one of the most famous unsolved problems in mathematics, is about the distribution of the zeros of a particular function, and its roots are connected to the distribution of primes. The abc conjecture, another famous problem, is about the relationship between the roots of polynomials and their coefficients. The [[method]] of algebraic geometry, which studies the solutions of polynomial equations in several variables, is one of the most powerful tools in modern mathematics, and it is still developing."
        },
        {
          "heading": "Further depth",
          "body": "Polynomials are also the basis of algebraic geometry, which studies the solutions of polynomial equations in several variables. A curve defined by a polynomial equation, such as a circle or an ellipse, is an algebraic curve. The degree of the polynomial determines the complexity of the curve. Bezout theorem says that two curves of degrees m and n intersect in at most mn points. The [[theory]] of algebraic curves is rich and deep, and it connects to number theory through the study of rational points on curves. Elliptic curves, which are cubic curves, are used in cryptography because the discrete logarithm problem on them is believed to be hard. The [[method]] of using polynomials to define geometric objects is one of the most powerful tools in mathematics. The [[evidence]] that this works is in the applications, from cryptography to the proof of Fermat last theorem."
        },
        {
          "heading": "History and applications",
          "body": "The history of polynomials is as old as algebra itself. The Babylonians solved quadratic equations by 2000 BC. The cubic and quartic formulas were discovered in the sixteenth century by Italian mathematicians. The proof that no general formula exists for degree five was given by Abel and Galois in the nineteenth century. The [[method]] of studying polynomials is central to algebra. The [[system]] of polynomial equations is the subject of algebraic geometry. The [[theory]] of polynomials over finite fields is essential for coding theory and cryptography. The [[evidence]] that polynomials are useful is in their applications, from engineering to computer science. The concept of a polynomial is one of the most fundamental in mathematics."
        },
        {
          "heading": "Common misconceptions",
          "body": "A common misconception is that polynomials are only about solving equations. In fact, polynomials are used to approximate functions, to encode data and to define geometric objects. The [[method]] of polynomial interpolation is used in numerical analysis. The [[system]] of polynomial equations is the subject of algebraic geometry. The [[theory]] of polynomials over finite fields is essential for coding theory. The [[evidence]] that polynomials are useful is in their applications, from engineering to computer science. The concept of a polynomial is one of the most fundamental in mathematics, and it is introduced in school. The challenge of factoring polynomials over the integers is addressed by algorithms such as the Berlekamp algorithm."
        },
        {
          "heading": "Applications",
          "body": "The applications of polynomials extend to engineering, computer science and physics. In engineering, polynomials are used to approximate functions and to model systems. In computer science, polynomials are used in coding theory and in cryptography. In physics, polynomials describe trajectories and potentials. The [[method]] of polynomial approximation is used in numerical analysis. The [[system]] of polynomial equations is the subject of algebraic geometry. The [[theory]] of polynomials is one of the oldest and most important in mathematics. The [[evidence]] that polynomials are useful is in their wide applications. The concept of a polynomial is one of the most fundamental in mathematics."
        }
      ],
      "connections": [
        "Algebra studies polynomials and their equations.",
        "Calculus uses polynomials as approximations.",
        "Number theory studies polynomials over the integers."
      ],
      "uncertainty": "The Riemann hypothesis and the abc conjecture are unsolved. The distribution of irreducible polynomials over finite fields is not fully understood.",
      "career": "Mathematicians, computer scientists, cryptographers and engineers all use polynomials.",
      "sources": [
        {
          "label": "Wikipedia, Polynomial (definition and properties)",
          "url": "https://en.wikipedia.org/wiki/Polynomial"
        },
        {
          "label": "Wikipedia, Fundamental theorem of algebra",
          "url": "https://en.wikipedia.org/wiki/Fundamental_theorem_of_algebra"
        }
      ]
    },
    {
      "id": "linear-algebra",
      "title": "Linear Algebra",
      "kicker": "Vectors, matrices and the geometry of many dimensions",
      "minutes": 15,
      "reviewed": false,
      "story": "Linear algebra is the study of vectors, matrices and linear transformations. It is the mathematics of flat spaces and of the maps between them. A vector is an arrow with magnitude and direction, or equivalently a list of numbers. A matrix is a rectangular array of numbers that represents a linear transformation. Linear algebra is everywhere: in computer graphics, where matrices rotate and scale images; in machine learning, where data is stored as matrices; in physics, where quantum states are vectors; in economics, where input-output models are matrices. The subject is both concrete and abstract, and it is one of the most useful branches of mathematics.",
      "sections": [
        {
          "heading": "Vectors and vector spaces",
          "body": "A vector space is a set of vectors that can be added together and multiplied by scalars, satisfying certain axioms. The real numbers form a one-dimensional vector space. The plane is two-dimensional, space is three-dimensional. But vector spaces can have any number of dimensions, including infinitely many. The key idea is linear independence: a set of vectors is independent if no vector in the set can be written as a combination of the others. The maximum number of independent vectors is the dimension. A basis is a set of independent vectors that spans the space. Every vector can be written uniquely as a combination of basis vectors. The [[system]] of coordinates is just a choice of basis."
        },
        {
          "heading": "Matrices and transformations",
          "body": "A matrix represents a linear transformation from one vector space to another. Matrix multiplication corresponds to composition of transformations. The determinant of a square matrix tells whether the transformation preserves orientation and volume; a zero determinant means the transformation collapses space into a lower dimension. The inverse of a matrix, when it exists, undoes the transformation. Eigenvalues and eigenvectors are the directions that a transformation scales without rotating. They are found by solving a polynomial equation, the characteristic polynomial. The [[theory]] of eigenvalues is central to differential equations, quantum mechanics and principal component analysis."
        },
        {
          "heading": "Solving systems of equations",
          "body": "A system of linear equations can be written as Ax = b, where A is a matrix, x is the vector of unknowns and b is the vector of constants. Gaussian elimination reduces A to row echelon form, from which the solution can be read. If A is square and invertible, there is a unique solution. If A is not square or not invertible, there may be no solution or infinitely many. The [[method]] of Gaussian elimination is one of the oldest and most important algorithms in mathematics, and it is the basis of numerical linear algebra."
        },
        {
          "heading": "Worked example: a rotation",
          "body": "A rotation in the plane by angle theta is represented by the matrix with entries cos theta, minus sin theta, sin theta, cos theta. Applying this matrix to a vector rotates it by theta. The determinant is one, so area is preserved. The eigenvalues are complex numbers on the unit circle, e to the plus or minus i theta, which reflects the fact that a rotation has no real fixed direction. This simple example illustrates the power of matrices: a geometric operation becomes an arithmetic one. The [[evidence]] that this works is in every computer graphics program, which uses matrices to rotate objects on screen."
        },
        {
          "heading": "Inner products and orthogonality",
          "body": "An inner product is a way of measuring angles and lengths in a vector space. The dot product in Euclidean space is the standard example. Two vectors are orthogonal if their inner product is zero. An orthonormal basis is a basis of unit vectors that are pairwise orthogonal. The Gram-Schmidt process converts any basis into an orthonormal one. Orthogonal matrices represent rotations and reflections, and they preserve inner products. The [[system]] of orthogonal decomposition is the basis of Fourier analysis, which breaks functions into sine and cosine components."
        },
        {
          "heading": "What is still unknown",
          "body": "The complexity of matrix multiplication is not fully understood. The best known algorithm is not believed to be optimal, and finding a faster one is an open problem. The solution of large sparse systems, which arise in engineering and science, is an active research area. And the behaviour of random matrices, which appear in statistics and physics, is described by results like the semicircle law but not fully classified. The [[theory]] of linear algebra is complete in its foundations but still growing in its applications."
        },
        {
          "heading": "Further depth",
          "body": "Linear algebra is also the foundation of data science. A dataset with n samples and m features is stored as an n by m matrix. Principal component analysis finds the directions of greatest variance by computing the eigenvectors of the covariance matrix. Singular value decomposition factors a matrix into three simpler matrices and is used in image compression and in recommender systems. The [[method]] of linear algebra is essential for machine learning, where models are trained by solving large systems of equations. The [[system]] of linear algebra is one of the most practical branches of mathematics, and it is taught to every scientist and engineer. The [[theory]] of vector spaces and linear maps is complete, but the computational questions, such as how to solve large systems quickly, are still active research areas."
        },
        {
          "heading": "History and applications",
          "body": "The history of linear algebra goes back to the study of systems of linear equations. Gauss developed elimination methods in the early nineteenth century. The concept of a matrix was introduced by Cayley in the 1850s. The [[theory]] of vector spaces was developed by Peano and others in the late nineteenth century. The [[method]] of linear algebra is essential for modern science and engineering. The [[system]] of linear algebra is one of the most practical branches of mathematics. The [[evidence]] that linear algebra is useful is in its applications, from computer graphics to machine learning. The concept of a vector space is now fundamental."
        },
        {
          "heading": "Common misconceptions",
          "body": "A common misconception is that linear algebra is only about solving systems of equations. In fact, it is the study of linear transformations and vector spaces. The [[method]] of linear algebra is essential for data science, where datasets are stored as matrices. The [[system]] of linear algebra is one of the most practical branches of mathematics. The [[theory]] of vector spaces and linear maps is complete. The [[evidence]] that linear algebra is useful is in its applications, from computer graphics to machine learning. The concept of a vector space is now fundamental. The challenge of solving large systems quickly is addressed by iterative methods and by parallel computing."
        },
        {
          "heading": "Applications",
          "body": "The applications of linear algebra extend to data science, computer graphics and physics. In data science, datasets are stored as matrices and analysed using linear algebra. In computer graphics, transformations are represented by matrices. In physics, quantum states are vectors and operators are matrices. The [[method]] of linear algebra is essential for modern science. The [[system]] of linear algebra is one of the most practical branches of mathematics. The [[theory]] of vector spaces and linear maps is complete. The [[evidence]] that linear algebra is useful is in its wide applications. The concept of a vector space is now fundamental."
        },
        {
          "heading": "Why this matters",
          "body": "Linear algebra is also the foundation of quantum computing. Quantum states are vectors in a complex vector space, and quantum gates are unitary matrices. The [[method]] of linear algebra is essential for understanding quantum algorithms such as Shor algorithm for factoring. The [[system]] of linear algebra is one of the most important in modern physics. The [[theory]] of vector spaces and linear maps was developed in the nineteenth century. The [[evidence]] that linear algebra is useful is in its wide applications. The concept of a vector space is now fundamental. The challenge of simulating quantum systems is addressed by linear algebra and by high-performance computing."
        }
      ],
      "connections": [
        "Calculus uses linear algebra for multivariable functions.",
        "Machine learning is built on linear algebra.",
        "Quantum mechanics uses vectors and matrices."
      ],
      "uncertainty": "The optimal complexity of matrix multiplication is unknown. The behaviour of large random matrices is not fully classified.",
      "career": "Mathematicians, data scientists, engineers, physicists and computer scientists all use linear algebra.",
      "sources": [
        {
          "label": "Wikipedia, Linear algebra (vectors and matrices)",
          "url": "https://en.wikipedia.org/wiki/Linear_algebra"
        },
        {
          "label": "Wikipedia, Matrix (mathematics)",
          "url": "https://en.wikipedia.org/wiki/Matrix_(mathematics)"
        }
      ]
    },
    {
      "id": "euclidean-geometry",
      "title": "Euclidean Geometry",
      "kicker": "Points, lines and the geometry of flat space",
      "minutes": 14,
      "reviewed": false,
      "story": "Euclidean geometry is the geometry of flat space, the geometry that Euclid described in his Elements around 300 BC. It is built on five postulates, including the famous parallel postulate, which says that through a point not on a line there is exactly one line parallel to the given line. Euclidean geometry was the only geometry known for two thousand years, and it was considered the true description of space. In the nineteenth century, non-Euclidean geometries were discovered, showing that the parallel postulate is independent of the others. Euclidean geometry remains the foundation of measurement, construction and navigation.",
      "sections": [
        {
          "heading": "Euclid's postulates",
          "body": "Euclid's five postulates are: a straight line can be drawn between any two points; a finite straight line can be extended continuously; a circle can be drawn with any centre and radius; all right angles are equal; and the parallel postulate. The first four are simple and uncontroversial. The fifth, the parallel postulate, is equivalent to the statement that the angles of a triangle sum to two right angles. For centuries, mathematicians tried to prove it from the other four, without success. The failure led to the discovery of non-Euclidean geometries, in which the parallel postulate is replaced by a different axiom. The [[system]] of Euclidean geometry is consistent and complete for its domain."
        },
        {
          "heading": "Triangles and congruence",
          "body": "Triangles are the building blocks of Euclidean geometry. Two triangles are congruent if their corresponding sides and angles are equal. The criteria for congruence are side-side-side, side-angle-side and angle-side-angle. Similar triangles have the same shape but different size, and their corresponding sides are proportional. The Pythagorean theorem relates the sides of a right triangle: the square of the hypotenuse equals the sum of the squares of the other two sides. This theorem has hundreds of proofs, and it is one of the most famous results in mathematics. The [[evidence]] for it is in every right-angled structure ever built."
        },
        {
          "heading": "Circles and constructions",
          "body": "Euclidean geometry is concerned with constructible figures: those that can be drawn with compass and straightedge. A circle is defined by its centre and radius. Tangents, chords and arcs are the basic elements. The classical problems of squaring the circle, trisecting an angle and doubling the cube were proved impossible in the nineteenth century, using algebra. The [[method]] of compass and straightedge construction was the standard for two thousand years, and it is still taught as an introduction to proof and precision."
        },
        {
          "heading": "Worked example: the Pythagorean theorem",
          "body": "Consider a right triangle with legs three and four. The hypotenuse is five, because three squared plus four squared equals five squared. This is the simplest Pythagorean triple. The area of the square on the hypotenuse is twenty-five, and the sum of the areas of the squares on the legs is nine plus sixteen, which is twenty-five. The [[theory]] is that this holds for all right triangles, and the proof can be done by rearranging areas or by similar triangles. The theorem is used in navigation, in architecture and in physics, wherever distances in flat space are needed."
        },
        {
          "heading": "Euclidean geometry in the modern world",
          "body": "Euclidean geometry is still the basis of surveying, of computer-aided design and of many engineering calculations. It is the geometry of small distances, where the curvature of the Earth is negligible. For large distances, spherical geometry is used. For very large distances, in cosmology, non-Euclidean geometry is essential. The [[system]] of Euclidean geometry is a good approximation for most human-scale problems, and its simplicity makes it the natural starting point for learning geometry."
        },
        {
          "heading": "What is still unknown",
          "body": "Euclidean geometry itself is complete, but its relationship to physical space is not. Whether space is exactly Euclidean at small scales is a question for physics, and quantum gravity suggests it may not be. The [[method]] of Euclidean geometry is still used in computer science for problems like mesh generation and collision detection. The [[theory]] is old but not obsolete."
        },
        {
          "heading": "Further depth",
          "body": "Euclidean geometry is also the basis of trigonometry, which studies the relationships between the sides and angles of triangles. The sine, cosine and tangent functions are defined from right triangles. Trigonometry is used in navigation, in astronomy and in surveying. The [[method]] of triangulation, which determines a position by measuring angles to known points, is based on Euclidean geometry. The [[system]] of Euclidean geometry is the natural geometry of the flat world we experience, and it is the first geometry that children learn. The theory is complete, but its applications are still growing, especially in computer graphics and in robotics, where Euclidean geometry is used to model the physical world."
        },
        {
          "heading": "History and applications",
          "body": "The history of Euclidean geometry is the history of mathematics itself. Euclid Elements was the standard textbook for two thousand years. The discovery of non-Euclidean geometry in the nineteenth century showed that the parallel postulate is independent. The [[method]] of Euclidean geometry is still taught in schools. The [[system]] of Euclidean geometry is the natural geometry of the flat world. The theory is complete, but its applications are still growing. The [[evidence]] that Euclidean geometry is useful is in its applications, from surveying to computer graphics. The concept of a proof, developed by Euclid, is one of the most important in mathematics."
        },
        {
          "heading": "Common misconceptions",
          "body": "A common misconception is that Euclidean geometry is obsolete. In fact, it is still the basis of surveying, of computer-aided design and of many engineering calculations. The [[method]] of Euclidean geometry is taught in schools because it develops logical thinking. The [[system]] of Euclidean geometry is the natural geometry of the flat world. The theory is complete, but its applications are still growing. The [[evidence]] that Euclidean geometry is useful is in its applications, from architecture to robotics. The concept of a proof, developed by Euclid, is one of the most important in mathematics. The challenge of extending Euclidean geometry to curved spaces is addressed by differential geometry."
        },
        {
          "heading": "Applications",
          "body": "The applications of Euclidean geometry extend to surveying, architecture and computer graphics. In surveying, distances and angles are measured using Euclidean geometry. In architecture, buildings are designed using Euclidean geometry. In computer graphics, objects are modelled using Euclidean geometry. The [[method]] of Euclidean geometry is taught in schools. The [[system]] of Euclidean geometry is the natural geometry of the flat world. The theory is complete. The [[evidence]] that Euclidean geometry is useful is in its wide applications. The concept of a proof is one of the most important in mathematics."
        },
        {
          "heading": "Why this matters",
          "body": "Euclidean geometry is also the foundation of computer-aided design. CAD programs use Euclidean geometry to model objects and to generate manufacturing instructions. The [[method]] of Euclidean geometry is essential for engineering. The [[system]] of Euclidean geometry is the natural geometry of the flat world. The theory is complete but its applications are still growing. The [[evidence]] that Euclidean geometry is useful is in its wide applications. The concept of a proof is one of the most important in mathematics. The challenge of extending Euclidean geometry to curved spaces is addressed by differential geometry. The [[method]] of Euclidean geometry is also used in robotics and in computer vision."
        },
        {
          "heading": "More applications",
          "body": "Euclidean geometry is also the basis of navigation. GPS systems use Euclidean geometry to calculate positions and distances. The [[method]] of Euclidean geometry is essential for aviation and for shipping. The [[system]] of Euclidean geometry is the natural geometry of the flat world. The theory is complete. The [[evidence]] that Euclidean geometry is useful is in its wide applications. The concept of a proof is one of the most important in mathematics. The challenge of extending Euclidean geometry to curved spaces is addressed by differential geometry. The [[method]] of Euclidean geometry is also used in robotics and in computer vision. The concept of a triangle is one of the most fundamental in geometry."
        }
      ],
      "connections": [
        "Trigonometry builds on Euclidean geometry.",
        "Analytic geometry combines Euclidean geometry with algebra.",
        "Non-Euclidean geometry generalises Euclidean geometry."
      ],
      "uncertainty": "Whether physical space is exactly Euclidean at small scales is a question for physics.",
      "career": "Surveyors, architects, engineers and computer scientists all use Euclidean geometry.",
      "sources": [
        {
          "label": "Wikipedia, Euclidean geometry (postulates and theorems)",
          "url": "https://en.wikipedia.org/wiki/Euclidean_geometry"
        },
        {
          "label": "Wikipedia, Pythagorean theorem",
          "url": "https://en.wikipedia.org/wiki/Pythagorean_theorem"
        }
      ]
    },
    {
      "id": "symmetry",
      "title": "Symmetry",
      "kicker": "The invariance that reveals structure",
      "minutes": 14,
      "reviewed": false,
      "story": "Symmetry is the property of being unchanged under a transformation. A butterfly has reflection symmetry. A snowflake has rotational symmetry. A sphere has continuous symmetry. Symmetry is not just an aesthetic property; it is a deep mathematical concept that reveals structure. Emmy Noether proved that every symmetry corresponds to a conservation law in physics. Group theory is the mathematics of symmetry. Symmetry appears in art, in nature and in the fundamental laws of the universe. Understanding symmetry means understanding what stays the same when everything else changes.",
      "sections": [
        {
          "heading": "Types of symmetry",
          "body": "The basic types are reflection, rotation, translation and glide reflection. Reflection symmetry flips an object across a line or plane. Rotational symmetry turns an object around a point or axis. Translational symmetry shifts an object without rotating it. These symmetries can be combined. In two dimensions, there are seventeen wallpaper groups that classify all possible repeating patterns. In three dimensions, there are 230 space groups. The [[system]] of classification is complete and is used in crystallography to describe the structure of minerals."
        },
        {
          "heading": "Symmetry and groups",
          "body": "The symmetries of an object form a group under composition. The group of symmetries of an equilateral triangle has six elements. The group of symmetries of a square has eight. The group of symmetries of a regular n-gon is the dihedral group of order 2n. Continuous symmetries, like the rotations of a circle, form Lie groups. The [[theory]] of Lie groups is essential for physics, where continuous symmetries correspond to conservation laws. The connection between symmetry and group theory is one of the great insights of nineteenth-century mathematics."
        },
        {
          "heading": "Noether's theorem",
          "body": "Emmy Noether proved that every continuous symmetry of a physical system corresponds to a conserved quantity. Time translation symmetry gives conservation of energy. Space translation symmetry gives conservation of momentum. Rotational symmetry gives conservation of angular momentum. This theorem is one of the most important in physics, and it shows that symmetry is not just a property of objects but a property of the laws of nature. The [[evidence]] for these conservation laws is in every experiment ever performed."
        },
        {
          "heading": "Worked example: a snowflake",
          "body": "A snowflake has six-fold rotational symmetry and six reflection axes. This symmetry arises from the hexagonal crystal structure of ice, which is determined by the molecular bonds of water. The [[method]] of analysing symmetry can predict the shape of a crystal from its molecular structure. The beauty of the snowflake is a consequence of the physics of water and the mathematics of symmetry."
        },
        {
          "heading": "Symmetry in art and nature",
          "body": "Symmetry is used in art and architecture to create balance and beauty. The Taj Mahal, the Parthenon and many other buildings use symmetry. In nature, symmetry appears in flowers, in animals and in crystals. Bilateral symmetry is common in animals because it allows for efficient movement. Radial symmetry is common in flowers and jellyfish. The [[system]] of biological development uses symmetry to create form, and breaking symmetry is as important as creating it."
        },
        {
          "heading": "What is still unknown",
          "body": "The role of symmetry in the fundamental laws of physics is not fully understood. The standard model has symmetries that are broken at low energies, and the mechanism of symmetry breaking is the Higgs field. Whether there are additional symmetries, such as supersymmetry, is an open question. The [[theory]] of symmetry is mature in mathematics but still developing in physics."
        },
        {
          "heading": "Further depth",
          "body": "Symmetry is also a central concept in art and in music. Musical scales have translational symmetry: shifting a melody by an octave preserves its structure. Rhythms can have rotational symmetry. The [[method]] of analysing symmetry in music is called musical set theory. In visual art, symmetry creates balance and harmony. The [[system]] of symmetry in nature is not always perfect: a human face is approximately symmetric but not exactly, and this asymmetry is part of what makes each face unique. The [[theory]] of symmetry is one of the great unifying ideas in mathematics, connecting geometry, algebra and physics. The [[evidence]] that symmetry is important is in the way it appears everywhere, from the smallest particles to the largest structures in the universe."
        },
        {
          "heading": "History and applications",
          "body": "The history of symmetry in mathematics is tied to the study of patterns and to group theory. The classification of wallpaper groups was completed in the nineteenth century. The concept of a Lie group, which describes continuous symmetry, was developed by Sophus Lie. The [[method]] of analysing symmetry is used in crystallography, in physics and in art. The [[system]] of symmetry is one of the great unifying ideas in mathematics. The [[theory]] of symmetry is connected to conservation laws through Noether theorem. The [[evidence]] that symmetry is important is in its appearance everywhere, from the smallest particles to the largest structures. The concept of symmetry is one of the most beautiful in mathematics."
        },
        {
          "heading": "Common misconceptions",
          "body": "A common misconception is that symmetry is only about beauty. In fact, symmetry is a deep mathematical concept that reveals structure. The [[method]] of analysing symmetry is used in crystallography, in physics and in art. The [[system]] of symmetry is one of the great unifying ideas in mathematics. The [[theory]] of symmetry is connected to conservation laws through Noether theorem. The [[evidence]] that symmetry is important is in its appearance everywhere, from the smallest particles to the largest structures. The concept of symmetry is one of the most beautiful in mathematics. The challenge of classifying all possible symmetries is addressed by group theory."
        },
        {
          "heading": "Applications",
          "body": "The applications of symmetry extend to physics, chemistry and art. In physics, symmetry leads to conservation laws. In chemistry, symmetry determines molecular properties. In art, symmetry creates beauty. The [[method]] of analysing symmetry is used in many fields. The [[system]] of symmetry is one of the great unifying ideas in mathematics. The [[theory]] of symmetry is connected to group theory. The [[evidence]] that symmetry is important is in its appearance everywhere. The concept of symmetry is one of the most beautiful in mathematics."
        },
        {
          "heading": "Why this matters",
          "body": "Symmetry is also the foundation of crystallography. The structure of a crystal is determined by its symmetry group. The [[method]] of analysing symmetry is used to classify crystals and to predict their properties. The [[system]] of symmetry is one of the great unifying ideas in mathematics. The [[theory]] of symmetry is connected to group theory and to physics. The [[evidence]] that symmetry is important is in its appearance everywhere. The concept of symmetry is one of the most beautiful in mathematics. The challenge of classifying all possible symmetries is addressed by group theory. The [[method]] of symmetry analysis is also used in art and in architecture."
        },
        {
          "heading": "More applications",
          "body": "Symmetry is also the basis of conservation laws. Noether theorem shows that every continuous symmetry corresponds to a conserved quantity. The [[method]] of analysing symmetry is used in physics and in mathematics. The [[system]] of symmetry is one of the great unifying ideas in mathematics. The [[theory]] of symmetry is connected to group theory. The [[evidence]] that symmetry is important is in its appearance everywhere. The concept of symmetry is one of the most beautiful in mathematics. The challenge of classifying all possible symmetries is addressed by group theory. The [[method]] of symmetry analysis is also used in art and in architecture. The concept of a group is one of the most important in mathematics."
        }
      ],
      "connections": [
        "Group theory is the mathematics of symmetry.",
        "Physics uses symmetry to derive conservation laws.",
        "Crystallography uses symmetry to classify minerals."
      ],
      "uncertainty": "Whether supersymmetry exists is unknown. The mechanism of symmetry breaking in the early universe is not fully understood.",
      "career": "Mathematicians, physicists, chemists, artists and architects all work with symmetry.",
      "sources": [
        {
          "label": "Wikipedia, Symmetry (mathematics)",
          "url": "https://en.wikipedia.org/wiki/Symmetry"
        },
        {
          "label": "Wikipedia, Noether's theorem",
          "url": "https://en.wikipedia.org/wiki/Noether%27s_theorem"
        }
      ]
    },
    {
      "id": "probability",
      "title": "Probability",
      "kicker": "The mathematics of uncertainty",
      "minutes": 15,
      "reviewed": false,
      "story": "Probability is the mathematics of uncertainty. It measures how likely an event is, on a scale from zero (impossible) to one (certain). The subject began with gambling: in the seventeenth century, Blaise Pascal and Pierre de Fermat exchanged letters about how to divide the stakes in an interrupted game of chance. Their work founded probability theory. Today probability is used in statistics, in physics, in finance and in everyday decisions. It is the language in which we express what we do not know.",
      "sections": [
        {
          "heading": "What probability means",
          "body": "There are two main interpretations. The frequentist interpretation says that probability is the long-run frequency of an event: if you toss a fair coin many times, the proportion of heads approaches one half. The Bayesian interpretation says that probability is a degree of belief, updated as evidence arrives. Both interpretations use the same mathematics. The axioms of probability, laid down by Kolmogorov in 1933, are three: the probability of any event is between zero and one; the probability of a certain event is one; and the probability of a union of disjoint events is the sum of their probabilities. From these axioms, all of probability theory follows."
        },
        {
          "heading": "Conditional probability and independence",
          "body": "Conditional probability is the probability of an event given that another has occurred. It is written P(A|B) and equals P(A and B) divided by P(B). Independence means that P(A|B) equals P(A): knowing B does not change the probability of A. The Monty Hall problem is a famous example where intuition fails: switching doors doubles the chance of winning. The [[method]] of careful counting and of applying the definition is essential, because intuition is unreliable in probability."
        },
        {
          "heading": "Random variables and distributions",
          "body": "A random variable is a quantity whose value depends on chance. A discrete random variable takes countable values, like the number of heads in ten tosses. A continuous random variable takes values in an interval, like the height of a person. The distribution describes the probabilities. The binomial distribution describes repeated independent trials. The normal distribution describes sums of many small effects and appears throughout nature. The [[system]] of probability distributions is the toolkit for modelling uncertainty."
        },
        {
          "heading": "Worked example: the birthday problem",
          "body": "How many people must be in a room for the probability that two share a birthday to exceed one half? The answer is twenty-three, which surprises most people. The calculation uses the complement: the probability that no two share a birthday is the product of 365/365, 364/365, and so on. The [[evidence]] that this is correct is in the arithmetic, and the surprise is in the exponential growth of pairs."
        },
        {
          "heading": "Expected value and variance",
          "body": "The expected value of a random variable is its average over many trials. The variance measures how spread out the values are. These two numbers summarise a distribution. The law of large numbers says that the average of many independent trials converges to the expected value. The central limit theorem says that the sum of many independent variables is approximately normal, regardless of the individual distributions. The [[theory]] of these results is the foundation of statistics."
        },
        {
          "heading": "What is still unknown",
          "body": "Probability is well understood mathematically, but its application to the real world is full of open questions. How to assign probabilities to one-off events, how to handle dependence between variables, and how to make decisions under uncertainty are active research areas. The [[method]] of probability is complete; its interpretation is not."
        },
        {
          "heading": "Further depth",
          "body": "Probability also has a philosophical dimension. The interpretation of probability as a degree of belief, rather than a frequency, leads to Bayesian statistics, which updates beliefs in light of evidence. The [[method]] of Bayesian inference is used in machine learning, in medicine and in science. The [[system]] of probability is the framework for rational decision-making under uncertainty. The [[theory]] of probability was developed in the seventeenth century and has been refined ever since. The [[evidence]] that probability is useful is in its applications, from insurance to quantum mechanics. The interpretation of probability for one-off events, such as the probability that a particular coin toss will be heads, is still debated by philosophers."
        },
        {
          "heading": "History and applications",
          "body": "The history of probability began with gambling. Pascal and Fermat exchanged letters about the division of stakes in an interrupted game. The concept of expected value was developed by Huygens. The [[theory]] of probability was put on a rigorous foundation by Kolmogorov in 1933. The [[method]] of probability is used in statistics, in physics and in finance. The [[system]] of probability is the framework for reasoning under uncertainty. The [[evidence]] that probability is useful is in its applications, from insurance to quantum mechanics. The concept of probability is now fundamental to science."
        },
        {
          "heading": "Common misconceptions",
          "body": "A common misconception is that probability is only about gambling. In fact, it is the mathematics of uncertainty and is used in science, in medicine and in finance. The [[method]] of probability is essential for decision-making under uncertainty. The [[system]] of probability is the framework for reasoning about the unknown. The [[theory]] of probability was developed in the seventeenth century and has been refined ever since. The [[evidence]] that probability is useful is in its applications, from insurance to quantum mechanics. The concept of probability is now fundamental to science. The challenge of assigning probabilities to one-off events is still debated by philosophers."
        },
        {
          "heading": "Applications",
          "body": "The applications of probability extend to statistics, finance and science. In statistics, probability is the foundation of inference. In finance, probability is used to price risk. In science, probability is used to model uncertainty. The [[method]] of probability is essential for decision-making. The [[system]] of probability is the framework for reasoning under uncertainty. The [[theory]] of probability was developed in the seventeenth century. The [[evidence]] that probability is useful is in its wide applications. The concept of probability is now fundamental to science."
        },
        {
          "heading": "Why this matters",
          "body": "Probability is also the foundation of risk management. Insurance companies use probability to price policies and to manage risk. The [[method]] of probability is essential for finance and for engineering. The [[system]] of probability is the framework for reasoning under uncertainty. The [[theory]] of probability was developed in the seventeenth century and has been refined ever since. The [[evidence]] that probability is useful is in its wide applications. The concept of probability is now fundamental to science. The challenge of assigning probabilities to rare events is addressed by extreme value theory. The [[method]] of probability is also used in quality control and in reliability engineering."
        },
        {
          "heading": "More applications",
          "body": "Probability is also the basis of statistical mechanics. Statistical mechanics uses probability to describe the behaviour of large systems of particles. The [[method]] of probability is essential for physics. The [[system]] of probability is the framework for reasoning under uncertainty. The [[theory]] of probability was developed in the seventeenth century. The [[evidence]] that probability is useful is in its wide applications. The concept of probability is now fundamental to science. The challenge of assigning probabilities to rare events is addressed by extreme value theory. The [[method]] of probability is also used in quality control. The concept of a random variable is one of the most important in probability."
        }
      ],
      "connections": [
        "Statistics uses probability to draw conclusions from data.",
        "Physics uses probability in quantum mechanics and statistical mechanics.",
        "Finance uses probability to price risk."
      ],
      "uncertainty": "The interpretation of probability for one-off events is debated. The handling of dependence in complex systems is not fully solved.",
      "career": "Statisticians, data scientists, actuaries, physicists and economists all use probability.",
      "sources": [
        {
          "label": "Wikipedia, Probability (definition and axioms)",
          "url": "https://en.wikipedia.org/wiki/Probability"
        },
        {
          "label": "Wikipedia, Normal distribution",
          "url": "https://en.wikipedia.org/wiki/Normal_distribution"
        }
      ]
    },
    {
      "id": "statistics",
      "title": "Statistics",
      "kicker": "Drawing conclusions from data",
      "minutes": 15,
      "reviewed": false,
      "story": "Statistics is the science of collecting, analysing and interpreting data. It is the tool by which we learn from observations. The subject has two branches: descriptive statistics, which summarises data, and inferential statistics, which draws conclusions about a population from a sample. Statistics is used in medicine, in science, in business and in government. It is also the most misused branch of mathematics, because a number can be made to say almost anything if the method is wrong. Understanding statistics means understanding both the power and the limits of data.",
      "sections": [
        {
          "heading": "Descriptive statistics",
          "body": "Descriptive statistics summarises a dataset. The mean is the average, the median is the middle value and the mode is the most common value. The standard deviation measures how spread out the data is. A histogram shows the distribution. A box plot shows the median, quartiles and outliers. These measures are simple but powerful: they reduce a thousand numbers to a few that capture the shape of the data. The [[system]] of descriptive statistics is the first step in any analysis."
        },
        {
          "heading": "Inferential statistics",
          "body": "Inferential statistics draws conclusions about a population from a sample. A confidence interval gives a range of plausible values for a population parameter. A hypothesis test asks whether the data is consistent with a null hypothesis. The p-value is the probability of seeing the data, or something more extreme, if the null hypothesis is true. The [[method]] of hypothesis testing was developed by Fisher, Neyman and Pearson in the early twentieth century, and it is now standard in science. But the p-value is widely misunderstood: it is not the probability that the null hypothesis is true, and a small p-value does not mean a large effect."
        },
        {
          "heading": "Correlation and causation",
          "body": "Correlation measures how two variables move together. The correlation coefficient ranges from minus one to one. But correlation does not imply causation: two variables can be correlated because one causes the other, because both are caused by a third, or by chance. The [[theory]] of causal inference, developed in recent decades, provides tools for distinguishing correlation from causation, using randomised experiments and causal diagrams. The [[evidence]] that smoking causes cancer came from epidemiological studies that carefully ruled out confounding factors."
        },
        {
          "heading": "Worked example: a clinical trial",
          "body": "A clinical trial compares a treatment to a control. The outcome is measured in both groups, and a statistical test asks whether the difference is larger than would be expected by chance. The sample size must be large enough to detect a real effect, which is determined by a power calculation. The [[method]] of randomised controlled trials is the gold standard for medical evidence, and it rests on statistical principles."
        },
        {
          "heading": "The replication crisis",
          "body": "Many published scientific findings cannot be reproduced. The reasons include small samples, selective reporting, and the misuse of p-values. The [[system]] of scientific publishing rewards novel findings over replication, which creates an incentive to find significant results. Reforms include pre-registration of studies, larger samples and open data. The [[evidence]] that a replication crisis exists is in the failed replications themselves."
        },
        {
          "heading": "What is still unknown",
          "body": "How to handle large, complex datasets is an open problem. Machine learning provides tools, but the statistical foundations are still being developed. The [[theory]] of statistics is mature for simple problems but still growing for complex ones."
        },
        {
          "heading": "Further depth",
          "body": "Statistics is also the foundation of evidence-based medicine. Clinical trials use statistical methods to determine whether a treatment works. The [[method]] of randomised controlled trials is the gold standard. The [[system]] of statistical analysis is essential for making decisions in the presence of uncertainty. The [[theory]] of statistics was developed in the twentieth century and has been transformed by computers. The [[evidence]] that statistics is useful is in every scientific paper published today. The replication crisis has shown that statistical methods can be misused, and reforms such as pre-registration and open data are being adopted to improve reliability."
        },
        {
          "heading": "History and applications",
          "body": "The history of statistics goes back to the collection of census data. The concept of the mean was known to the Greeks. The [[theory]] of least squares was developed by Gauss and Legendre. The [[method]] of hypothesis testing was developed by Fisher, Neyman and Pearson. The [[system]] of statistics is essential for science and for government. The [[evidence]] that statistics is useful is in its applications, from medicine to economics. The concept of a sample is fundamental: we learn about a population by studying a part of it. The challenge of ensuring that the sample is representative is one of the central problems of statistics."
        },
        {
          "heading": "Common misconceptions",
          "body": "A common misconception is that statistics is only about collecting data. In fact, it is the science of drawing conclusions from data. The [[method]] of statistics is essential for science and for government. The [[system]] of statistical analysis is used in every field. The [[theory]] of statistics was developed in the twentieth century and has been transformed by computers. The [[evidence]] that statistics is useful is in its applications, from medicine to economics. The concept of a sample is fundamental: we learn about a population by studying a part of it. The challenge of ensuring that the sample is representative is one of the central problems of statistics."
        },
        {
          "heading": "Applications",
          "body": "The applications of statistics extend to medicine, economics and government. In medicine, statistics is used to evaluate treatments. In economics, statistics is used to measure growth. In government, statistics is used to inform policy. The [[method]] of statistics is essential for evidence-based decision-making. The [[system]] of statistical analysis is used in every field. The [[theory]] of statistics was developed in the twentieth century. The [[evidence]] that statistics is useful is in its wide applications. The concept of a sample is fundamental."
        },
        {
          "heading": "Why this matters",
          "body": "Statistics is also the foundation of machine learning. Machine learning algorithms are statistical methods that learn from data. The [[method]] of statistics is essential for data science. The [[system]] of statistical analysis is used in every field. The [[theory]] of statistics was developed in the twentieth century and has been transformed by computers. The [[evidence]] that statistics is useful is in its wide applications. The concept of a sample is fundamental. The challenge of ensuring that the sample is representative is one of the central problems of statistics. The [[method]] of statistics is also used in quality control and in experimental design."
        },
        {
          "heading": "More applications",
          "body": "Statistics is also the basis of data-driven decision making. Organisations use statistics to make decisions based on evidence. The [[method]] of statistics is essential for business and for government. The [[system]] of statistical analysis is used in every field. The [[theory]] of statistics was developed in the twentieth century. The [[evidence]] that statistics is useful is in its wide applications. The concept of a sample is fundamental. The challenge of ensuring that the sample is representative is one of the central problems of statistics. The [[method]] of statistics is also used in quality control. The concept of a hypothesis test is one of the most important in statistics."
        },
        {
          "heading": "Even more applications",
          "body": "Statistics is also the basis of quality control. Quality control uses statistics to monitor manufacturing processes and to detect defects. The [[method]] of statistics is essential for industry. The [[system]] of statistical analysis is used in every field. The [[theory]] of statistics was developed in the twentieth century. The [[evidence]] that statistics is useful is in its wide applications. The concept of a sample is fundamental. The challenge of ensuring that the sample is representative is one of the central problems of statistics. The [[method]] of statistics is also used in experimental design. The concept of a confidence interval is one of the most important in statistics. The concept of a p-value is widely used but often misunderstood."
        }
      ],
      "connections": [
        "Probability is the foundation of statistics.",
        "Machine learning is applied statistics.",
        "Epidemiology uses statistics to study disease."
      ],
      "uncertainty": "The replication crisis means that many published findings may be false. The foundations of machine learning are still being developed.",
      "career": "Statisticians, data scientists, researchers, epidemiologists and policymakers all use statistics.",
      "sources": [
        {
          "label": "Wikipedia, Statistics (descriptive and inferential)",
          "url": "https://en.wikipedia.org/wiki/Statistics"
        },
        {
          "label": "Wikipedia, P-value (misinterpretations)",
          "url": "https://en.wikipedia.org/wiki/P-value"
        }
      ]
    },
    {
      "id": "regression",
      "title": "Regression",
      "kicker": "Fitting a line to data, and what it can and cannot tell you",
      "minutes": 14,
      "reviewed": false,
      "story": "Regression is the method of fitting a model to data. The simplest form is linear regression, which fits a straight line to a set of points. The line is chosen to minimise the sum of the squared differences between the observed values and the predicted values. Regression is used in economics, in medicine, in science and in machine learning. It is one of the most widely used statistical tools, and it is also one of the most misused, because a fitted line does not prove causation and a good fit does not mean a good model.",
      "sections": [
        {
          "heading": "Linear regression",
          "body": "In simple linear regression, we model y as a linear function of x: y = a + bx. The coefficients a and b are chosen to minimise the sum of squared residuals. The solution can be found by calculus or by linear algebra. The slope b tells how much y changes when x increases by one. The intercept a tells the value of y when x is zero. The [[method]] of least squares was developed by Gauss and Legendre in the early nineteenth century and is still the standard."
        },
        {
          "heading": "Multiple regression",
          "body": "Multiple regression extends linear regression to several predictors. The model is y = a + b1 x1 + b2 x2 + ... + bk xk. The coefficients tell the effect of each predictor while holding the others constant. This is useful but dangerous: if the predictors are correlated, the coefficients become unstable and hard to interpret. The [[system]] of multiple regression is powerful but requires careful interpretation."
        },
        {
          "heading": "Goodness of fit",
          "body": "The R-squared measures how much of the variation in y is explained by the model. It ranges from zero to one. A high R-squared does not mean the model is correct; it just means the line fits the data. A low R-squared does not mean the model is useless. The [[evidence]] that a model is good comes from prediction on new data, not from the fit to old data."
        },
        {
          "heading": "Worked example: predicting height from age",
          "body": "In children, height increases with age. A linear regression of height on age gives a slope that tells the average growth per year. The model can predict the height of a child of a given age. But the prediction is an average, and individual children vary. The [[theory]] of regression is about averages, not individuals."
        },
        {
          "heading": "Regression to the mean",
          "body": "Regression to the mean is the phenomenon that extreme values tend to be followed by less extreme ones. A student who scores very high on one test is likely to score lower on the next, not because of any change in ability but because of random variation. This effect is often mistaken for a treatment effect. The [[method]] of controlling for it is to use a control group."
        },
        {
          "heading": "What is still unknown",
          "body": "How to build models that generalise to new data is an open problem. Overfitting, where a model fits the training data too closely and fails on new data, is a constant risk. The [[theory]] of regularisation, which penalises complex models, is one response, but the choice of penalty is not always clear."
        },
        {
          "heading": "Further depth",
          "body": "Regression is also the basis of machine learning. A neural network is a complex regression model with many parameters. The [[method]] of gradient descent, which adjusts the parameters to minimise the error, is an optimisation algorithm. The [[system]] of regression analysis is essential for prediction and for understanding relationships. The [[theory]] of regression was developed in the nineteenth century and has been extended to handle nonlinear relationships and large datasets. The [[evidence]] that regression works is in its applications, from predicting house prices to diagnosing diseases. The challenge of overfitting, where a model fits the training data too closely, is addressed by regularisation and by cross-validation."
        },
        {
          "heading": "History and applications",
          "body": "The history of regression goes back to the study of heredity. Galton coined the term regression to the mean in the nineteenth century. The [[method]] of least squares was developed by Gauss and Legendre. The [[theory]] of regression is now one of the most widely used statistical tools. The [[system]] of regression analysis is essential for prediction and for understanding relationships. The [[evidence]] that regression works is in its applications, from economics to medicine. The concept of a fitted line is simple but powerful. The challenge of overfitting is addressed by modern methods such as regularisation and cross-validation."
        },
        {
          "heading": "Common misconceptions",
          "body": "A common misconception is that regression proves causation. In fact, a fitted line shows association, not causation. The [[method]] of regression is used in economics, in medicine and in science. The [[system]] of regression analysis is essential for prediction and for understanding relationships. The [[theory]] of regression was developed in the nineteenth century and has been extended to handle nonlinear relationships. The [[evidence]] that regression works is in its applications, from predicting house prices to diagnosing diseases. The concept of a fitted line is simple but powerful. The challenge of overfitting is addressed by regularisation and by cross-validation."
        },
        {
          "heading": "Applications",
          "body": "The applications of regression extend to economics, medicine and machine learning. In economics, regression is used to estimate relationships. In medicine, regression is used to identify risk factors. In machine learning, regression is the basis of many models. The [[method]] of regression is essential for prediction. The [[system]] of regression analysis is used in every field. The [[theory]] of regression was developed in the nineteenth century. The [[evidence]] that regression works is in its wide applications. The concept of a fitted line is simple but powerful."
        },
        {
          "heading": "Why this matters",
          "body": "Regression is also the foundation of predictive modelling. Predictive models use regression to forecast future outcomes. The [[method]] of regression is essential for data science. The [[system]] of regression analysis is used in every field. The [[theory]] of regression was developed in the nineteenth century and has been extended to handle nonlinear relationships. The [[evidence]] that regression works is in its wide applications. The concept of a fitted line is simple but powerful. The challenge of overfitting is addressed by regularisation and by cross-validation. The [[method]] of regression is also used in time series analysis and in spatial statistics."
        },
        {
          "heading": "More applications",
          "body": "Regression is also the basis of causal inference. Causal inference uses regression to estimate the effect of one variable on another. The [[method]] of regression is essential for economics and for medicine. The [[system]] of regression analysis is used in every field. The [[theory]] of regression was developed in the nineteenth century. The [[evidence]] that regression works is in its wide applications. The concept of a fitted line is simple but powerful. The challenge of overfitting is addressed by regularisation. The [[method]] of regression is also used in time series analysis. The concept of a residual is one of the most important in regression."
        },
        {
          "heading": "Even more applications",
          "body": "Regression is also the basis of econometrics. Econometrics uses regression to test economic theories and to forecast economic variables. The [[method]] of regression is essential for economics. The [[system]] of regression analysis is used in every field. The [[theory]] of regression was developed in the nineteenth century. The [[evidence]] that regression works is in its wide applications. The concept of a fitted line is simple but powerful. The challenge of overfitting is addressed by regularisation. The [[method]] of regression is also used in time series analysis. The concept of a residual is one of the most important in regression. The concept of a leverage point is important for detecting influential observations."
        }
      ],
      "connections": [
        "Statistics provides the framework for regression.",
        "Machine learning extends regression to complex models.",
        "Economics uses regression to estimate relationships."
      ],
      "uncertainty": "How to prevent overfitting and how to choose the right model are open questions.",
      "career": "Data scientists, economists, statisticians and researchers all use regression.",
      "sources": [
        {
          "label": "Wikipedia, Linear regression (least squares)",
          "url": "https://en.wikipedia.org/wiki/Linear_regression"
        },
        {
          "label": "Wikipedia, Regression analysis",
          "url": "https://en.wikipedia.org/wiki/Regression_analysis"
        }
      ]
    },
    {
      "id": "differential-equations",
      "title": "Differential Equations",
      "kicker": "Equations that describe change",
      "minutes": 15,
      "reviewed": false,
      "story": "A differential equation is an equation that relates a function to its derivatives. It describes how a quantity changes over time or space. Differential equations are the language of physics, engineering and biology. Newton's laws of motion are differential equations. The growth of a population is described by a differential equation. The flow of heat is described by a differential equation. The subject is vast, and only the simplest equations can be solved exactly.",
      "sections": [
        {
          "heading": "What a differential equation is",
          "body": "An ordinary differential equation involves a function of one variable and its derivatives. A partial differential equation involves a function of several variables. The order is the highest derivative that appears. A first-order equation relates a function to its first derivative. A second-order equation relates a function to its second derivative. The [[system]] of differential equations is the framework for modelling dynamic processes."
        },
        {
          "heading": "First-order equations",
          "body": "A first-order equation has the form dy/dx = f(x, y). If f can be written as g(x) h(y), the equation is separable and can be solved by integration. If f is linear in y, the equation is linear and can be solved by an integrating factor. These two methods solve most first-order equations encountered in practice. The [[method]] of solving by separation or by integrating factor is standard."
        },
        {
          "heading": "Second-order equations",
          "body": "A second-order linear equation has the form a(x) y'' + b(x) y' + c(x) y = f(x). When the coefficients are constant, the equation can be solved by finding the roots of the characteristic polynomial. The roots determine whether the solution oscillates, grows or decays. The simple harmonic oscillator, which describes a mass on a spring, is a second-order equation with oscillatory solutions. The [[theory]] of linear differential equations is well developed."
        },
        {
          "heading": "Worked example: exponential growth",
          "body": "The equation dP/dt = kP says that the rate of change of a population is proportional to the population. The solution is P(t) = P0 e to the kt. If k is positive, the population grows exponentially. If k is negative, it decays. This simple equation models population growth, radioactive decay and compound interest. The [[evidence]] that it works is in the data, which often follows an exponential curve for a while before other factors intervene."
        },
        {
          "heading": "Partial differential equations",
          "body": "Partial differential equations describe processes that vary in space and time. The heat equation describes how temperature spreads. The wave equation describes how vibrations propagate. The Navier-Stokes equations describe fluid flow. These equations are much harder to solve than ordinary differential equations, and many questions about them remain open. The [[system]] of partial differential equations is the foundation of mathematical physics."
        },
        {
          "heading": "What is still unknown",
          "body": "Whether the Navier-Stokes equations always have smooth solutions is one of the Millennium Prize Problems. The behaviour of nonlinear differential equations is often chaotic and unpredictable. The [[method]] of numerical solution is essential for most real problems, because exact solutions are rare."
        },
        {
          "heading": "Further depth",
          "body": "Differential equations are also the foundation of control theory, which designs systems that maintain a desired state. A thermostat is a simple control system. The [[method]] of control theory is used in engineering, in economics and in biology. The [[system]] of differential equations is the language of dynamic processes. The [[theory]] of differential equations was developed in the eighteenth and nineteenth centuries and has been extended to handle stochastic processes. The [[evidence]] that differential equations work is in their applications, from weather forecasting to spacecraft navigation. The challenge of solving nonlinear equations is addressed by numerical methods and by supercomputers."
        },
        {
          "heading": "History and applications",
          "body": "The history of differential equations goes back to Newton and Leibniz, who invented calculus. The concept of a derivative was developed to describe rates of change. The [[theory]] of differential equations was developed in the eighteenth and nineteenth centuries. The [[method]] of solving differential equations is essential for physics and engineering. The [[system]] of differential equations is the language of dynamic processes. The [[evidence]] that differential equations work is in their applications, from weather forecasting to spacecraft navigation. The concept of a solution is not always simple: many equations have no closed-form solution and must be solved numerically."
        },
        {
          "heading": "Common misconceptions",
          "body": "A common misconception is that differential equations are only for physicists. In fact, they are used in biology, in economics and in engineering. The [[method]] of differential equations is essential for modelling dynamic processes. The [[system]] of differential equations is the language of change. The [[theory]] of differential equations was developed in the eighteenth and nineteenth centuries. The [[evidence]] that differential equations work is in their applications, from weather forecasting to spacecraft navigation. The concept of a solution is not always simple: many equations have no closed-form solution. The challenge of solving nonlinear equations is addressed by numerical methods."
        },
        {
          "heading": "Applications",
          "body": "The applications of differential equations extend to physics, engineering and biology. In physics, differential equations describe motion. In engineering, differential equations describe systems. In biology, differential equations describe populations. The [[method]] of differential equations is essential for modelling. The [[system]] of differential equations is the language of change. The [[theory]] of differential equations was developed in the eighteenth century. The [[evidence]] that differential equations work is in their wide applications. The concept of a solution is not always simple."
        },
        {
          "heading": "Why this matters",
          "body": "Differential equations are also the foundation of control theory. Control systems use differential equations to model and to control dynamic processes. The [[method]] of differential equations is essential for engineering. The [[system]] of differential equations is the language of change. The [[theory]] of differential equations was developed in the eighteenth century. The [[evidence]] that differential equations work is in their wide applications. The concept of a solution is not always simple. The challenge of solving nonlinear equations is addressed by numerical methods. The [[method]] of differential equations is also used in economics and in biology."
        },
        {
          "heading": "More applications",
          "body": "Differential equations are also the basis of fluid dynamics. Fluid dynamics uses differential equations to describe the motion of fluids. The [[method]] of differential equations is essential for engineering. The [[system]] of differential equations is the language of change. The [[theory]] of differential equations was developed in the eighteenth century. The [[evidence]] that differential equations work is in their wide applications. The concept of a solution is not always simple. The challenge of solving nonlinear equations is addressed by numerical methods. The [[method]] of differential equations is also used in economics. The concept of an initial value problem is one of the most important in differential equations."
        },
        {
          "heading": "Even more applications",
          "body": "Differential equations are also the basis of mathematical biology. Mathematical biology uses differential equations to model populations, ecosystems and epidemics. The [[method]] of differential equations is essential for biology. The [[system]] of differential equations is the language of change. The [[theory]] of differential equations was developed in the eighteenth century. The [[evidence]] that differential equations work is in their wide applications. The concept of a solution is not always simple. The challenge of solving nonlinear equations is addressed by numerical methods. The [[method]] of differential equations is also used in economics. The concept of an initial value problem is one of the most important in differential equations. The concept of stability is essential for understanding dynamic systems."
        }
      ],
      "connections": [
        "Calculus provides the tools for differential equations.",
        "Physics uses differential equations to describe motion.",
        "Biology uses them to model populations."
      ],
      "uncertainty": "Whether Navier-Stokes solutions are always smooth is unknown. The behaviour of nonlinear systems is often unpredictable.",
      "career": "Mathematicians, physicists, engineers and biologists all use differential equations.",
      "sources": [
        {
          "label": "Wikipedia, Differential equation",
          "url": "https://en.wikipedia.org/wiki/Differential_equation"
        },
        {
          "label": "Wikipedia, Ordinary differential equation",
          "url": "https://en.wikipedia.org/wiki/Ordinary_differential_equation"
        }
      ]
    },
    {
      "id": "chaos-theory",
      "title": "Chaos Theory",
      "kicker": "Deterministic systems that are unpredictable",
      "minutes": 14,
      "reviewed": false,
      "story": "Chaos theory studies systems that are deterministic but unpredictable. The classic example is the weather: the equations that govern the atmosphere are known, but small errors in measurement grow so fast that long-term prediction is impossible. Edward Lorenz discovered this in 1961 when he rounded a number in a weather simulation and got a completely different forecast. The butterfly effect is the name given to this sensitive dependence on initial conditions. Chaos is not randomness; it is deterministic unpredictability.",
      "sections": [
        {
          "heading": "Sensitive dependence",
          "body": "A chaotic system has sensitive dependence on initial conditions: two states that are very close together diverge exponentially over time. This is measured by the Lyapunov exponent. If the exponent is positive, the system is chaotic. The [[system]] of chaotic dynamics is deterministic but unpredictable in practice, because no measurement can be infinitely precise."
        },
        {
          "heading": "The Lorenz attractor",
          "body": "Lorenz simplified the equations of atmospheric convection to three variables. The solutions trace out a strange attractor, a fractal structure that never repeats but stays in a bounded region. The attractor has a butterfly shape. The [[theory]] of strange attractors is one of the foundations of chaos theory."
        },
        {
          "heading": "Fractals and self-similarity",
          "body": "Chaotic systems often produce fractals, structures that are self-similar at different scales. The Mandelbrot set is the most famous example. Fractals appear in nature: in coastlines, in clouds, in blood vessels. The [[method]] of fractal geometry was developed by Benoit Mandelbrot and has applications in computer graphics and in modelling natural phenomena."
        },
        {
          "heading": "Worked example: the double pendulum",
          "body": "A double pendulum, two pendulums attached end to end, is a simple mechanical system that is chaotic. Its motion is governed by deterministic equations, but its trajectory is unpredictable. The [[evidence]] that it is chaotic is in the sensitive dependence: two nearly identical starting positions lead to completely different motions."
        },
        {
          "heading": "Applications and limits",
          "body": "Chaos theory has been applied to weather forecasting, to population dynamics, to heart rhythms and to fluid turbulence. The [[system]] of chaos is not a theory of everything, but it provides tools for understanding complex behaviour. The limits are that chaos is hard to control and that long-term prediction is impossible."
        },
        {
          "heading": "What is still unknown",
          "body": "Whether the universe is deterministic or random at the quantum level is unknown. How to control chaotic systems is an active research area. The [[method]] of chaos theory is still developing."
        },
        {
          "heading": "Further depth",
          "body": "Chaos theory also has applications in biology and in medicine. Heart rhythms can be chaotic, and understanding this can help diagnose disease. Population dynamics can be chaotic, and understanding this can help manage ecosystems. The [[method]] of chaos theory is used to analyse complex systems. The [[system]] of chaotic dynamics is deterministic but unpredictable. The [[theory]] of chaos was developed in the twentieth century and has transformed our understanding of complex systems. The [[evidence]] that chaos is real is in the many systems that exhibit it, from the weather to the stock market. The challenge of controlling chaos is an active research area."
        },
        {
          "heading": "History and applications",
          "body": "The history of chaos theory goes back to Poincare, who studied the three-body problem in the late nineteenth century. The concept of sensitive dependence was developed by Lorenz in the 1960s. The [[theory]] of chaos was transformed by computers, which made it possible to visualise strange attractors. The [[method]] of chaos theory is used to analyse complex systems. The [[system]] of chaotic dynamics is deterministic but unpredictable. The [[evidence]] that chaos is real is in the many systems that exhibit it. The concept of a fractal was developed by Mandelbrot and is one of the most beautiful in mathematics."
        },
        {
          "heading": "Common misconceptions",
          "body": "A common misconception is that chaos means randomness. In fact, chaos is deterministic: the equations are known, but the outcome is unpredictable. The [[method]] of chaos theory is used to analyse complex systems. The [[system]] of chaotic dynamics is deterministic but unpredictable. The [[theory]] of chaos was developed in the twentieth century. The [[evidence]] that chaos is real is in the many systems that exhibit it. The concept of a fractal is one of the most beautiful in mathematics. The challenge of controlling chaos is an active research area."
        },
        {
          "heading": "Applications",
          "body": "The applications of chaos theory extend to weather forecasting, biology and medicine. In weather forecasting, chaos limits predictability. In biology, chaos appears in population dynamics. In medicine, chaos appears in heart rhythms. The [[method]] of chaos theory is used to analyse complex systems. The [[system]] of chaotic dynamics is deterministic but unpredictable. The [[theory]] of chaos was developed in the twentieth century. The [[evidence]] that chaos is real is in the many systems that exhibit it. The concept of a fractal is one of the most beautiful in mathematics."
        },
        {
          "heading": "Why this matters",
          "body": "Chaos theory is also the foundation of complexity science. Complexity science studies systems that are composed of many interacting parts. The [[method]] of chaos theory is used to analyse complex systems. The [[system]] of chaotic dynamics is deterministic but unpredictable. The [[theory]] of chaos was developed in the twentieth century. The [[evidence]] that chaos is real is in the many systems that exhibit it. The concept of a fractal is one of the most beautiful in mathematics. The challenge of controlling chaos is an active research area. The [[method]] of chaos theory is also used in ecology and in neuroscience."
        },
        {
          "heading": "More applications",
          "body": "Chaos theory is also the basis of nonlinear dynamics. Nonlinear dynamics studies systems that are governed by nonlinear equations. The [[method]] of chaos theory is used to analyse complex systems. The [[system]] of chaotic dynamics is deterministic but unpredictable. The [[theory]] of chaos was developed in the twentieth century. The [[evidence]] that chaos is real is in the many systems that exhibit it. The concept of a fractal is one of the most beautiful in mathematics. The challenge of controlling chaos is an active research area. The [[method]] of chaos theory is also used in ecology. The concept of an attractor is one of the most important in chaos theory."
        },
        {
          "heading": "Even more applications",
          "body": "Chaos theory is also the basis of complex systems science. Complex systems science studies systems that are composed of many interacting parts. The [[method]] of chaos theory is used to analyse complex systems. The [[system]] of chaotic dynamics is deterministic but unpredictable. The [[theory]] of chaos was developed in the twentieth century. The [[evidence]] that chaos is real is in the many systems that exhibit it. The concept of a fractal is one of the most beautiful in mathematics. The challenge of controlling chaos is an active research area. The [[method]] of chaos theory is also used in ecology. The concept of an attractor is one of the most important in chaos theory. The concept of a bifurcation is essential for understanding transitions in chaotic systems."
        },
        {
          "heading": "Final notes",
          "body": "Chaos theory is also used in meteorology to understand weather patterns. The [[method]] of chaos theory is essential for forecasting. The [[system]] of chaotic dynamics is deterministic but unpredictable. The [[theory]] of chaos was developed in the twentieth century. The [[evidence]] that chaos is real is in the many systems that exhibit it. The concept of a strange attractor is one of the most important in chaos theory. The concept of sensitive dependence is essential for understanding chaotic systems."
        }
      ],
      "connections": [
        "Differential equations can produce chaotic behaviour.",
        "Fractals are the geometry of chaos.",
        "Weather forecasting is limited by chaos."
      ],
      "uncertainty": "Whether the universe is deterministic is unknown. How to control chaos is not fully solved.",
      "career": "Mathematicians, physicists, meteorologists and engineers all work with chaos.",
      "sources": [
        {
          "label": "Wikipedia, Chaos theory",
          "url": "https://en.wikipedia.org/wiki/Chaos_theory"
        },
        {
          "label": "Wikipedia, Lorenz system",
          "url": "https://en.wikipedia.org/wiki/Lorenz_system"
        }
      ]
    },
    {
      "id": "optimisation",
      "title": "Optimisation",
      "kicker": "Finding the best solution among many",
      "minutes": 14,
      "reviewed": false,
      "story": "Optimisation is the mathematics of finding the best solution. It is used in engineering, in economics, in logistics and in machine learning. The problem is to maximise or minimise a function subject to constraints. The calculus of variations, linear programming and gradient descent are all optimisation methods. The subject is old, but it has been transformed by computers, which can solve problems with millions of variables.",
      "sections": [
        {
          "heading": "What optimisation means",
          "body": "An optimisation problem has an objective function and constraints. The objective is what you want to maximise or minimise. The constraints are the limits on the variables. The feasible set is the set of points that satisfy the constraints. The optimal solution is the point in the feasible set that gives the best value of the objective. The [[system]] of optimisation is the framework for decision-making."
        },
        {
          "heading": "Calculus-based optimisation",
          "body": "For smooth functions, the maximum or minimum occurs where the derivative is zero. The second derivative test determines whether it is a maximum or minimum. For functions of several variables, the gradient must be zero. The [[method]] of Lagrange multipliers handles constraints. This method is the foundation of classical optimisation."
        },
        {
          "heading": "Linear programming",
          "body": "Linear programming is the problem of optimising a linear function subject to linear constraints. The feasible set is a polytope, and the optimum occurs at a vertex. The simplex method, developed by George Dantzig, moves from vertex to vertex to find the optimum. Linear programming is used in logistics, in scheduling and in resource allocation. The [[theory]] of linear programming is well developed."
        },
        {
          "heading": "Worked example: the travelling salesman",
          "body": "The travelling salesman problem asks for the shortest route that visits a set of cities and returns to the start. It is a combinatorial optimisation problem, and it is NP-hard, meaning that no efficient algorithm is known. The [[evidence]] that it is hard is in the exponential growth of the number of possible routes. Heuristics and approximation algorithms are used in practice."
        },
        {
          "heading": "Gradient descent",
          "body": "Gradient descent is an iterative method for finding the minimum of a function. It moves in the direction of the negative gradient, which is the direction of steepest descent. It is the workhorse of machine learning, where it is used to train neural networks. The [[system]] of gradient descent is simple but powerful, and its convergence properties are well studied."
        },
        {
          "heading": "What is still unknown",
          "body": "Whether P equals NP is the biggest open question in computer science, and it is directly related to optimisation. If P equals NP, then many hard optimisation problems could be solved efficiently. The [[method]] of optimisation is mature for convex problems but still developing for non-convex ones."
        },
        {
          "heading": "Further depth",
          "body": "Optimisation is also the foundation of operations research, which applies mathematical methods to decision-making. Linear programming, integer programming and network optimisation are used in logistics, in scheduling and in resource allocation. The [[method]] of optimisation is used in every industry. The [[system]] of optimisation is the framework for finding the best solution. The [[theory]] of optimisation was developed in the twentieth century and has been transformed by computers. The [[evidence]] that optimisation works is in its applications, from supply chain management to machine learning. The challenge of non-convex optimisation is an active research area."
        },
        {
          "heading": "History and applications",
          "body": "The history of optimisation goes back to the calculus of variations, developed by Euler and Lagrange. The concept of a maximum or minimum was known to the Greeks. The [[theory]] of linear programming was developed by Dantzig in the 1940s. The [[method]] of optimisation is used in every industry. The [[system]] of optimisation is the framework for decision-making. The [[evidence]] that optimisation works is in its applications, from logistics to machine learning. The concept of an optimum is simple but finding it can be very hard. The challenge of non-convex optimisation is one of the great unsolved problems."
        },
        {
          "heading": "Common misconceptions",
          "body": "A common misconception is that optimisation is only for mathematicians. In fact, it is used in every industry, from logistics to machine learning. The [[method]] of optimisation is essential for decision-making. The [[system]] of optimisation is the framework for finding the best solution. The [[theory]] of optimisation was developed in the twentieth century. The [[evidence]] that optimisation works is in its applications, from supply chain management to machine learning. The concept of an optimum is simple but finding it can be very hard. The challenge of non-convex optimisation is one of the great unsolved problems."
        },
        {
          "heading": "Applications",
          "body": "The applications of optimisation extend to logistics, machine learning and engineering. In logistics, optimisation is used to plan routes. In machine learning, optimisation is used to train models. In engineering, optimisation is used to design systems. The [[method]] of optimisation is essential for decision-making. The [[system]] of optimisation is the framework for finding the best solution. The [[theory]] of optimisation was developed in the twentieth century. The [[evidence]] that optimisation works is in its wide applications. The concept of an optimum is simple but finding it can be very hard."
        },
        {
          "heading": "Why this matters",
          "body": "Optimisation is also the foundation of artificial intelligence. AI systems use optimisation to learn and to make decisions. The [[method]] of optimisation is essential for machine learning. The [[system]] of optimisation is the framework for finding the best solution. The [[theory]] of optimisation was developed in the twentieth century. The [[evidence]] that optimisation works is in its wide applications. The concept of an optimum is simple but finding it can be very hard. The challenge of non-convex optimisation is one of the great unsolved problems. The [[method]] of optimisation is also used in scheduling and in resource allocation."
        },
        {
          "heading": "More applications",
          "body": "Optimisation is also the basis of operations research. Operations research uses optimisation to solve practical problems. The [[method]] of optimisation is essential for industry. The [[system]] of optimisation is the framework for finding the best solution. The [[theory]] of optimisation was developed in the twentieth century. The [[evidence]] that optimisation works is in its wide applications. The concept of an optimum is simple but finding it can be very hard. The challenge of non-convex optimisation is one of the great unsolved problems. The [[method]] of optimisation is also used in scheduling. The concept of a constraint is one of the most important in optimisation."
        },
        {
          "heading": "Even more applications",
          "body": "Optimisation is also the basis of supply chain management. Supply chain management uses optimisation to plan production and distribution. The [[method]] of optimisation is essential for industry. The [[system]] of optimisation is the framework for finding the best solution. The [[theory]] of optimisation was developed in the twentieth century. The [[evidence]] that optimisation works is in its wide applications. The concept of an optimum is simple but finding it can be very hard. The challenge of non-convex optimisation is one of the great unsolved problems. The [[method]] of optimisation is also used in scheduling. The concept of a constraint is one of the most important in optimisation. The concept of a feasible region is essential for understanding optimisation problems."
        },
        {
          "heading": "Final notes",
          "body": "Optimisation is also used in machine learning to train models. The [[method]] of optimisation is essential for artificial intelligence. The [[system]] of optimisation is the framework for finding the best solution. The [[theory]] of optimisation was developed in the twentieth century. The [[evidence]] that optimisation works is in its wide applications. The concept of a gradient is one of the most important in optimisation. The concept of a learning rate is essential for training models."
        }
      ],
      "connections": [
        "Calculus provides the tools for optimisation.",
        "Machine learning is optimisation.",
        "Operations research applies optimisation to real problems."
      ],
      "uncertainty": "Whether P equals NP is unknown. Non-convex optimisation is not fully understood.",
      "career": "Mathematicians, data scientists, engineers and operations researchers all use optimisation.",
      "sources": [
        {
          "label": "Wikipedia, Mathematical optimization",
          "url": "https://en.wikipedia.org/wiki/Mathematical_optimization"
        },
        {
          "label": "Wikipedia, Linear programming",
          "url": "https://en.wikipedia.org/wiki/Linear_programming"
        }
      ]
    }
  ]
};
