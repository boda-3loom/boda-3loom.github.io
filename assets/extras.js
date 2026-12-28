window.CONTENT.meta = { title: "General Chemistry 1", subtitle: "Interactive final review" };
window.CONTENT.capsule = {
  constants: [
    { n: "Speed of light C", v: "3 × 10^8 {m|s} = 3 × 10^10 {cm|s}" },
    { n: "Planck constant h", v: "6.63 × 10^-34 J.s", note: "= 6.63 × 10^-27 erg.s" },
    { n: "Bohr constant K", v: "2.18 × 10^-18 J" },
    { n: "Rydberg constant RH", v: "1.097 × 10^7 m^-1", note: "= 1.097 × 10^5 cm^-1" },
    { n: "Bohr radius a~0", v: "0.529 Å = 52.9 pm", note: "pm = 10^-12 m" },
    { n: "Electron mass", v: "9.11 × 10^-31 kg", note: "= 9.11 × 10^-28 g" },
    { n: "Avogadro number NA", v: "6.022 × 10^23" },
    { n: "Conversions", v: "1 nm = 10^-9 m , 1 Å = 10^-10 m\n1 J = 10^7 erg" }
  ],
  formulas: [
    { n: "Frequency and wavelength", v: "C = υ λ  ,  υ = {C|λ}\nῡ = {1|λ}" },
    { n: "Photon energy", v: "E = h υ = {h C|λ}" },
    { n: "Photoelectric effect", v: "E = h υo + ½ m V^2" },
    { n: "Rydberg equation", v: "{1|λ} = R ( {1|n~1^2} - {1|n~2^2} )" },
    { n: "Orbit radius", v: "r = a~0 n^2   (H)\nr = {a~0 n^2|Z}   (H-like)" },
    { n: "Orbit energy", v: "E = -{K|n^2}   (H)\nE = -{K Z^2|n^2}   (H-like)" },
    { n: "Energy difference", v: "ΔE = K Z^2 ( {1|n~i^2} - {1|n~f^2} )" },
    { n: "de Broglie wavelength", v: "λ = {h|m V}" },
    { n: "Uncertainty principle", v: "ΔX × m × ΔV ≥ {h|4π}" },
    { n: "Effective nuclear charge", v: "Zeff = Z - S" },
    { n: "Average atomic weight", v: "At.wt = Σ (mass × {%abundance|100})" },
    { n: "Lattice energy", v: "UL = K ({Q~1 Q~2|d})" },
    { n: "Born-Haber cycle", v: "ΔHF = ΔHs + ½ΔHd + ΔHIE + ΔHEA + U" },
    { n: "Formal charge", v: "Cf = valence e - (unshared e + bonds)" },
    { n: "Bond order", v: "Bond order = ½ (bonding e − antibonding e)" },
    { n: "Electronegativity and bond type", v: "ΔEN = 0  nonpolar\n0 < ΔEN < 2  polar covalent\nΔEN > 2  ionic" }
  ],
  extra: [
    { t: "h3", x: "Numbers worth memorising" },
    {
      t: "ul",
      x: [
        "The number of orbitals in a subshell = 2l + 1, in a shell = n², and the number of electrons in a shell = 2n².",
        "The capacity of the subshells: s = 2, p = 6, d = 10, f = 14.",
        "The anomalous cases: Cr (4s¹ 3d⁵), Cu (4s¹ 3d¹⁰), Mo (5s¹ 4d⁵), Ag (5s¹ 4d¹⁰), W (6s¹ 5d⁵), Au (6s¹ 5d¹⁰).",
        "Hybridisation angles: sp = 180°, sp² = 120°, sp³ = 109.5°, sp³d = 90°, 120° and 180°, sp³d² = 90° and 180°.",
        "Bond orders: H~2 = 1, He~2 = 0, Li~2 = 1, B~2 = 1, C~2 = 2, N~2 = 3, O~2 = 2, F~2 = 1, Ne~2 = 0, NO = 2.5, NO⁺ = 3, CO = 3, CN⁻ = 3."
      ]
    },
    {
      t: "table",
      head: ["Molecule", "Magnetism", "Bond order"],
      rows: [
        ["B~2", "Paramagnetic", "1"],
        ["O~2", "Paramagnetic", "2"],
        ["NO", "Paramagnetic", "2.5"],
        ["CN", "Paramagnetic", "2.5"],
        ["C~2", "Diamagnetic", "2"],
        ["N~2", "Diamagnetic", "3"],
        ["F~2", "Diamagnetic", "1"]
      ]
    }
  ]
};
window.CONTENT.mistakes = [
  {
    wrong: "The mass number A is the number of protons.",
    right: "A = the number of protons + the number of neutrons, and the atomic number Z is the number of protons.",
    why: "n = A - Z, and that is the formula asked about most in the exam."
  },
  {
    wrong: "The number of significant figures in 14000 is 5.",
    right: "It is only 2, because trailing zeros without a decimal point are not significant.",
    why: "But 140.00 has 5, because the zeros after the decimal point are significant."
  },
  {
    wrong: "In addition and subtraction I use the fewest significant figures.",
    right: "Addition and subtraction use the fewest decimal places, and multiplication and division use the fewest significant figures.",
    why: "Mixing the two rules is the most common cause of a wrong calculation in the first question."
  },
  {
    wrong: "Energy increases as the wavelength increases.",
    right: "Energy is inversely proportional to wavelength and directly proportional to frequency: E = {hC|λ}.",
    why: "That is why ultraviolet light has more energy than red light."
  },
  {
    wrong: "The Lyman series has the longest wavelength.",
    right: "Lyman has the highest energy and the shortest wavelength because it ends at n~1 = 1.",
    why: "The order: energy Lyman > Balmer > Paschen > Brackett > Pfund, and the wavelength is the reverse."
  },
  {
    wrong: "ΔE in emission is positive.",
    right: "ΔE is negative in emission and positive in absorption, while ῡ from the Rydberg equation is always positive.",
    why: "Because n~2 must be greater than n~1 in the Rydberg equation."
  },
  {
    wrong: "The electron is lost from 3d first in the transition elements.",
    right: "It is lost from 4s first and then from 3d, such as Cu⁺ = [Ar] 3d¹⁰.",
    why: "4s is filled before 3d but is higher in energy after filling, so it is lost first."
  },
  {
    wrong: "The ionisation energy of group IIIA is greater than that of IIA.",
    right: "The ionisation energy of IIA is greater (Be > B, Mg > Al), and likewise VA is greater than VIA (N > O).",
    why: "Because a full or half-full subshell is more stable."
  },
  {
    wrong: "The electron affinity of fluorine is greater than that of chlorine.",
    right: "The electron affinity of chlorine is greater than that of fluorine (F < Cl).",
    why: "The small size of fluorine makes the repulsion between the incoming electron and the electrons of the atom strong."
  },
  {
    wrong: "The radius of the positive ion is greater than the radius of the atom.",
    right: "The anion is larger than the atom, and the atom is larger than the cation: S²⁻ > S > S²⁺.",
    why: "Losing an electron reduces the repulsion so the size shrinks, and gaining one increases it so the size grows."
  },
  {
    wrong: "The bond order in O~2 is 2 and the molecule is diamagnetic.",
    right: "The bond order is 2 but the molecule is paramagnetic.",
    why: "Because the two π*2p orbitals hold two unpaired electrons."
  },
  {
    wrong: "The number of orbitals in a shell equals 2n².",
    right: "The number of orbitals = n², and the number of electrons = 2n².",
    why: "Each orbital holds only two electrons."
  },
  {
    wrong: "Nitrogen can form NCl~5 like phosphorus.",
    right: "Only phosphorus can, because it has empty 3d orbitals that allow the expanded octet.",
    why: "Nitrogen has no empty d orbital in its second shell."
  },
  {
    wrong: "The formal charge is calculated from the total number of electrons around the atom.",
    right: "Cf = the valence electrons - (the unshared electrons + the number of bonds).",
    why: "Shared electrons are counted by the number of bonds, not by the number of electrons."
  }
];
