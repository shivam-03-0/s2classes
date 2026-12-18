/**
 * S2 CLASSES — Centralized Business & Content Configuration
 * ---------------------------------------------------------
 * Edit this file to update institute contact details, social links,
 * courses, curriculum highlights, and enquiry form integration.
 */

window.S2_CONFIG = {
  brand: {
    name: "S2 CLASSES",
    tagline: "Strong Concepts. Confident Students. Brighter Futures.",
    badge: "LEARN • APPLY • SUCCEED",
    logo: "assets/images/s2-logo.jpg",
    trustLine: "Focused Learning for Class 9 & 10",
    description:
      "An educational coaching institute dedicated to helping Class 9 and Class 10 students master Mathematics and Science through conceptual clarity and structured academic preparation.",
    instagramHandle: "@s2classes",
    instagramUrl: "https://www.instagram.com/s2classes/",
  },

  contact: {
    // Replace empty strings or placeholders with official S2 Classes details.
    phoneDisplay: "Contact number — to be updated",
    phoneHref: "", // e.g., "tel:+9198XXXXXXXX"
    whatsappNumber: "", // Digits only with country code, e.g., "9198XXXXXXXX"
    email: "", // e.g., "admissions@s2classes.in"
    address: "Institute address — to be updated",
    timings: "Class 9 & 10 Batches — schedule on enquiry",
  },

  enquiryForm: {
    /**
     * Configurable submission integration:
     * Set `endpoint` to your form backend URL (e.g., Formspree, Web3Forms,
     * Google Apps Script Web App, or custom REST API accepting JSON POST).
     * Leave `endpoint` empty ("") until configured — the UI will honestly
     * report that no backend endpoint is connected yet and offer direct
     * WhatsApp / Email handoff instead of faking a server submission.
     */
    endpoint: "",
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
  },

  navigation: [
    { label: "Home", href: "#home" },
    { label: "Programs", href: "#courses" },
    { label: "Why S2", href: "#why-s2" },
    { label: "Resources", href: "#resources" },
    { label: "Blog", href: "blog.html" },
    { label: "Contact", href: "#enquiry" },
  ],

  hero: {
    heading: "Building Strong Concepts. Creating Brighter Futures.",
    subheading:
      "Master Mathematics and Science with structured learning, conceptual clarity, and focused preparation for Classes 9th & 10th.",
    primaryCta: { label: "Explore Courses", href: "#courses" },
    secondaryCta: { label: "Enquire Now", href: "#enquiry" },
    image: "assets/images/hero-student.jpg",
    imageAlt: "Student studying Mathematics and Science at a structured desk",
  },

  about: {
    heading: "Education That Builds Strong Foundations",
    lead: "S2 Classes is a focused coaching institute built around one core belief: lasting academic performance in Class 9 and Class 10 begins with genuine understanding, not rote memorization.",
    body: "Through structured lessons in Mathematics and Science, students develop the analytical thinking, problem-solving discipline, and clarity needed to excel in school assessments and board examinations.",
    image: "assets/images/about-classroom.jpg",
    imageAlt: "S2 Classes focused classroom teaching Mathematics and Science",
    principles: [
      {
        number: "01",
        title: "Conceptual Understanding",
        description:
          "Every topic is taught from first principles so students grasp the logic behind formulas, laws, and derivations.",
      },
      {
        number: "02",
        title: "Structured Learning",
        description:
          "Step-by-step progression across chapters ensures no foundational gap is left unaddressed.",
      },
      {
        number: "03",
        title: "Focused Academic Preparation",
        description:
          "Aligned to Class 9 and Class 10 school syllabi and board exam expectations with systematic practice.",
      },
    ],
  },

  courses: {
    heading: "Learn Better. Score Better.",
    subheading:
      "Dedicated coaching programs tailored specifically for Class 9 foundation building and Class 10 board readiness.",
    items: [
      {
        id: "class-9",
        classNumber: "09",
        classValue: "9th",
        title: "Class 9 Coaching",
        tag: "Foundation Stage",
        subjects: ["Mathematics", "Science"],
        description:
          "Build a strong academic foundation with clear explanations, practical understanding, and regular practice.",
        highlights: [
          "Core Number Systems, Algebra & Geometry clarity",
          "Physics, Chemistry & Biology concept building",
          "Regular worksheet & problem-solving practice",
        ],
        ctaLabel: "Enquire for Class 9",
        variant: "light",
      },
      {
        id: "class-10",
        classNumber: "10",
        classValue: "10th",
        title: "Class 10 Coaching",
        tag: "Board Preparation",
        subjects: ["Mathematics", "Science"],
        description:
          "Strengthen concepts and prepare effectively for board examinations through structured academic learning.",
        highlights: [
          "Trigonometry, Quadratic Equations & Coordinate Geometry",
          "Light, Electricity, Chemical Reactions & Life Processes",
          "Structured revision & exam-pattern practice",
        ],
        ctaLabel: "Enquire for Class 10",
        variant: "featured",
      },
    ],
  },

  whyChoose: {
    heading: "More Than Just Learning. Understanding.",
    subheading:
      "Every element of S2 Classes is designed around clarity, consistency, and deep subject focus.",
    features: [
      {
        number: "01",
        title: "Concept-Based Teaching",
        description: "Understand the logic behind every concept.",
        icon: "compass",
      },
      {
        number: "02",
        title: "Mathematics & Science Focus",
        description: "Dedicated academic attention to two core subjects.",
        icon: "atom",
      },
      {
        number: "03",
        title: "Regular Practice",
        description: "Build confidence through consistent problem-solving.",
        icon: "layers",
      },
      {
        number: "04",
        title: "Academic Preparation",
        description: "Develop the knowledge and skills needed for school examinations.",
        icon: "award",
      },
    ],
  },

  learningExperience: {
    heading: "Every Concept Matters.",
    subheading:
      "A disciplined three-stage rhythm that transforms classroom explanations into independent mastery.",
    blocks: [
      {
        step: "Stage 01",
        title: "Understand the Concept",
        description:
          "Visual explanations, real-world scientific reasoning, and step-by-step derivations make complex chapters intuitive from day one.",
        equation: "F = m · a   |   Δ = b² − 4ac",
        image: "assets/images/exp-understand.jpg",
        imageAlt: "Open science and physics notebook with neat diagrams",
      },
      {
        step: "Stage 02",
        title: "Practice the Problems",
        description:
          "Guided problem sets move progressively from foundational exercises to multi-concept application questions.",
        equation: "sin²θ + cos²θ = 1",
        image: "assets/images/exp-practice.jpg",
        imageAlt: "Structured mathematics practice notebook, compass, and ruler",
      },
      {
        step: "Stage 03",
        title: "Build Your Confidence",
        description:
          "Consistent revision and conceptual mastery replace exam anxiety with calm, methodical execution.",
        equation: "E = V · I · t   |   y = mx + c",
        image: "assets/images/exp-confidence.jpg",
        imageAlt: "Confident high school student reviewing study notes",
      },
    ],
  },

  instagramSection: {
    heading: "Stay Connected With S2 Classes",
    subheading:
      "Follow our official Instagram page @s2classes for subject insights, study updates, and institute announcements.",
    ctaLabel: "Follow Us on Instagram",
    note: "Live Instagram feed previews require direct Instagram sign-in; tap any topic card below to visit @s2classes on Instagram.",
    // Brand highlight tiles (honestly representing @s2classes focus areas without fabricating fake posts)
    tiles: [
      {
        tag: "Mathematics",
        title: "Concept Clarity First",
        detail: "Step-by-step logic for Class 9 & 10 theorems and formulas.",
        symbol: "a² + b² = c²",
        tone: "blue",
      },
      {
        tag: "Science",
        title: "Physics & Chemistry Visuals",
        detail: "Connecting equations and reactions to real scientific principles.",
        symbol: "H₂O • CO₂",
        tone: "navy",
      },
      {
        tag: "Class 9",
        title: "Strong Academic Roots",
        detail: "Building the analytical base needed before board year.",
        symbol: "09",
        tone: "light",
      },
      {
        tag: "Class 10",
        title: "Focused Board Prep",
        detail: "Structured syllabus coverage and disciplined revision.",
        symbol: "10",
        tone: "blue",
      },
      {
        tag: "Practice",
        title: "Consistent Problem Solving",
        detail: "Regular practice routines for accuracy and speed.",
        symbol: "∑ f(x)",
        tone: "light",
      },
      {
        tag: "@s2classes",
        title: "Official Instagram Profile",
        detail: "Visit @s2classes on Instagram for updates and posts.",
        symbol: "IG ↗",
        tone: "navy",
      },
    ],
  },

  /**
   * Subject Toppers Slider (Class 9 & Class 10 — Mathematics & Science)
   * Replace `image`, `studentName`, `scoreLabel`, and `session` with
   * official verified S2 Classes student topper records.
   */
  toppers: {
    slides: [
      {
        id: "featured-topper",
        image: "assets/images/banner-uploaded.jpg",
        imageAlt: "S2 Classes Academic Excellence Topper Banner",
      },
      {
        id: "c9-math-r1",
        image: "assets/images/banners/c9-math-rank1.jpg",
        imageAlt: "Class 9 Mathematics Rank 1 Topper Banner",
      },
      {
        id: "c9-math-r2",
        image: "assets/images/banners/c9-math-rank2.jpg",
        imageAlt: "Class 9 Mathematics Rank 2 Topper Banner",
      },
      {
        id: "c9-math-r3",
        image: "assets/images/banners/c9-math-rank3.jpg",
        imageAlt: "Class 9 Mathematics Rank 3 Topper Banner",
      },
      {
        id: "c9-science-r1",
        image: "assets/images/banners/c9-science-rank1.jpg",
        imageAlt: "Class 9 Science Rank 1 Topper Banner",
      },
      {
        id: "c9-science-r2",
        image: "assets/images/banners/c9-science-rank2.jpg",
        imageAlt: "Class 9 Science Rank 2 Topper Banner",
      },
      {
        id: "c9-science-r3",
        image: "assets/images/banners/c9-science-rank3.jpg",
        imageAlt: "Class 9 Science Rank 3 Topper Banner",
      },
      {
        id: "c10-math-r1",
        image: "assets/images/banners/c10-math-rank1.jpg",
        imageAlt: "Class 10 Mathematics Rank 1 Topper Banner",
      },
      {
        id: "c10-math-r2",
        image: "assets/images/banners/c10-math-rank2.jpg",
        imageAlt: "Class 10 Mathematics Rank 2 Topper Banner",
      },
      {
        id: "c10-math-r3",
        image: "assets/images/banners/c10-math-rank3.jpg",
        imageAlt: "Class 10 Mathematics Rank 3 Topper Banner",
      },
      {
        id: "c10-science-r1",
        image: "assets/images/banners/c10-science-rank1.jpg",
        imageAlt: "Class 10 Science Rank 1 Topper Banner",
      },
      {
        id: "c10-science-r2",
        image: "assets/images/banners/c10-science-rank2.jpg",
        imageAlt: "Class 10 Science Rank 2 Topper Banner",
      },
      {
        id: "c10-science-r3",
        image: "assets/images/banners/c10-science-rank3.jpg",
        imageAlt: "Class 10 Science Rank 3 Topper Banner",
      },
    ],
  },

  /**
   * Assignments & Study Notes Section
   * Add a `fileUrl` (e.g., "assets/pdfs/class9-math-notes.pdf") to enable
   * direct PDF download. When `fileUrl` is "", clicking redirects to enquiry.
   */
  resources: {
    heading: "Assignments & Study Notes",
    subheading:
      "Structured chapter-wise concept notes and practice assignments tailored for Class 9 and Class 10 Mathematics & Science.",
    items: [
      {
        id: "res-9-math-notes",
        studentClass: "9th",
        classLabel: "Class 9",
        subject: "Mathematics",
        type: "Study Notes",
        title: "Number Systems, Polynomials & Coordinate Geometry",
        description:
          "Concise definitions, solved theorem examples, and algebraic identities for quick concept revision.",
        chapters: "Ch. 1 – 3",
        fileUrl: "assets/pdfs/class-9-math-notes.pdf",
      },
      {
        id: "res-9-math-assign",
        studentClass: "9th",
        classLabel: "Class 9",
        subject: "Mathematics",
        type: "Assignment",
        title: "Lines, Angles & Triangles Practice Sheet",
        description:
          "Graded proof-based geometry exercises designed to strengthen deductive reasoning.",
        chapters: "Ch. 6 – 7",
        fileUrl: "assets/pdfs/class-9-math-assignment.pdf",
      },
      {
        id: "res-9-sci-notes",
        studentClass: "9th",
        classLabel: "Class 9",
        subject: "Science",
        type: "Study Notes",
        title: "Motion, Force & Laws of Motion Formula Guide",
        description:
          "Step-by-step physics derivations, SI units, and graphical motion summaries.",
        chapters: "Physics",
        fileUrl: "assets/pdfs/class-9-science-notes.pdf",
      },
      {
        id: "res-9-sci-assign",
        studentClass: "9th",
        classLabel: "Class 9",
        subject: "Science",
        type: "Assignment",
        title: "Matter, Atoms & Molecules Worksheet",
        description:
          "Conceptual and numerical practice questions covering mole concepts and chemical formulae.",
        chapters: "Chemistry",
        fileUrl: "assets/pdfs/class-9-science-assignment.pdf",
      },
      {
        id: "res-10-math-notes",
        studentClass: "10th",
        classLabel: "Class 10",
        subject: "Mathematics",
        type: "Study Notes",
        title: "Quadratic Equations, AP & Trigonometry Sheet",
        description:
          "Complete formula summary, trigonometric identities, and standard board problem patterns.",
        chapters: "Ch. 4, 5 & 8",
        fileUrl: "assets/pdfs/class-10-math-notes.pdf",
      },
      {
        id: "res-10-math-assign",
        studentClass: "10th",
        classLabel: "Class 10",
        subject: "Mathematics",
        type: "Assignment",
        title: "Triangles, Circles & Surface Areas Board Set",
        description:
          "Structured mixed-difficulty problem set aligned with Class 10 board examination formats.",
        chapters: "Geometry & Mensuration",
        fileUrl: "assets/pdfs/class-10-math-assignment.pdf",
      },
      {
        id: "res-10-sci-notes",
        studentClass: "10th",
        classLabel: "Class 10",
        subject: "Science",
        type: "Study Notes",
        title: "Light (Optics) & Electricity Ray Diagrams",
        description:
          "Clean ray diagrams, mirror/lens sign conventions, and circuit numerical strategies.",
        chapters: "Physics",
        fileUrl: "assets/pdfs/class-10-science-notes.pdf",
      },
      {
        id: "res-10-sci-assign",
        studentClass: "10th",
        classLabel: "Class 10",
        subject: "Science",
        type: "Assignment",
        title: "Chemical Reactions & Life Processes Practice",
        description:
          "Balanced equation drills and conceptual short/long-answer science questions.",
        chapters: "Chemistry & Biology",
        fileUrl: "assets/pdfs/class-10-science-assignment.pdf",
      },
    ],
  },

  /**
   * What Our Alumni Say Section
   * Add verified student/parent quotes directly below without fabricating reviews.
   */
  alumni: {
    heading: "What Our Alumni Say",
    subheading: "Feedback from S2 Classes students and parents.",
    items: [
      {
        id: "alumni-1",
        name: "Class 10 Batch Alumni",
        role: "Mathematics & Science",
        quote:
          "Verified student feedback will appear here once shared by our alumni.",
      },
      {
        id: "alumni-2",
        name: "Class 9 & 10 Alumni",
        role: "Foundation & Board Preparation",
        quote:
          "Verified alumni experience highlighting conceptual clarity and regular practice.",
      },
      {
        id: "alumni-3",
        name: "S2 Classes Parent",
        role: "Parent Feedback",
        quote:
          "Verified parent feedback will be updated directly from official records.",
      },
    ],
  },

  /**
   * Academic Blog Articles (Displayed on blog.html & Latest 3 on index.html)
   */
  blogs: {
    heading: "Latest From Our Blog",
    subheading:
      "Practical study guides, conceptual tips, and structured preparation strategies for Class 9 and Class 10 Mathematics & Science.",
    items: [
      {
        id: "mastering-class-10-trigonometry-basics",
        category: "Mathematics",
        classTag: "Class 10",
        readTime: "4 min read",
        title: "How to Build Strong Foundations in Class 10 Trigonometry",
        excerpt:
          "Stop memorizing identities blindly—learn how right-triangle ratios connect visually so identities and heights-and-distances problems become intuitive.",
        image: "assets/images/exp-practice.jpg",
        imageAlt: "Geometry instruments and mathematics notebook",
        content: [
          "Trigonometry is often the first branch of mathematics in Class 10 that feels unfamiliar to students. Most difficulties happen when trigonometric ratios and identities are treated as isolated formulas to memorize.",
          "Start by anchoring every ratio—sine, cosine, and tangent—to a right-angled triangle. Always mark the reference angle clearly before identifying the perpendicular, base, and hypotenuse.",
          "Once the basic definitions are clear, derive sin²θ + cos²θ = 1 directly from the Pythagorean theorem. When you see how each identity comes from a simple algebraic division, you can reconstruct forgotten steps calmly during an exam.",
          "Practice at least 5 mixed problems daily combining complementary angles, identities, and heights-and-distances word problems—drawing a clean labeled diagram before writing your first equation."
        ],
      },
      {
        id: "ray-diagrams-optics-class-10-science",
        category: "Science",
        classTag: "Class 10",
        readTime: "5 min read",
        title: "Mastering Ray Diagrams & Sign Conventions in Class 10 Optics",
        excerpt:
          "A step-by-step checklist for spherical mirrors and lenses so you never lose marks on image nature, magnification, or focal length signs.",
        image: "assets/images/exp-understand.jpg",
        imageAlt: "Science notebook with optics ray diagrams and molecular structures",
        content: [
          "Light — Reflection and Refraction carries high conceptual and numerical weightage in Class 10 Science. Almost every numerical error comes from rushing the Cartesian sign convention.",
          "Before substituting values into the mirror or lens formula, sketch a quick miniature diagram. Keep the incident ray travelling from left to right, and measure all distances starting from the pole or optical centre.",
          "Remember two consistent anchor rules: concave mirrors and converging lenses focus parallel light on opposite sides, so their focal lengths carry opposite signs (negative for concave mirror, positive for convex lens).",
          "After solving, cross-check your calculated image distance and magnification against your ray diagram—both the math and the diagram should agree on whether the image is real, virtual, inverted, or magnified."
        ],
      },
      {
        id: "why-class-9-foundation-matters",
        category: "Exam Strategy",
        classTag: "Class 9",
        readTime: "4 min read",
        title: "Why Class 9 Mathematics & Science Shape Your Class 10 Success",
        excerpt:
          "Class 9 introduces polynomials, deductive geometry, motion, and mole concepts that directly power Class 10 board chapters.",
        image: "assets/images/about-classroom.jpg",
        imageAlt: "Focused Class 9 and 10 coaching session",
        content: [
          "Students sometimes treat Class 9 lightly because it is not a board-exam year. Yet almost every major Class 10 topic builds directly on Class 9 concepts.",
          "Polynomials, linear equations in two variables, and triangle congruence in Class 9 lead directly into quadratic equations, coordinate geometry, and similarity in Class 10.",
          "Similarly, motion graphs, laws of motion, atoms, and chemical formulae form the bedrock of Class 10 Physics numericals and balanced Chemistry equations.",
          "Building steady weekly revision habits and solving proof-based exercises in Class 9 removes last-minute pressure when entering Class 10."
        ],
      },
      {
        id: "balancing-chemical-equations-methodically",
        category: "Science",
        classTag: "Class 10",
        readTime: "3 min read",
        title: "A Reliable Step-by-Step Method to Balance Chemical Equations",
        excerpt:
          "Eliminate trial-and-error guesswork when balancing chemical reactions using a structured atom-count table.",
        image: "assets/images/exp-understand.jpg",
        imageAlt: "Chemistry molecular diagrams in study notebook",
        content: [
          "Balancing chemical equations is a fundamental Class 10 Chemistry skill, yet random guessing often leaves oxygen or hydrogen atoms mismatched.",
          "Write down the skeletal equation inside boxes first so you never alter chemical subscripts—only coefficients in front of formulas can change.",
          "Start by balancing the element that appears in the largest compound or highest atom count, leaving free elements like O₂ or H₂ for last.",
          "Finish with a quick left-vs-right atom tally and verify physical states (s), (l), (g), and (aq) where required."
        ],
      },
      {
        id: "geometry-proof-writing-class-9",
        category: "Mathematics",
        classTag: "Class 9",
        readTime: "4 min read",
        title: "How to Write Clear, Full-Mark Geometry Proofs in Class 9",
        excerpt:
          "Learn the four-part proof structure—Given, To Prove, Construction, and Proof—that makes theorem solutions crisp and easy to follow.",
        image: "assets/images/exp-practice.jpg",
        imageAlt: "Hands using compass and ruler on geometry grid paper",
        content: [
          "In Class 9 Geometry, knowing the answer is only half the task—presenting clear logical reasoning earns full marks.",
          "Always start with a neat pencil diagram, followed by four structured headings: Given, To Prove, Construction (if needed), and Proof.",
          "State the exact theorem or congruence criterion (SSS, SAS, ASA, AAS, or RHS) in brackets beside every deduced step.",
          "Writing structured proofs builds precision in deductive thinking that carries forward into Class 10 Circles and Triangles."
        ],
      },
      {
        id: "weekly-revision-routine-math-science",
        category: "Exam Strategy",
        classTag: "Class 9 & 10",
        readTime: "4 min read",
        title: "Designing a Balanced Weekly Study Routine for Math & Science",
        excerpt:
          "How alternating concept review with timed problem practice keeps both Mathematics and Science sharp throughout the academic year.",
        image: "assets/images/exp-confidence.jpg",
        imageAlt: "Student reviewing study notes calmly at desk",
        content: [
          "Consistent daily effort outperforms weekend cramming in both Mathematics and Science.",
          "Divide your study blocks into two short phases: 30 minutes of concept & formula review followed by 45 minutes of active problem-solving without looking at worked solutions.",
          "Maintain a dedicated mistake-notebook where you log conceptual gaps, sign errors, or tricky theorems—reviewing that notebook weekly prevents repeating the same errors in school tests."
        ],
      },
    ],
  },
};
