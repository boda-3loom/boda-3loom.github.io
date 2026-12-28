window.CONTENT.chapters.push({
  id: "ch4",
  num: "Chapter 4",
  title: "Chemical Bonds",
  en: "Chemical Bonds",
  summary: "Valence electrons and the octet rule, the ionic bond, lattice energy and the Born-Haber cycle, the covalent bond, Lewis structures, resonance and formal charge, the exceptions to the octet, the coordinate bond and ligands, then valence bond theory and hybridisation.",
  blocks: [
    { t: "h", x: "1) The Chemical Bond and Valence Electrons" },
    { t: "p", x: "A chemical bond is the force that holds atoms together in a molecule or a compound. The type of bond is decided by the nature of the atoms that enter it, especially the electrons of the outer shell." },
    { t: "p", x: "Valence electrons are the electrons of the outer shell, and they are responsible for forming the bond, and their number equals the group number for the representative elements." },
    { t: "table", head: ["Group", "Outer shell", "Number of valence electrons"], rows: [
      ["I (1A)", "ns¹", "1"], ["II (2A)", "ns²", "2"], ["III (3A)", "ns² np¹", "3"], ["IV (4A)", "ns² np²", "4"],
      ["V (5A)", "ns² np³", "5"], ["VI (6A)", "ns² np⁴", "6"], ["VII (7A)", "ns² np⁵", "7"], ["VIII (8A)", "ns² np⁶", "8"]
    ] },
    { t: "ar", x: [
      "الرابطة الكيميائية (Chemical bond) هي القوة التي تُمسك الذرات معًا في الجزيء أو المركب، ونوعها يتحدد من طبيعة الذرات الداخلة فيها وخاصة إلكترونات الغلاف الخارجي. وإلكترونات التكافؤ (Valence electrons) هي إلكترونات الغلاف الخارجي، وهي المسؤولة عن تكوين الرابطة، وعددها يساوي رقم المجموعة للعناصر الممثلة.",
      "فالمجموعة IA غلافها ns¹ وفيه إلكترون تكافؤ واحد، وIIA غلافها ns² وفيه 2، وIIIA فيه 3، وIVA فيه 4، وVA فيه 5، وVIA فيه 6، وVIIA فيه 7، وVIIIA فيه 8.",
      "والقاعدة العملية: عدد إلكترونات التكافؤ = رقم المجموعة للعناصر الممثلة، وهي التي تحدد عدد الروابط التي تستطيع الذرة تكوينها وعدد الأزواج الحرة التي تبقى عليها."
    ] },

    { t: "h", x: "2) The Octet Rule and Lewis Symbols" },
    { t: "p", x: "The octet rule: atoms tend to gain, lose or share electrons until their outer shell holds 8 electrons, that is the same electron arrangement as a noble gas, in order to reach a stable state. The only exception is hydrogen, whose shell is stable with only two electrons, like helium." },
    { t: "p", x: "The Lewis dot symbol represents the atom by its symbol with the valence electrons around it as dots:" },
    { t: "ul", x: [
      "Oxygen (group 6): 6 dots.",
      "Fluorine (group 7): 7 dots.",
      "Sulfur (group 6): 6 dots.",
      "The sulfide ion S²⁻: 8 dots, because the negative ion gained two electrons."
    ] },
    { t: "ar", x: [
      "قاعدة الثمانية (Octet Rule): الذرات تميل إلى كسب أو فقد أو مشاركة الإلكترونات حتى يصبح في غلافها الخارجي 8 إلكترونات، أي نفس التوزيع الإلكتروني للغاز النبيل، وذلك للوصول إلى حالة الاستقرار. والاستثناء الوحيد هو الهيدروجين، فغلافه يستقر بإلكترونين فقط مثل الهيليوم.",
      "ورمز لويس (Lewis Dot symbol) يمثل الذرة برمزها وإلكترونات التكافؤ حولها كنقاط. فالأكسجين في المجموعة 6 له 6 نقاط، والفلور في المجموعة 7 له 7 نقاط، والكبريت 6 نقاط، وأيون الكبريتيد S²⁻ له 8 نقاط لأن الأيون السالب كسب إلكترونين.",
      "والقاعدة هي أساس كل رسم لويس في الفصل: كل ذرة تحاول أن تصل إلى ثمانية إلكترونات في غلافها الخارجي، إلا الهيدروجين فيكفيه إلكترونان."
    ] },

    { t: "h", x: "3) The Ionic Bond" },
    { t: "p", x: "The ionic bond is the electrostatic attraction between a positive ion and a negative ion. It forms between a metal, which has a low ionisation energy and so loses electrons, and a non-metal, which has a high electron affinity and so gains electrons, meaning it is a complete transfer of electrons from the metal to the non-metal." },
    { t: "table", head: ["Metal", "Non-metal", "Product"], rows: [
      ["Li⁺, Na⁺, K⁺, Rb⁺ and Cs⁺ (IA)", "F⁻, Cl⁻, Br⁻ and I⁻ (VIIA)", "Ionic compounds such as NaCl"],
      ["Mg²⁺, Ca²⁺, Sr²⁺ and Ba²⁺ (IIA)", "O²⁻ and S²⁻ (VIA)", "Compounds such as MgO"],
      ["Al³⁺ (IIIA)", "N³⁻ and P³⁻ (VA)", "Compounds such as AlN"]
    ] },
    { t: "ex", title: "Example 1: forming NaCl", lines: [
      "Na (Z=11): 1s² 2s² 2p⁶ 3s¹, it loses one electron and becomes Na⁺ with the configuration 1s² 2s² 2p⁶, isoelectronic with neon.",
      "Cl (Z=17): 1s² 2s² 2p⁶ 3s² 3p⁵, it gains one electron and becomes Cl⁻ with the configuration 1s² 2s² 2p⁶ 3s² 3p⁶, isoelectronic with argon.",
      "= NaCl, and the bond between them is electrostatic attraction."
    ] },
    { t: "ex", title: "Example 2: forming MgO", lines: [
      "Mg (Z=12): 1s² 2s² 2p⁶ 3s², it loses two electrons and becomes Mg²⁺ with the configuration 1s² 2s² 2p⁶.",
      "O (Z=8): 1s² 2s² 2p⁴, it gains two electrons and becomes O²⁻ with the configuration 1s² 2s² 2p⁶.",
      "= both are isoelectronic with neon, and the compound is MgO."
    ] },
    { t: "ar", x: [
      "الرابطة الأيونية (Ionic Bond) هي التجاذب الكهروستاتيكي بين أيون موجب وأيون سالب. وتتكون بين فلز طاقة تأينه منخفضة فيفقد إلكترونات، ولافلز ميله الإلكتروني عالٍ فيكسب إلكترونات، أي أنها انتقال كامل للإلكترونات من الفلز إلى اللافلز.",
      "فالصوديوم Na (Z=11) توزيعه 1s² 2s² 2p⁶ 3s¹ ويفقد إلكترونًا فيصبح Na⁺ أيزوإلكتروني مع النيون، والكلور Cl (Z=17) يكسب إلكترونًا فيصبح Cl⁻ أيزوإلكتروني مع الأرجون، والمركب NaCl. والماغنسيوم Mg (Z=12) يفقد إلكترونين والأكسجين O (Z=8) يكسب إلكترونين، والمركب MgO.",
      "والجدول يلخص الأزواج: فلزات IA مع VIIA، وفلزات IIA مع VIA، والألومنيوم Al³⁺ مع N³⁻ وP³⁻. والمعيار أن الفرق الكبير في الكهروسلبية ينتج رابطة أيونية."
    ] },

    { t: "h", x: "4) Lattice Energy" },
    { t: "p", x: "Lattice energy is the energy needed to separate one mole of a solid ionic compound completely into its gaseous ions, a positive value because energy is required, or the energy released when one mole of the crystal lattice forms from its gaseous ions, a negative value." },
    { t: "f", x: "UL = K ({Q1 Q2|d})" },
    { t: "p", x: "where Q1 and Q2 are the charges of the two ions, d is the distance between them, that is the sum of their two radii, and K is the proportionality constant." },
    { t: "ul", x: [
      "The greater the charge of the two ions the stronger the attraction and the greater the lattice energy.",
      "The smaller the size of the two ions the smaller the distance d and the greater the lattice energy.",
      "Higher lattice energy means a stronger bond, a higher melting point and lower solubility in water."
    ] },
    { t: "ex", title: "Example 1: ordering the halides", lines: [
      "NaF > NaCl > NaBr > NaI",
      "The charge is fixed, and the size increases from F to I, so the distance increases and the lattice energy falls."
    ] },
    { t: "ex", title: "Example 2: the effect of cation size", lines: [
      "LiCl > NaCl > KCl > RbCl > CsCl",
      "The size increases from Li to Cs, so the distance increases and the lattice energy falls."
    ] },
    { t: "ex", title: "Example 3: the effect of charge", lines: [
      "AlCl3 > MgCl2 > NaCl",
      "The charge rises from +1 to +3, so the lattice energy rises."
    ] },
    { t: "ex", title: "Example 4: comparing different compounds", lines: [
      "MgO > CaO > MgCl2",
      "MgO is highest because the two charges are +2 and -2 and the sizes are small, then CaO because the cation is larger, then MgCl2 because the chloride charge is -1."
    ] },
    { t: "note", x: "Solubility works the other way: NaF is less soluble than NaCl, and LiCl is less soluble than KCl, because higher lattice energy makes separation harder." },
    { t: "ar", x: [
      "طاقة الشبيكة (Lattice Energy) هي الطاقة اللازمة لفصل مول واحد من المركب الأيوني الصلب تمامًا إلى أيوناته في الحالة الغازية، وقيمتها موجبة لأنها طاقة مطلوبة، أو الطاقة المنبعثة عند تكوين مول واحد من الشبيكة البلورية من أيوناتها الغازية، وقيمتها سالبة.",
      "والصيغة: UL = K ({Q1 Q2|d})، حيث Q1 وQ2 شحنتا الأيونين، وd المسافة بينهما أي مجموع نصفي قطريهما، وK ثابت التناسب. ومنها قاعدتان: كلما زادت الشحنة زادت طاقة الشبيكة، وكلما صغر الحجم قلت المسافة فزادت طاقة الشبيكة.",
      "فالترتيب NaF > NaCl > NaBr > NaI لأن الشحنة ثابتة والحجم يزيد، والترتيب LiCl > NaCl > KCl > RbCl > CsCl لأن الكاتيون يكبر، والترتيب AlCl3 > MgCl2 > NaCl لأن الشحنة تزيد من +1 إلى +3، والترتيب MgO > CaO > MgCl2 لأن الشحنتين +2 و-2 مع صغر الحجوم.",
      "وأثر ذلك على الخواص: طاقة الشبيكة الأعلى تعني رابطة أقوى ودرجة انصهار أعلى وذوبانية أقل في الماء. ولهذا NaF أقل ذوبانية من NaCl، وLiCl أقل من KCl."
    ] },

    { t: "h", x: "5) The Born-Haber Cycle" },
    { t: "p", x: "The Born-Haber cycle is an application of Hess's law, and it is used to calculate lattice energy from other data: the heat of formation, the heat of sublimation, the bond dissociation energy, the ionisation energy and the electron affinity." },
    { t: "f", x: "ΔHF = ΔHs + ½ΔHd + ΔHIE + ΔHEA + U" },
    { t: "p", x: "where ΔHF is the heat of formation, ΔHs the heat of sublimation (turning the solid metal into a gas), ΔHd the heat of dissociation, ΔHIE the ionisation energy, ΔHEA the electron affinity and U the lattice energy." },
    { t: "ex", title: "Example 1: NaCl", lines: [
      "Data: ΔHf = -411, ΔHs = +108, ΔHIE = +500, ½ΔHd = -121.1, ΔHEA = -349, all in {kJ|mol}.",
      "= -411 = 108 + (-121.1) + 500 + (-349) + U",
      "= -411 = 137.9 + U",
      "= U = -548.9 kJ"
    ] },
    { t: "p", x: "And for the compounds of divalent metals we add the two ionisation energies and double the dissociation and the electron affinity:" },
    { t: "f", x: "ΔHF = ΔHs + ΔHd + ΔH(IE1) + ΔH(IE2)\n+ 2ΔHEA + U   (MgCl2)" },
    { t: "f", x: "ΔHF = ΔHs + {3|2}ΔHd + ΔH(IE1) + ΔH(IE2)\n+ ΔH(IE3) + 3ΔHEA + U   (AlCl3)" },
    { t: "ar", x: [
      "دورة بورن-هابر (Born-Haber Cycle) تطبيق لقانون هس، وتُستخدم لحساب طاقة الشبيكة من بيانات أخرى: حرارة التكوين، وحرارة التسامي، وطاقة تفكك الجزيء، وطاقة التأين، والميل الإلكتروني. والصيغة الأساسية: ΔHF = ΔHs + ½ΔHd + ΔHIE + ΔHEA + U.",
      "وفي مثال NaCl: -411 = 108 + (-121.1) + 500 + (-349) + U، إذن -411 = 137.9 + U، ومنها U = -548.9 kJ. والإشارة سالبة لأنها طاقة منبعثة عند تكوين الشبيكة.",
      "ولمركبات الفلزات ثنائية التكافؤ نجمع طاقتي تأين ونضاعف التفكك والميل الإلكتروني، كما في MgCl2 حيث ΔHF = ΔHs + ΔHd + ΔH(IE1) + ΔH(IE2) + 2ΔHEA + U. وللألومنيوم AlCl3 نجمع ثلاث طاقات تأين ونضرب التفكك في {3|2} والميل الإلكتروني في 3.",
      "وأكثر خطأ في هذا السؤال هو نسيان معامل ½ في تفكك الجزيء ثنائي الذرة، لأن ΔHd يُعطى لمول واحد من الجزيء بينما نحتاج ذرة واحدة."
    ] },

    { t: "h", x: "6) Properties of Ionic Compounds" },
    { t: "ol", x: [
      "Solid, brittle, with high melting points, because of the strength of the ionic bond.",
      "They conduct electricity in solution and in the molten state, and do not conduct in the solid state because the ions are held in the lattice.",
      "They dissolve in polar solvents such as H2O and NH3, and do not dissolve in non-polar solvents such as benzene.",
      "They are usually arranged in an ordered crystal lattice."
    ] },
    { t: "ex", title: "Frequently asked question", lines: [
      "Which compound has the higher lattice energy, MgO or MgCl2?",
      "= MgO, because the charge of O²⁻ is -2 while that of Cl⁻ is -1, together with the small size of O²⁻."
    ] },
    { t: "ar", x: [
      "خواص المركبات الأيونية أربع: أنها صلبة وهشة (Brittle) ودرجة انصهارها عالية بسبب قوة الرابطة الأيونية، وأنها موصلة للكهرباء في المحلول وفي الحالة المنصهرة وليست موصلة في الحالة الصلبة لأن الأيونات مقيدة في الشبيكة، وأنها تذوب في المذيبات القطبية مثل H2O وNH3 ولا تذوب في غير القطبية مثل البنزين، وأنها مرتبة عادة في شبيكة بلورية منتظمة.",
      "وسبب عدم التوصيل في الحالة الصلبة سؤال متكرر: الأيونات موجودة لكنها غير حرة الحركة، فمتى انصهر المركب أو ذاب في الماء تحررت الأيونات وأصبح موصلًا.",
      "وفي المقارنة: MgO له طاقة شبيكة أعلى من MgCl2، لأن شحنة O²⁻ تساوي -2 بينما Cl⁻ تساوي -1، مع صغر حجم O²⁻، وطاقة الشبيكة الأعلى تعني درجة انصهار أعلى وذوبانية أقل."
    ] },

    { t: "h", x: "7) The Covalent Bond" },
    { t: "p", x: "The covalent bond is the sharing of a pair of electrons, that is two electrons, between two non-metal atoms. The shared pair is the bond, and the rest are lone pairs." },
    { t: "table", head: ["Element", "Number of bonds", "Number of lone pairs"], rows: [
      ["C (group 4)", "4 bonds", "None"],
      ["N (group 5)", "3 bonds", "One pair"],
      ["O (group 6)", "2 bonds", "Two pairs"],
      ["F (group 7)", "1 bond", "3 pairs"]
    ] },
    { t: "ex", title: "Example: H2", lines: [
      "Each hydrogen atom has one electron, so they share two electrons and each becomes surrounded by two electrons, isoelectronic with helium.",
      "= H:H or H—H"
    ] },
    { t: "ex", title: "Example: F2", lines: [
      "Each fluorine atom has 7 valence electrons and shares one electron, so each atom ends up with 8 electrons, isoelectronic with neon.",
      "= F—F with 3 lone pairs on each atom"
    ] },
    { t: "ex", title: "Example: HF", lines: [
      "Hydrogen has one electron and fluorine 7, so they share a pair.",
      "= H—F with 3 lone pairs on the fluorine"
    ] },
    { t: "p", x: "Examples of polyatomic molecules: N2 has a triple bond N≡N, and O2 has a double bond O=O." },
    { t: "ar", x: [
      "الرابطة التساهمية (Covalent Bond) هي مشاركة زوج من الإلكترونات أي إلكترونين بين ذرتين غير فلزيتين، والزوج المشارك هو الرابطة، والباقي أزواج غير مشاركة (Lone pairs).",
      "وعدد الروابط والأزواج الحرة لكل عنصر يُحفظ: الكربون 4 روابط ولا أزواج حرة، والنيتروجين 3 روابط وزوج واحد حر، والأكسجين رابطان وزوجان حران، والفلور رابطة واحدة و3 أزواج حرة.",
      "فالهيدروجين H2 يتشارك إلكترونين ويصبح كل ذرة محاطة بإلكترونين أي أيزوإلكتروني مع الهيليوم، والفلور F2 يتشارك زوجًا فيصبح حول كل ذرة 8 إلكترونات مع 3 أزواج حرة، والهيدروجين مع الفلور HF رابطة واحدة و3 أزواج حرة على الفلور. والنيتروجين N2 رابطة ثلاثية N≡N، والأكسجين O2 رابطة ثنائية O=O."
    ] },

    { t: "h", x: "8) Polar and Non-polar Covalent Bonds" },
    { t: "ul", x: [
      "Non-polar covalent: between two identical atoms, that is with the same electronegativity, such as F—F, H—H and O=O, with the electrons shared equally.",
      "Polar covalent: between two atoms of different electronegativity, such as H—F and C=O, so the electrons are pulled toward the more electronegative atom and partial charges δ⁺ and δ⁻ appear."
    ] },
    { t: "p", x: "Bond polarity increases with the electronegativity difference: C—F > C—Cl > C—Br > C—I, and likewise C—F > C—O > C—N > C—H. The electronegativity order to memorise is: F > O > N > Cl > S > Br > I > C > H." },
    { t: "note", x: "The noble gases mentioned in the lecture are He, Ne, Ar, Kr and Xe, and all of them are monatomic and do not form ordinary covalent bonds." },
    { t: "ar", x: [
      "الرابطة التساهمية نوعان. غير قطبية (Non-polar covalent) بين ذرتين متماثلتين أي بنفس الكهروسلبية مثل F—F وH—H وO=O، والإلكترونات موزعة بالتساوي. وقطبية (Polar covalent) بين ذرتين مختلفتين في الكهروسلبية مثل H—F وC=O، فتُسحب الإلكترونات نحو الذرة الأعلى كهروسلبية وتظهر شحنات جزئية δ⁺ وδ⁻.",
      "وقطبية الرابطة تزيد بزيادة فرق الكهروسلبية: C—F > C—Cl > C—Br > C—I، وكذلك C—F > C—O > C—N > C—H. وترتيب الكهروسلبية المحفوظ: F > O > N > Cl > S > Br > I > C > H.",
      "والغازات النبيلة He وNe وAr وKr وXe أحادية الذرة ولا تكوّن روابط تساهمية عادية، لأن غلافها الخارجي ممتلئ تمامًا فلا تحتاج إلى مشاركة إلكترونات."
    ] },

    { t: "h", x: "9) Sigma and Pi Bonds" },
    { t: "table", head: ["Bond type", "Formation", "Example", "Length and strength"], rows: [
      ["Single", "One σ bond", "Cl—Cl", "The longest and weakest"],
      ["Double", "One σ bond + one π bond", "O=O", "Shorter and stronger"],
      ["Triple", "One σ bond + two π bonds", "N≡N", "The shortest and strongest"]
    ] },
    { t: "p", x: "Bond length: single > double > triple, while the strength is the opposite: single < double < triple." },
    { t: "h4", x: "Properties of covalent compounds" },
    { t: "ol", x: [
      "Low melting and boiling points.",
      "They do not conduct electricity, so they are insulators.",
      "They dissolve in non-polar solvents such as benzene.",
      "They may be solid, liquid or gas at room temperature."
    ] },
    { t: "ar", x: [
      "الرابطة الأحادية (Single) فيها رابطة σ واحدة مثل Cl—Cl، والثنائية (Double) فيها رابطة σ ورابطة π مثل O=O، والثلاثية (Triple) فيها رابطة σ ورابطتا π مثل N≡N.",
      "وطول الرابطة: أحادية > ثنائية > ثلاثية، أما القوة فبالعكس: أحادية < ثنائية < ثلاثية. أي أن الرابطة الثلاثية أقصر وأقوى، لأن عدد الإلكترونات المشاركة أكبر.",
      "وخواص المركبات التساهمية أربع: درجة انصهار وغليان منخفضة، ولا توصل الكهرباء أي عازل، وتذوب في المذيبات غير القطبية مثل البنزين، وقد تكون صلبة أو سائلة أو غازية في درجة حرارة الغرفة."
    ] },

    { t: "h", x: "10) The Steps of Drawing a Lewis Structure" },
    { t: "ol", x: [
      "Count the total valence electrons: a negative charge adds one electron per charge, and a positive charge removes one electron per charge.",
      "Draw the skeleton: put the least electronegative atom in the centre, and hydrogen is always a terminal atom.",
      "Count the available electrons = total valence electrons - the electrons used in bonds.",
      "Count the required electrons for every atom to reach eight: zero for hydrogen, and 8 minus the number of its shared electrons for any other atom.",
      "Compare the two numbers: if they are equal, place the available electrons as lone pairs on the central atom; if the required exceeds the available by 2, turn a single bond into a double bond; if it exceeds by 4, turn a single bond into a triple bond or two singles into two doubles."
    ] },
    { t: "ex", title: "Example 1: water H2O", lines: [
      "Step 1: O = 6 and 2H = 2, so the total is 8.",
      "Step 2: the skeleton H—O—H.",
      "Step 3: the shared electrons are 4, so the available = 8 - 4 = 4.",
      "Step 4: the required for oxygen = 8 - 4 = 4, and for hydrogen zero.",
      "Step 5: the two numbers are equal, so the two pairs go on the oxygen."
    ] },
    { t: "ex", title: "Example 2: ammonia NH3", lines: [
      "Total = 5 + 3 = 8.",
      "Shared = 6, that is three bonds, so the available = 8 - 6 = 2.",
      "Required for nitrogen = 8 - 6 = 2, so available = required, and the lone pair goes on the nitrogen."
    ] },
    { t: "ex", title: "Example 3: the ammonium ion NH4⁺", lines: [
      "Total = 5 + 4 - 1 = 8, because the positive charge removes one electron.",
      "Shared = 8, so the available = 8 - 8 = 0, and the required = 0.",
      "= four bonds and no lone pairs, three of them ordinary covalent and one coordinate."
    ] },
    { t: "ex", title: "Example 4: the hydroxide ion OH⁻", lines: [
      "Total = 6 + 1 + 1 = 8, because the negative charge adds one electron.",
      "Shared = 2, so the available = 6, and the required for oxygen = 8 - 2 = 6.",
      "= one bond and three lone pairs on the oxygen, and the negative charge is on it."
    ] },
    { t: "ex", title: "Example 5: the hypochlorite ion OCl⁻", lines: [
      "Total = 6 + 7 + 1 = 14.",
      "Shared = 2, so the available = 12, and the required = (8-2) + (8-2) = 12.",
      "= one bond between O and Cl, and 6 lone pairs distributed over the two."
    ] },
    { t: "ex", title: "Example 6: methanol CH3OH", lines: [
      "Total = 4 + 6 + 4 = 14.",
      "Shared = 10, that is 5 bonds, so the available = 4.",
      "Required for oxygen = 8 - 4 = 4, and for carbon = 8 - 8 = 0.",
      "= two lone pairs on the oxygen."
    ] },
    { t: "ar", x: [
      "خطوات رسم بنية لويس خمس، وهي التي تحل كل أمثلة الفصل. أولًا احسب مجموع إلكترونات التكافؤ، مع إضافة إلكترون لكل شحنة سالبة وطرح إلكترون لكل شحنة موجبة. ثانيًا ارسم الهيكل بوضع الذرة الأقل كهروسلبية في المركز، والهيدروجين دائمًا ذرة طرفية.",
      "ثالثًا احسب الإلكترونات المتاحة = مجموع إلكترونات التكافؤ - الإلكترونات المشاركة في الروابط. رابعًا احسب المطلوب لتصل كل ذرة إلى ثمانية: للهيدروجين صفر، ولأي ذرة 8 - عدد إلكتروناتها المشاركة. خامسًا قارن العددين: لو تساويا ضع الإلكترونات المتاحة كأزواج غير مشاركة على الذرة المركزية، ولو زاد المطلوب عن المتاح بـ 2 حوّل رابطة أحادية إلى ثنائية، ولو زاد بـ 4 حوّل رابطة أحادية إلى ثلاثية أو رابطتين إلى ثنائيتين.",
      "وفي الماء H2O: المجموع 8، والمشارك 4، فالمتاح 4، والمطلوب للأكسجين 4، فيوضع الزوجان على الأكسجين. وفي الأمونيا NH3: المجموع 8، والمشارك 6، فالمتاح 2، ويوضع الزوج الحر على النيتروجين. وفي NH4⁺: المجموع 8 لأن الشحنة الموجبة تقلل إلكترونًا، والمشارك 8، فالمتاح صفر، فالمتاح = المطلوب.",
      "وفي OH⁻: المجموع 8 لأن الشحنة السالبة تزيد إلكترونًا، والمشارك 2، فالمتاح 6، أي رابطة وثلاثة أزواج حرة على الأكسجين والشحنة عليه. وفي OCl⁻: المجموع 14، والمشارك 2، فالمتاح 12، وهو مساوٍ للمطلوب. وفي CH3OH: المجموع 14، والمشارك 10 أي 5 روابط، فالمتاح 4 أي زوجان حران على الأكسجين."
    ] },

    { t: "h", x: "11) Examples that Need a Double Bond, and Resonance" },
    { t: "ex", title: "Example 1: sulfur dioxide SO2", lines: [
      "Total = 6 + 12 = 18, and shared = 4, so the available is 14.",
      "Required = (8-4) for sulfur + (8-2) × 2 for oxygen = 4 + 12 = 16.",
      "The required exceeds the available by 2, so a single bond is turned into a double bond.",
      "= two resonance structures, and the real structure is their average."
    ] },
    { t: "ex", title: "Example 2: sulfur trioxide SO3", lines: [
      "Total = 6 + 18 = 24, and shared = 6, so the available is 18.",
      "Required = (8-6) + (8-2) × 3 = 2 + 18 = 20, which is 2 more.",
      "= three resonance structures, and the real structure is their average."
    ] },
    { t: "ex", title: "Example 3: the carbonate ion CO3²⁻", lines: [
      "Total = 4 + 18 + 2 = 24, and shared = 6, so the available is 18.",
      "Required = (8-6) + (8-2) × 3 = 20, which is 2 more.",
      "= three resonance structures, and the -2 charge is distributed over the three oxygen atoms."
    ] },
    { t: "ex", title: "Example 4: the nitrate ion NO3⁻", lines: [
      "Total = 5 + 18 + 1 = 24, and shared = 6, so the available is 18, and the required is 20.",
      "= three resonance structures, and the -1 charge is distributed over the oxygens."
    ] },
    { t: "ex", title: "Example 5: the nitrogen molecule N2", lines: [
      "Total = 5 × 2 = 10, and shared = 2, so the available is 8.",
      "Required = (8-2) × 2 = 12, which is 4 more.",
      "= a triple bond N≡N with a lone pair on each atom."
    ] },
    { t: "h4", x: "The definition of resonance" },
    { t: "p", x: "Resonance is the existence of the molecule in more than one Lewis structure, and the real structure is the average of these structures, the resonance hybrid, in which the electrons are delocalised, moving over the whole molecule and not only between two atoms." },
    { t: "ar", x: [
      "بعض البنيات تحتاج رابطة مزدوجة، وتُعرف بخطوة المقارنة: إذا زاد المطلوب عن المتاح بـ 2 نحوّل رابطة أحادية إلى ثنائية، وإذا زاد بـ 4 نحوّل إلى ثلاثية أو رابطتين إلى ثنائيتين.",
      "فثاني أكسيد الكبريت SO2: المجموع 18، والمشارك 4، فالمتاح 14، والمطلوب 16، أي زيادة 2، فتصبح له بنيتا رنين. وثالث أكسيد الكبريت SO3: المجموع 24، والمشارك 6، فالمتاح 18، والمطلوب 20، أي ثلاث بنيات رنين. وأيون الكربونات CO3²⁻: المجموع 24، والمطلوب 20، فثلاث بنيات رنين والشحنة -2 موزعة على ذرات الأكسجين الثلاث. وأيون النترات NO3⁻: المجموع 24، والمطلوب 20، فثلاث بنيات والشحنة -1 موزعة على الأكسجين. والنيتروجين N2: المجموع 10، والمشارك 2، فالمتاح 8، والمطلوب 12 أي زيادة 4، فرابطة ثلاثية N≡N.",
      "والرنين (Resonance) هو وجود الجزيء في أكثر من بنية لويس واحدة، والبنية الحقيقية هي متوسط هذه البنيات (Resonance hybrid)، وتكون الإلكترونات فيه غير متمركزة (Delocalized) تتحرك في الجزيء كله وليس بين ذرتين فقط. ولهذا لا تُوجد بنية واحدة صحيحة لجزيء CO3²⁻، بل الثلاث بنيات متوسطها."
    ] },

    { t: "h", x: "12) Formal Charge" },
    { t: "p", x: "When a molecule has more than one possible Lewis structure, we choose the most stable one by calculating the formal charge of each atom:" },
    { t: "f", x: "Cf = (valence e of the atom) - (unshared e + number of bonds)" },
    { t: "p", x: "And the two rules: the formal charges should be zero or close to zero, and the negative charge should sit on the more electronegative atom." },
    { t: "ex", title: "Example 1: CO2", lines: [
      "The structure O≡C—O: Cf for the first oxygen = 6 - (2+3) = +1, for the carbon = 4 - (0+4) = 0, and for the second oxygen = 6 - (6+1) = -1.",
      "The structure O=C=O: Cf for each oxygen = 6 - (4+2) = 0, and for the carbon = 4 - (0+4) = 0.",
      "= the second structure is more stable because all the charges are zero."
    ] },
    { t: "ex", title: "Example 2: N2O", lines: [
      "The structure N≡N—O: the charges are 0, +1 and -1, and the negative charge is on the more electronegative oxygen, so it is the most stable.",
      "= the order: N≡N—O is better than N=N=O which is better than N—N≡O."
    ] },
    { t: "ex", title: "Example 3: the NCO⁻ ion", lines: [
      "The structure N≡C—O⁻: the charges are 0, 0 and -1, and the negative charge is on the more electronegative oxygen.",
      "= it is the most stable, then N=C=O, and the least stable is N⁻—C≡O⁺."
    ] },
    { t: "ar", x: [
      "الشحنة الشكلية (Formal Charge) هي الطريقة التي نختار بها البنية الأكثر استقرارًا عندما يكون للجزيء أكثر من بنية لويس ممكنة. والصيغة: Cf = (valence e of the atom) - (unshared e + number of bonds)، أي إلكترونات التكافؤ ناقص (الإلكترونات غير المشاركة + عدد الروابط).",
      "والقاعدتان: أن تكون الشحنات الشكلية صفرًا أو قريبة من الصفر، وأن تكون الشحنة السالبة على الذرة الأكثر كهروسلبية.",
      "ففي CO2 البنية O=C=O كل شحناتها صفر فهي الأكثر استقرارًا، أما O≡C—O ففيها +1 و-1. وفي N2O البنية N≡N—O شحناتها 0 و+1 و-1 والشحنة السالبة على الأكسجين الأكثر كهروسلبية، فهي الأفضل. وفي NCO⁻ البنية N≡C—O⁻ شحناتها 0 و0 و-1 وهي الأكثر استقرارًا.",
      "وانتبه: الإلكترونات المشاركة تُحسب بعدد الروابط وليس بعدد الإلكترونات، وهذا هو الخطأ الأشهر في هذا السؤال."
    ] },

    { t: "h", x: "13) The Exceptions to the Octet Rule" },
    { t: "h4", x: "a) Molecules with an odd number of valence electrons" },
    { t: "p", x: "Such as NO, with 11 electrons, and NO2, with 17 electrons, so not every electron can be paired and not every atom can reach eight." },
    { t: "h4", x: "b) The incomplete octet" },
    { t: "p", x: "Central atoms surrounded by fewer than four pairs, such as BeCl2 where beryllium has 4 electrons around it, and BF3 and BCl3 where boron has 6 electrons around it. The real structure is the one in which the formal charges are zero, and the structure that forces the octet is unstable and does not exist." },
    { t: "h4", x: "c) The expanded octet" },
    { t: "p", x: "Central atoms surrounded by more than four pairs, and this is possible only in elements that have empty d orbitals, which is why phosphorus can form PCl5 while nitrogen cannot form NCl5." },
    { t: "table", head: ["Molecule", "Valence electrons", "Around the central atom"], rows: [
      ["PCl5", "5 + (7 × 5) = 40", "10 electrons"],
      ["SF6", "6 + (7 × 6) = 48", "12 electrons"],
      ["SF4", "6 + (7 × 4) = 34", "An expanded octet"],
      ["XeF4", "8 + (7 × 4) = 36", "An expanded octet"],
      ["XeCl2", "8 + (7 × 2) = 22", "An expanded octet"],
      ["ClF3", "7 + (7 × 3) = 28", "An expanded octet"]
    ] },
    { t: "note", x: "All the halogens can be a central atom except fluorine, which is always a terminal atom because it is the most electronegative." },
    { t: "ex", title: "Example: PCl5", lines: [
      "Total = 5 + 35 = 40, and shared = 10, so the available is 30.",
      "Required for each chlorine = 8 - 2 = 6, for the five = 30, and for the phosphorus zero.",
      "= available = required, and the pairs go on the chlorine atoms, with the phosphorus surrounded by 10 electrons."
    ] },
    { t: "ar", x: [
      "استثناءات قاعدة الثمانية ثلاثة أنواع. النوع الأول جزيئات بعدد فردي من إلكترونات التكافؤ مثل NO (11 إلكترونًا) وNO2 (17 إلكترونًا)، فلا يمكن أن يكون كل إلكترون متزاوجًا ولا أن تصل كل ذرة إلى ثمانية.",
      "والنوع الثاني نقص الثمانية (Incomplete Octet)، أي ذرات مركزية تحيط بها أزواج أقل من أربعة، مثل BeCl2 حيث البيليوم حوله 4 إلكترونات، وBF3 وBCl3 حيث البورون حوله 6 إلكترونات. والبنية الحقيقية هي التي تكون فيها الشحنات الشكلية صفرًا.",
      "والنوع الثالث الثمانية الموسعة (Expanded Octet)، أي ذرات مركزية تحيط بها أكثر من أربعة أزواج، وهذا ممكن فقط في العناصر التي بها أوربيتالات d فارغة، لذلك يستطيع الفوسفور تكوين PCl5 بينما لا يستطيع النيتروجين تكوين NCl5.",
      "وفي PCl5: المجموع 40، والمشارك 10، فالمتاح 30، والمطلوب لكل كلور 6 وللخمسة 30، فالمتاح = المطلوب، والفوسفور محاط بـ 10 إلكترونات. وكل الهالوجينات يمكن أن تكون ذرة مركزية ما عدا الفلور، فهو دائمًا ذرة طرفية لأنه الأعلى في الكهروسلبية."
    ] },

    { t: "h", x: "14) The Coordinate Bond" },
    { t: "p", x: "The coordinate bond forms between a metal ion that has an empty orbital, that is an electron acceptor, and a molecule or ion rich in electrons called a ligand, and it is written M ← Ligand." },
    { t: "ul", x: [
      "The metal or the acceptor ion is a Lewis acid, because a Lewis acid is any species that accepts an electron pair, such as Fe²⁺, Cu²⁺, Fe³⁺, Co²⁺ and Co³⁺.",
      "The ligand is a Lewis base, because it donates an electron pair, and it may be a neutral molecule such as NH3 and H2O or an ion such as Cl⁻, CN⁻ and SO4²⁻."
    ] },
    { t: "p", x: "The coordination number is the number of coordinate bonds, that is the number of donor atoms around the metal ion." },
    { t: "table", head: ["Ligand type", "Number of donor atoms", "Examples"], rows: [
      ["Monodentate", "One atom", "H2O, NH3, Cl⁻"],
      ["Bidentate", "Two atoms", "Ethylenediamine H2N—CH2—CH2—NH2"],
      ["Polydentate", "More than two atoms", "EDTA, which has 6 donor atoms"]
    ] },
    { t: "p", x: "Bidentate and polydentate ligands are called chelating agents. Examples of coordination numbers in biological compounds: haemoglobin 4, that is four nitrogen atoms, chlorophyll 4, and vitamin B12 six." },
    { t: "ex", title: "Example: the types of bonds in NH4Cl", lines: [
      "Between nitrogen and hydrogen: three ordinary covalent bonds and one coordinate bond.",
      "Between NH4⁺ and Cl⁻: an ionic bond."
    ] },
    { t: "ex", title: "Example: the types of bonds in BCl3 + NH3", lines: [
      "Inside BCl3 there are covalent bonds, and inside NH3 there are covalent bonds.",
      "= on combination H3N → BCl3 forms with a coordinate bond from the lone pair of nitrogen to the empty orbital of boron."
    ] },
    { t: "ar", x: [
      "الرابطة التناسقية (Coordination Bond) تتكون بين أيون فلز به أوربيتال فارغ أي مستقبل إلكترونات، وجزيء أو أيون غني بالإلكترونات يسمى ليجند (Ligand)، وتُكتب M ← Ligand.",
      "والفلز أو الأيون المستقبل هو حمض لويس (Lewis acid)، لأن حمض لويس هو أي نوع يستقبل زوج إلكترونات، مثل Fe²⁺ وCu²⁺ وFe³⁺ وCo²⁺ وCo³⁺. والليجند قاعدة لويس (Lewis base)، لأنها تمنح زوج إلكترونات، وقد تكون جزيئًا متعادلًا مثل NH3 وH2O أو أيونًا مثل Cl⁻ وCN⁻ وSO4²⁻.",
      "وعدد التناسق (Coordination number) هو عدد الروابط التناسقية، أي عدد الذرات المانحة المحيطة بأيون الفلز. والليجندات ثلاثة أنواع: أحادي المخلب (Monodentate) بذرة مانحة واحدة مثل H2O وNH3 وCl⁻، وثنائي المخلب (Bidentate) بذرتين مثل الإيثيلين ديامين، ومتعدد المخلب (Polydentate) بأكثر من ذرتين مثل EDTA وله 6 ذرات مانحة.",
      "وأمثلة أعداد التناسق في المركبات الحيوية: الهيموجلوبين 4 أي أربع ذرات نيتروجين، والكلوروفيل 4، وفيتامين B12 ستة. وفي NH4Cl: بين النيتروجين والهيدروجين ثلاث روابط تساهمية عادية ورابطة تناسقية واحدة، وبين NH4⁺ وCl⁻ رابطة أيونية."
    ] },

    { t: "h", x: "15) Valence Bond Theory and Hybridisation" },
    { t: "p", x: "For a bond to form, an atomic orbital from each atom must overlap. But the ordinary shapes of the orbitals, the spherical s and the dumbbell p, do not agree with the known geometries of molecules, so the theory assumed that the atom promotes an electron (e-Promotion) and then mixes its orbitals to form hybrid orbitals of equal energy with the same shape and direction." },
    { t: "p", x: "An important rule: the number of hybrid orbitals = the number of atomic orbitals that enter the hybridisation = the number of effective electron groups around the central atom." },
    { t: "h4", x: "a) sp hybridisation" },
    { t: "p", x: "Hybridising one s orbital with one p orbital produces two sp hybrid orbitals on a straight line, and two unhybridised p orbitals remain that form the two π bonds." },
    { t: "table", head: ["Molecule", "Shape", "Bond angle", "Effective groups", "Bonds"], rows: [
      ["BeCl2 (AB2)", "Linear", "180°", "2", "2 σ bonds"],
      ["C2H2 (acetylene)", "Linear", "180°", "2", "2 σ bonds + 2 π bonds"]
    ] },
    { t: "h4", x: "b) sp2 hybridisation" },
    { t: "p", x: "Hybridising an s orbital with two p orbitals produces three sp2 orbitals in one plane, and one unhybridised p orbital remains that forms a π bond." },
    { t: "table", head: ["Molecule", "Shape", "Bond angle", "Effective groups", "Bonds"], rows: [
      ["BF3 (AB3)", "Trigonal planar", "120°", "3", "3 σ bonds"],
      ["C2H4 (ethylene)", "Trigonal planar", "120°", "3", "3 σ bonds + one π bond"]
    ] },
    { t: "h4", x: "c) sp3 hybridisation" },
    { t: "p", x: "Hybridising an s orbital with three p orbitals produces four sp3 orbitals in tetrahedral directions." },
    { t: "table", head: ["Molecule", "Shape", "Bond angle", "Effective groups"], rows: [
      ["CH4 and CCl4 (AB4)", "Tetrahedral", "109.5°", "4"],
      ["NH3 (AB4E)", "Trigonal pyramidal", "Less than 109.5°", "4"],
      ["H2O (AB3E2)", "Bent (V)", "Much less than 109.5°", "4"]
    ] },
    { t: "p", x: "In NH3 there is one lone pair beside three bonds, and in H2O there are two lone pairs beside two bonds. Lone pairs repel more strongly than bonds so they squeeze the angle below 109.5°, and the squeeze is greater in water because it has two lone pairs." },
    { t: "h4", x: "d) sp3d and sp3d2 hybridisation" },
    { t: "table", head: ["Molecule", "Hybridisation", "Shape", "Bond angle", "Effective groups"], rows: [
      ["PCl5 (AB5)", "sp3d", "Trigonal bipyramidal", "90°, 120° and 180°", "5"],
      ["SF6 (AB6)", "sp3d2", "Octahedral", "90° and 180°", "6"]
    ] },
    { t: "ex", title: "Example: N≡N", lines: [
      "Nitrogen is 1s² 2s² 2p³, it hybridises the 2s orbital with one 2p orbital to form two sp orbitals, and Py and Pz remain unhybridised.",
      "= one σ bond between the two sp orbitals, two π bonds from the two unhybridised orbitals, and a lone pair on each atom."
    ] },
    { t: "ex", title: "Example: C2H4", lines: [
      "Each carbon: 3 σ bonds, two with hydrogen and one with the other carbon, and a π bond from the unhybridised p orbital.",
      "= the C—H bond is of the sp²-s type, the C—C bond is of the sp²-sp² type, and the π bond is of the p-p type."
    ] },
    { t: "ex", title: "Example: C2H2", lines: [
      "Each carbon: a σ bond with hydrogen and a σ bond with the other carbon, and two π bonds from the two unhybridised p orbitals.",
      "= the shape is linear with an angle of 180°."
    ] },
    { t: "note", x: "A quick summary of the angles: sp = 180°, sp² = 120°, sp³ = 109.5°, sp³d = 90°, 120° and 180°, sp³d² = 90° and 180°." },
    { t: "ar", x: [
      "نظرية رابطة التكافؤ (VBT) تبدأ من فكرة أن الرابطة تحتاج تداخل أوربيتال ذري من كل ذرة. لكن الأشكال العادية للأوربيتالات، أي s الكروي وp الدمبل، لا تتفق مع الأشكال الهندسية المعروفة للجزيئات، فافترضت النظرية أن الذرة تُرقّي إلكترونًا (e-Promotion) ثم تخلط أوربيتالاتها لتكوين أوربيتالات مهجنة (Hybrid orbitals) متساوية في الطاقة ولها نفس الشكل والاتجاه.",
      "والقاعدة المهمة: عدد الأوربيتالات المهجنة = عدد الأوربيتالات الذرية الداخلة في التهجين = عدد المجموعات الإلكترونية الفعالة حول الذرة المركزية. فمجموعتان تعني sp وشكلًا خطيًا بزاوية 180°، وثلاث مجموعات تعني sp² وشكلًا مستويًا ثلاثيًا بزاوية 120°، وأربع مجموعات تعني sp³ وشكلًا رباعي السطوح بزاوية 109.5°، وخمس مجموعات تعني sp³d وشكلًا ثنائي الهرم الثلاثي، وست مجموعات تعني sp³d² وشكلًا ثماني السطوح.",
      "والأزواج الحرة تتنافر أكثر من الروابط فتضغط الزاوية: في NH3 زوج حر واحد فالشكل هرم ثلاثي والزاوية أقل من 109.5°، وفي H2O زوجان حران فالشكل منحني والزاوية أقل بكثير من 109.5°.",
      "وملخص الزوايا: sp = 180°، وsp² = 120°، وsp³ = 109.5°، وsp³d = 90° و120° و180°، وsp³d² = 90° و180°. وفي N≡N تكون رابطة σ من الأوربيتالين sp ورابطتا π من الأوربيتالين غير المهجنين."
    ] }
  ]
});
