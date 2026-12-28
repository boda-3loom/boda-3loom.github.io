window.QUIZZES = {
  ch1: [
    { q: "Chemistry is the study of:", o: ["The properties of matter and the changes it undergoes", "The motion of the planets and the stars", "Living organisms only", "Numbers and arithmetic operations"], a: 0, e: "Chemistry = the study of the properties of matter and the changes it undergoes." },
    { q: "Which of the following is not a property of matter?", o: ["It occupies a portion of space", "It has mass and inertia", "It has chemical and physical properties", "It travels through space without mass"], a: 3, e: "Matter must have mass and occupy space, and what has no mass, such as light, is not matter." },
    { q: "Plasma is:", o: ["A dense liquid", "An ionised gas", "A crystalline solid", "A heterogeneous mixture"], a: 1, e: "Plasma is the fourth state of matter and it is an ionised gas." },
    { q: "A solution of table salt in water is an example of:", o: ["A compound", "An element", "A homogeneous mixture", "A heterogeneous mixture"], a: 2, e: "Its composition is uniform throughout, so it is a homogeneous mixture. Sand in water, by contrast, is a heterogeneous mixture." },
    { q: "The number of significant figures in 0.00560 is:", o: ["2", "3", "5", "6"], a: 1, e: "The leading zeros are not significant, and 5, 6 and the last 0 after the decimal point remain, that is 3 significant figures." },
    { q: "The number of significant figures in 14000 is:", o: ["2", "3", "5", "1"], a: 0, e: "Trailing zeros without a decimal point are not significant, so only 1 and 4 remain." },
    { q: "The result of 40.2 + 33.24 + 56.789 to the fewest decimal places is:", o: ["130.229", "130.2", "130", "130.23"], a: 1, e: "The fewest decimal places in the problem is one place (40.2), so the answer is 130.2." },
    { q: "How close repeated measurements are to each other is called:", o: ["Accuracy", "Precision", "Error", "Significant figures"], a: 1, e: "Precision reflects reproducibility, while accuracy measures closeness to the true value." }
  ],

  ch2: [
    { q: "The mass number A equals:", o: ["The number of protons only", "The number of neutrons only", "The number of protons + the number of neutrons", "The number of electrons + the number of neutrons"], a: 2, e: "A = P + n, and the atomic number Z = the number of protons, so n = A - Z." },
    { q: "The number of electrons in the Al3+ ion, given Z = 13:", o: ["13", "16", "10", "3"], a: 2, e: "The positive ion has lost 3 electrons, and 13 - 3 = 10." },
    { q: "Isotopes are atoms of the same element that:", o: ["Have the same atomic number and differ in the mass number", "Have the same mass number and differ in the atomic number", "Have the same number of neutrons", "Have the same number of electrons and neutrons"], a: 0, e: "Isotopes agree in Z and differ in A because the number of neutrons differs." },
    { q: "Copper has two isotopes: 69.2% with a mass of 62.93 amu and 30.8% with a mass of 64.93 amu. Its average atomic weight is:", o: ["62.93", "63.55", "64.93", "69.20"], a: 1, e: "(62.93 × 0.692) + (64.93 × 0.308) = 63.55 amu." },
    { q: "Which experiment proved that most of the mass of the atom and its positive charge are concentrated in the nucleus?", o: ["The cathode ray experiment", "The oil drop experiment", "The gold foil experiment", "The beryllium experiment"], a: 2, e: "The Rutherford gold foil experiment proved the existence of the nucleus and that the atom is mostly empty space." },
    { q: "Which pair of compounds shows the law of multiple proportions?", o: ["H2O and HCl", "NO and NO2", "CH4 and CO2", "NaOH and NaCl"], a: 1, e: "In NO and NO2 the same mass of nitrogen combines with oxygen in a ratio of 1 : 2." },
    { q: "An ion with 12 protons and 10 electrons is:", o: ["Mg2+", "Ne2+", "Ti2+", "Mg"], a: 0, e: "Z = 12, which is magnesium, and it lost two electrons so it became Mg2+." },
    { q: "Which of the following has 20 protons, 20 neutrons and 18 electrons?", o: ["40Ca", "40Ca2+", "40Ar", "40K+"], a: 1, e: "Z = 20, which is calcium, A = 40, and it lost two electrons so it became Ca2+ with 18 electrons." }
  ],

  ch3: [
    { q: "Which order of energy is correct?", o: ["Infrared > visible > ultraviolet", "Ultraviolet > visible > infrared", "Visible > ultraviolet > infrared", "The energy is the same in all of them"], a: 1, e: "Energy increases with frequency: UV > visible > IR." },
    { q: "Light with a wavelength of 589 nm has a frequency of roughly (C = 3 × 10^8 {m|s}):", o: ["5.09 × 10^14 Hz", "1.96 × 10^15 Hz", "5.09 × 10^15 Hz", "3.37 × 10^14 Hz"], a: 0, e: "υ = {C|λ} = {3 × 10^8|589 × 10^-9} = 5.09 × 10^14 Hz." },
    { q: "The wavelength of the line produced by the transition of the electron in a hydrogen atom from n = 4 to n = 2 is:", o: ["486 nm", "656 nm", "1090 nm", "94 nm"], a: 0, e: "{1|λ} = 1.097 × 10^7 × ( {1|4} - {1|16} ) = 20.57 × 10^5 m^-1, so λ = 486 nm." },
    { q: "Which of the hydrogen series falls in the visible region?", o: ["Lyman", "Balmer", "Paschen", "Pfund"], a: 1, e: "Lyman is in the ultraviolet, Balmer in the visible, and Paschen, Brackett and Pfund in the infrared." },
    { q: "The number of orbitals in the shell n = 4 is:", o: ["4", "8", "16", "32"], a: 2, e: "The number of orbitals in a shell = n² = 16, while the number of electrons = 2n² = 32." },
    { q: "Which set of quantum numbers is not allowed?", o: ["n = 3, l = 0, ml = 0", "n = 3, l = 2, ml = -1", "n = 3, l = 3, ml = 1", "n = 2, l = 1, ml = +1"], a: 2, e: "l takes the values 0 to n - 1, so with n = 3 the largest l is 2, and l = 3 is rejected." },
    { q: "The ionisation energy of nitrogen is greater than that of oxygen because:", o: ["The p subshell of nitrogen is half full and therefore more stable", "The atomic number of nitrogen is larger", "Oxygen has a half-full p subshell", "The effective nuclear charge in oxygen is lower"], a: 0, e: "N ends in 2p³ half full, while O ends in 2p⁴, so removing an electron from N is harder." },
    { q: "The correct order of radius for ions with the same number of electrons:", o: ["Ca2+ > K+ > Cl- > S2-", "S2- > Cl- > K+ > Ca2+", "Cl- > S2- > Ca2+ > K+", "K+ > Ca2+ > S2- > Cl-"], a: 1, e: "All of them have 18 electrons, and the more positive the charge the smaller the radius, while a negative charge increases it." }
  ],

  ch4: [
    { q: "The ionic bond forms between:", o: ["Two non-metal atoms", "A metal and a non-metal", "Two identical atoms", "Two polar molecules"], a: 1, e: "The metal loses electrons (low ionisation energy) and the non-metal gains them (high electron affinity)." },
    { q: "Which compound has the highest lattice energy?", o: ["NaCl", "MgO", "KCl", "NaBr"], a: 1, e: "MgO has charges of +2 and -2 and small sizes, so its lattice energy is the highest." },
    { q: "In calculating the lattice energy of NaCl from the Born-Haber cycle (ΔHf = -411, ΔHs = +108, ΔHIE = +500, ½ΔHd = -121.1, ΔHEA = -349 {kJ|mol}) U equals:", o: ["-548.9 kJ", "+548.9 kJ", "-411 kJ", "+349 kJ"], a: 0, e: "U = -411 - (108 - 121.1 + 500 - 349) = -548.9 kJ." },
    { q: "The number of lone pairs on the oxygen atom in the water molecule H2O:", o: ["Zero", "1", "2", "3"], a: 2, e: "Oxygen has 6 valence electrons, shared 2 in two bonds, and two lone pairs remain." },
    { q: "The formal charge on the oxygen atom in CO2 with the structure O=C=O:", o: ["0", "+1", "-1", "-2"], a: 0, e: "Cf = 6 - (4 + 2) = 0, and every atom in that structure has a charge of zero, which is why it is the most stable." },
    { q: "The number of resonance structures of the SO3 molecule:", o: ["1", "2", "3", "4"], a: 2, e: "SO3 has three resonance structures, and the real structure is their average." },
    { q: "Which molecule has an expanded octet around its central atom?", o: ["BF3", "BeCl2", "PCl5", "CH4"], a: 2, e: "PCl5 has 10 electrons around the phosphorus, while BF3 and BeCl2 have an incomplete octet and CH4 an ordinary octet." },
    { q: "The number of coordinate bonds in the ammonium ion NH4+:", o: ["Zero", "1", "2", "4"], a: 1, e: "Three ordinary covalent bonds and one coordinate bond from the lone pair of nitrogen." }
  ],

  ch5: [
    { q: "The bond angle in sp3 hybridisation is:", o: ["90°", "109.5°", "120°", "180°"], a: 1, e: "sp3 gives a tetrahedral shape with an angle of 109.5°, as in CH4." },
    { q: "The type of hybridisation and the shape of the BeCl2 molecule:", o: ["sp2 and trigonal planar", "sp and linear", "sp3 and bent", "sp3d and bipyramidal"], a: 1, e: "BeCl2 has only two effective groups, so its hybridisation is sp and its shape is linear with an angle of 180°." },
    { q: "The hybridisation of the phosphorus atom in PCl5 and the shape of the molecule:", o: ["sp3d and trigonal bipyramidal", "sp3d2 and octahedral", "sp3 and tetrahedral", "sp2 and trigonal planar"], a: 0, e: "Five effective groups mean sp3d hybridisation and a trigonal bipyramidal shape with angles of 90°, 120° and 180°." },
    { q: "The bond order in the O2 molecule is:", o: ["1", "1.5", "2", "3"], a: 2, e: "The bonding electrons are 8 and the antibonding 4, so the bond order = ½ (8 - 4) = 2." },
    { q: "The O2 molecule is paramagnetic because:", o: ["All its electrons are paired", "It has two unpaired electrons in the π*2p orbitals", "Its bond order is 3", "It has no antibonding electrons"], a: 1, e: "The two unpaired electrons in the antibonding orbital π*2p are the cause of the magnetism, and this is what MOT explained." },
    { q: "The bond order in He2 is zero, which means that:", o: ["The molecule is very stable", "The molecule does not exist", "The molecule is paramagnetic", "The bond is triple"], a: 1, e: "All the electrons are paired between a bonding and an antibonding orbital, so the bond order is zero and the molecule does not exist." },
    { q: "The bond order in NO is:", o: ["2", "2.5", "3", "1"], a: 1, e: "NO has 15 electrons, with 8 bonding and 3 antibonding, so the bond order = 2.5." },
    { q: "Which molecule is diamagnetic with a bond order of 3?", o: ["NO", "CN-", "O2", "B2"], a: 1, e: "CN- has 14 electrons like N2 and CO, so its bond order is 3 and all its electrons are paired." }
  ]
};
