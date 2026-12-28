window.CONTENT.chapters.push({
  id: "ch5",
  num: "Chapter 5",
  title: "Bond Theories: MOT",
  en: "Molecular Orbital Theory",
  summary: "Molecular orbital theory: the formation of bonding and antibonding orbitals, the energy order, bond order, magnetism, and the diagrams of H2, He2, Li2, B2, C2, N2, O2, F2, Ne2, NO, CO and CN.",
  blocks: [
    { t: "h", x: "1) Why We Need Molecular Orbital Theory" },
    { t: "p", x: "Valence bond theory (VBT) and hybridisation explain shapes and angles well, but they fail to explain some facts, the most famous being that the oxygen molecule O2 is paramagnetic although all its electrons appear to be paired in the double bond model." },
    { t: "p", x: "Molecular orbital theory (MOT) deals with this problem, because it does not look at the bond as a pair of electrons between two atoms, but looks at the electrons as belonging to the whole molecule." },
    { t: "p", x: "The basic ideas of the theory as in the lecture:" },
    { t: "ol", x: [
      "The electrons are arranged in molecular orbitals, and these orbitals are what explain the magnetism of the molecule.",
      "The atomic orbitals of different atoms combine to form molecular orbitals (MO).",
      "The electrons belong to the molecule as a whole, and do not belong to any one of the atoms that make it up.",
      "Electrons are added to the molecular orbitals according to the Aufbau order, the Pauli principle and Hund's rule."
    ] },
    { t: "ar", x: [
      "لماذا نحتاج نظرية الأوربيتالات الجزيئية؟ لأن نظرية رابطة التكافؤ (VBT) والتهجين تشرح الأشكال الهندسية والزوايا بشكل جيد، لكنها تفشل في تفسير بعض الحقائق، وأشهرها أن جزيء الأكسجين O2 بارامغناطيسي رغم أن كل إلكتروناته تبدو متزاوجة في نموذج الرابطة الثنائية.",
      "ونظرية الأوربيتالات الجزيئية (Molecular Orbital Theory, MOT) تعالج هذه المشكلة، لأنها لا تنظر إلى الرابطة كزوج إلكترونات بين ذرتين، بل تنظر إلى الإلكترونات كملك للجزيء كله.",
      "وأفكارها الأساسية أربع: أن الإلكترونات مرتبة في أوربيتالات جزيئية وهي التي تُفسر مغناطيسية الجزيء، وأن الأوربيتالات الذرية لذرات مختلفة تتحد لتكوين أوربيتالات جزيئية، وأن الإلكترونات تنتمي إلى الجزيء ككل ولا تنتمي إلى أي ذرة من الذرات المكوّنة له، وأن الإلكترونات تُضاف حسب ترتيب أوفباو ومبدأ باولي وقاعدة هوند."
    ] },

    { t: "h", x: "2) The Formation of Molecular Orbitals" },
    { t: "p", x: "The merging of two atomic orbitals produces two molecular orbitals:" },
    { t: "ul", x: [
      "A bonding molecular orbital: lower in energy than the two atomic orbitals, with the electron concentrated between the two nuclei, which strengthens the bond.",
      "An antibonding molecular orbital: higher in energy, with a node between the two nuclei, so its occupation weakens the bond."
    ] },
    { t: "p", x: "The molecular orbitals take the letters σ and π, and the antibonding orbitals are written with a star, such as σ* and π*." },
    { t: "table", head: ["Type of overlap", "Product", "Example"], rows: [
      ["End-on overlap", "σ bonding and σ* antibonding", "Facing s or pz orbitals"],
      ["Sideway overlap", "π bonding and π* antibonding", "Parallel px and py orbitals"]
    ] },
    { t: "ar", x: [
      "اندماج أوربيتالين ذريين ينتج أوربيتالين جزيئيين. الأوربيتال الجزيئي الرابط (Bonding MO) أقل طاقة من الأوربيتالين الذريين، ويتركز فيه الإلكترون بين النواتين فيقوّي الرابطة. والأوربيتال الجزيئي المضاد للرابطة (Antibonding MO) أعلى طاقة، وفيه عقدة (Node) بين النواتين، فوجوده يضعف الرابطة.",
      "وتأخذ الأوربيتالات الجزيئية الحروف σ وπ، وتُكتب الأوربيتالات المضادة بنجمة * مثل σ* وπ*. ويكون التداخل من النهاية (End-on overlap) في أوربيتالات s أو pz المتقابلة وينتج σ وσ*، والتداخل الجانبي (Sideway overlap) في أوربيتالات px وpy المتوازية وينتج π وπ*.",
      "والنتيجة العملية: عدد الأوربيتالات الجزيئية الناتجة يساوي عدد الأوربيتالات الذرية الداخلة، نصفها رابط ونصفها مضاد، وهذا هو سبب أن جزيء He2 لا يوجد لأن إلكتروناته تملأ الرابط والمضاد معًا."
    ] },

    { t: "h", x: "3) Bond Order" },
    { t: "f", x: "Bond order = ½ (bonding e − antibonding e)" },
    { t: "ul", x: [
      "A bond order of 1 means a single bond, 2 a double bond and 3 a triple bond.",
      "The higher the bond order the stronger and more energetic the bond and the shorter its length.",
      "If the bond order is zero the molecule does not exist.",
      "If the molecule has unpaired electrons in a molecular orbital it is paramagnetic, and if they are all paired it is diamagnetic."
    ] },
    { t: "ex", title: "Example 1: H2", lines: [
      "Each hydrogen atom has one electron in 1s, so the bonding orbital σ1s fills with two electrons and there is no electron in σ*1s.",
      "= bond order = ½ (2 - 0) = 1",
      "= diamagnetic, and the molecule exists with a single bond."
    ] },
    { t: "ex", title: "Example 2: He2", lines: [
      "Each helium atom has two electrons, so σ1s fills with two electrons and σ*1s with two electrons.",
      "= bond order = ½ (2 - 2) = 0",
      "= the molecule does not exist, which is why helium is a monatomic gas."
    ] },
    { t: "ex", title: "Example 3: Li2", lines: [
      "The configuration: (σ1s)² (σ*1s)² (σ2s)²",
      "= bonding electrons 4 and antibonding 2, so the bond order = ½ (4 - 2) = 1",
      "= diamagnetic, and the molecule exists with a single bond."
    ] },
    { t: "ar", x: [
      "رتبة الرابطة (Bond Order) هي المقياس الرقمي لقوة الرابطة، وصيغتها: Bond order = ½ (bonding e − antibonding e)، أي نصف الفرق بين إلكترونات الأوربيتالات الرابطة والمضادة.",
      "ورتبة الرابطة 1 تعني رابطة أحادية، و2 ثنائية، و3 ثلاثية. وكلما زادت رتبة الرابطة زادت قوة الرابطة وطاقتها وقل طولها. وإذا كانت رتبة الرابطة صفرًا فالجزيء لا يوجد. وإذا كان بالجزيء إلكترونات فردية في أوربيتال جزيئي فهو بارامغناطيسي، وإذا كانت كلها متزاوجة فهو ديامغناطيسي.",
      "وفي H2: إلكترونان في σ1s ولا شيء في σ*1s، فرتبة الرابطة = ½ (2 - 0) = 1 وهو ديامغناطيسي. وفي He2: إلكترونان في الرابط وإلكترونان في المضاد، فرتبة الرابطة = 0 والجزيء لا يوجد، ولهذا الهيليوم غاز أحادي الذرة. وفي Li2: التوزيع (σ1s)² (σ*1s)² (σ2s)²، فرتبة الرابطة = ½ (4 - 2) = 1."
    ] },

    { t: "h", x: "4) The Energy Order in Second Period Molecules" },
    { t: "p", x: "There are two orders depending on the size of the element:" },
    { t: "ul", x: [
      "The small elements (B2, C2 and N2): the overlap between the 2s and 2p orbitals is large, so σ2p rises above π2p, meaning π2p is filled first.",
      "The larger elements (O2, F2 and Ne2): the overlap is smaller, so σ2p is lower in energy than π2p, meaning σ2p is filled first."
    ] },
    { t: "table", head: ["Molecule", "Number of electrons", "Bond order", "Magnetism", "Note"], rows: [
      ["B2", "10", "1", "Paramagnetic", "Two unpaired electrons in π2p"],
      ["C2", "12", "2", "Diamagnetic", "A double bond"],
      ["N2", "14", "3", "Diamagnetic", "A triple bond, the most stable"],
      ["O2", "16", "2", "Paramagnetic", "Two unpaired electrons in π*2p"],
      ["F2", "18", "1", "Diamagnetic", "A single bond"],
      ["Ne2", "20", "0", "Diamagnetic", "Does not exist"]
    ] },
    { t: "ex", title: "Example: N2", lines: [
      "The configuration: (σ1s)² (σ*1s)² (σ2s)² (σ*2s)² (π2p)⁴ (σ2p)²",
      "= bonding electrons 8 and antibonding 2, so the bond order = ½ (8 - 2) = 3",
      "= diamagnetic, with a triple bond, which is why nitrogen is so unreactive."
    ] },
    { t: "ex", title: "Example: O2", lines: [
      "The configuration: (σ1s)² (σ*1s)² (σ2s)² (σ*2s)² (σ2p)² (π2p)⁴ (π*2p)²",
      "= bonding electrons 8 and antibonding 4, so the bond order = ½ (8 - 4) = 2",
      "= the last two electrons in π*2p are unpaired, so the molecule is paramagnetic, and this is what VBT could not explain."
    ] },
    { t: "ex", title: "Example: F2", lines: [
      "The configuration ends with (π*2p)⁴, meaning all the electrons are paired.",
      "= bond order = ½ (8 - 6) = 1, and the molecule is diamagnetic."
    ] },
    { t: "ex", title: "Example: B2", lines: [
      "The configuration ends with (π2p)² in two different orbitals according to Hund's rule.",
      "= bond order = ½ (4 - 2) = 1, and the two electrons are unpaired so the molecule is paramagnetic."
    ] },
    { t: "note", x: "The golden order for bond order questions: H2 = 1, He2 = 0, Li2 = 1, B2 = 1, C2 = 2, N2 = 3, O2 = 2, F2 = 1, Ne2 = 0." },
    { t: "ar", x: [
      "ترتيب الطاقة في جزيئات الدورة الثانية نوعان حسب حجم العنصر. العناصر الصغيرة B2 وC2 وN2 فيها التداخل بين أوربيتالات 2s و2p كبير، فيرتفع σ2p فوق π2p، أي أن π2p يُملأ أولًا. والعناصر الأكبر O2 وF2 وNe2 فيها التداخل أصغر، فيكون σ2p أقل طاقة من π2p، أي أن σ2p يُملأ أولًا.",
      "والجدول يلخص النتائج: B2 رتبة الرابطة 1 وهو بارامغناطيسي بإلكترونين فرديين في π2p، وC2 رتبة 2 وديامغناطيسي، وN2 رتبة 3 وديامغناطيسي وهو الأكثر استقرارًا، وO2 رتبة 2 وبارامغناطيسي بإلكترونين فرديين في π*2p، وF2 رتبة 1 وديامغناطيسي، وNe2 رتبة 0 ولا يوجد.",
      "والترتيب الذهبي الذي يُحفظ للامتحان: H2 = 1، He2 = 0، Li2 = 1، B2 = 1، C2 = 2، N2 = 3، O2 = 2، F2 = 1، Ne2 = 0. وسبب مغناطيسية O2 هو الإلكترونان الأخيران في الأوربيتال المضاد π*2p، وهذا أهم إنجاز للنظرية."
    ] },

    { t: "h", x: "5) Heteronuclear Molecules" },
    { t: "p", x: "In molecules made of two different atoms such as NO, CO and CN, the atomic orbitals of the two atoms differ in energy, so the molecular orbital is closer in energy to the lower atomic orbital, that is to the more electronegative atom." },
    { t: "table", head: ["Molecule", "Number of electrons", "Bond order", "Magnetism"], rows: [
      ["NO", "15", "2.5", "Paramagnetic"],
      ["NO⁺", "14", "3", "Diamagnetic"],
      ["CO", "14", "3", "Diamagnetic"],
      ["CO⁺", "13", "2.5", "Paramagnetic"],
      ["CN", "13", "2.5", "Paramagnetic"],
      ["CN⁻", "14", "3", "Diamagnetic"],
      ["CN⁺", "12", "2", "Paramagnetic"]
    ] },
    { t: "ex", title: "Example 1: NO", lines: [
      "Nitrogen has 5 valence electrons and oxygen 6, so the total is 11 valence electrons, and with the 4 inner electrons in 1s and 2s the total is 15.",
      "= bond order = ½ (8 - 3) = 2.5",
      "= the molecule is paramagnetic because it contains an unpaired electron."
    ] },
    { t: "ex", title: "Example 2: NO⁺, CO and CN⁻", lines: [
      "All of them have 14 electrons, the same number as N2.",
      "= bond order 3, and all of them are diamagnetic."
    ] },
    { t: "ex", title: "Example 3: CN and CN⁺", lines: [
      "CN has 13 electrons, so the bond order = ½ (7 - 2) = 2.5 and it is paramagnetic.",
      "CN⁺ has 12 electrons, so the bond order = 2 and it is paramagnetic as well."
    ] },
    { t: "note", x: "A quick rule: every electron added to a bonding orbital raises the bond order by 0.5, and every electron added to an antibonding orbital lowers it by 0.5. That is why the bond order of NO⁺ is greater than that of NO, and of CN⁻ greater than CN." },
    { t: "ar", x: [
      "في الجزيئات المكوّنة من ذرتين مختلفتين مثل NO وCO وCN، تكون أوربيتالات الذرتين مختلفة في الطاقة، فيكون الأوربيتال الجزيئي أقرب في الطاقة إلى الأوربيتال الذري الأقل طاقة، أي إلى الذرة الأكثر كهروسلبية.",
      "والنتائج: NO به 15 إلكترونًا ورتبة الرابطة 2.5 وهو بارامغناطيسي، وNO⁺ به 14 إلكترونًا ورتبة 3 وديامغناطيسي، وCO رتبة 3 وديامغناطيسي، وCO⁺ رتبة 2.5 وبارامغناطيسي، وCN رتبة 2.5 وبارامغناطيسي، وCN⁻ رتبة 3 وديامغناطيسي، وCN⁺ رتبة 2 وبارامغناطيسي.",
      "والقاعدة السريعة: كل إلكترون يُضاف إلى أوربيتال رابط يزيد رتبة الرابطة بـ 0.5، وكل إلكترون يُضاف إلى أوربيتال مضاد يقللها بـ 0.5. ولهذا رتبة الرابطة في NO⁺ أكبر من NO، وفي CN⁻ أكبر من CN. ولاحظ أن كل الجزيئات التي بها 14 إلكترونًا مثل N2 وCO وCN⁻ وNO⁺ لها رتبة رابطة 3 وهي ديامغناطيسية."
    ] },

    { t: "h", x: "6) The Steps for Solving Any MOT Question" },
    { t: "ol", x: [
      "Count the total number of electrons in the molecule: the sum of the electrons of the atoms, then subtract one electron for each positive charge and add one for each negative charge.",
      "Write the configuration in the molecular orbitals in the energy order that suits the size of the element: for the small elements π2p comes before σ2p, and for the large ones σ2p comes before π2p.",
      "Fill the electrons according to Aufbau, Pauli and Hund.",
      "Calculate the bond order = ½ (bonding electrons - antibonding electrons).",
      "Decide the magnetism: an unpaired electron in any molecular orbital means paramagnetic.",
      "Compare the molecules: a higher bond order means a stronger and shorter bond, and removing an electron from a bonding orbital lowers the stability."
    ] },
    { t: "ex", title: "A complete worked example: which molecules have the longer bond?", lines: [
      "O2 has bond order 2, O2⁺ has 2.5, and O2²⁻ has 1.",
      "= O2²⁻ has the longest bond because its bond order is the lowest, and O2⁺ the shortest."
    ] },
    { t: "note", x: "The lecture's note: the small elements are B2, C2 and N2, and the large elements are O2, F2 and Ne2, and the difference between them is the amount of overlap between 2s and 2p." },
    { t: "ar", x: [
      "خطوات حل أي سؤال MOT ست: احسب عدد الإلكترونات الكلي في الجزيء، ثم اكتب التوزيع في الأوربيتالات الجزيئية بترتيب الطاقة المناسب لحجم العنصر، ثم املأ الإلكترونات حسب أوفباو وباولي وهوند، ثم احسب رتبة الرابطة = ½ (إلكترونات الرابطة - إلكترونات المضادة)، ثم حدد المغناطيسية، ثم قارن بين الجزيئات.",
      "والقاعدة في المقارنة: رتبة الرابطة الأعلى تعني رابطة أقوى وأقصر، وإزالة إلكترون من أوربيتال رابط تُقلل الاستقرار، وإضافته إلى أوربيتال مضاد تقلل رتبة الرابطة.",
      "وفي المثال: O2 رتبة 2، وO2⁺ رتبة 2.5، وO2²⁻ رتبة 1. إذن O2²⁻ أطول رابطة لأن رتبتها أقل، وO2⁺ أقصرها وأقواها. والعناصر الصغيرة هي B2 وC2 وN2، والكبيرة هي O2 وF2 وNe2، والفرق بينهما في مقدار التداخل بين 2s و2p."
    ] },

    { t: "h", x: "7) The Relation of MOT to Hybridisation" },
    { t: "p", x: "Hybridisation in chapter four explains shape and angle, and MOT explains energy and magnetism. That is why the two are asked about together: the shape from hybridisation, and the bond order and magnetism from MOT." },
    { t: "table", head: ["Molecule", "Hybridisation", "Shape", "Angle"], rows: [
      ["BeCl2", "sp", "Linear", "180°"],
      ["BF3", "sp²", "Trigonal planar", "120°"],
      ["CH4", "sp³", "Tetrahedral", "109.5°"],
      ["NH3", "sp³", "Trigonal pyramidal", "Less than 109.5°"],
      ["H2O", "sp³", "Bent", "Much less than 109.5°"],
      ["PCl5", "sp³d", "Trigonal bipyramidal", "90°, 120° and 180°"],
      ["SF6", "sp³d²", "Octahedral", "90° and 180°"]
    ] },
    { t: "note", x: "Chapter summary: the number of effective groups decides the hybridisation and the shape, and the number of electrons in the bonding and antibonding orbitals decides the bond order and the magnetism." },
    { t: "ar", x: [
      "التهجين في الفصل الرابع يشرح الشكل والزاوية، وMOT تشرح الطاقة والمغناطيسية، ولهذا يُسأل عن الاثنين معًا: الشكل من التهجين، ورتبة الرابطة والمغناطيسية من MOT.",
      "والجدول يجمع الحالات المطلوبة: BeCl2 تهجينه sp وشكله خطي بزاوية 180°، وBF3 تهجينه sp² وشكله مستوٍ ثلاثي بزاوية 120°، وCH4 تهجينه sp³ وشكله رباعي السطوح بزاوية 109.5°، وNH3 تهجينه sp³ وشكله هرم ثلاثي بزاوية أقل من 109.5°، وH2O تهجينه sp³ وشكله منحني بزاوية أقل بكثير، وPCl5 تهجينه sp³d وشكله ثنائي الهرم الثلاثي، وSF6 تهجينه sp³d² وشكله ثماني السطوح.",
      "وخلاصة الفصل: عدد المجموعات الفعالة يحدد التهجين والشكل، وعدد الإلكترونات في أوربيتالات الرابطة والمضادة يحدد رتبة الرابطة والمغناطيسية."
    ] },

    { t: "h", x: "8) A Comparison between VBT and MOT" },
    { t: "table", head: ["Comparison", "VBT and hybridisation", "MOT"], rows: [
      ["Where the electron is", "In a bond between two specific atoms", "In an orbital that belongs to the whole molecule"],
      ["Explains shape and angle", "Yes, and it is the strongest at that", "Does not explain the shape directly"],
      ["Explains magnetism", "No, and it does not explain the paramagnetism of O2", "Yes, precisely"],
      ["Explains bond order", "Through the number of σ and π bonds", "Through counting the bonding and antibonding electrons"]
    ] },
    { t: "ex", title: "Example: O2⁺ and O2²⁻", lines: [
      "O2 has 16 electrons and a bond order of 2, with two unpaired electrons.",
      "O2⁺ has lost an electron from the antibonding orbital π*2p, so the bond order rises to 2.5 and the number of unpaired electrons falls to one.",
      "O2²⁻ has gained two electrons in π*2p, so the bond order falls to 1.",
      "= the order of bond strength: O2⁺ > O2 > O2²⁻, and the order of length is the reverse."
    ] },
    { t: "ex", title: "Example: C2 and C2⁻", lines: [
      "C2 has 12 electrons and a bond order of 2 and is diamagnetic.",
      "C2⁻ has gained an electron in π*2p, so the bond order is 1.5 and the molecule is paramagnetic."
    ] },
    { t: "ex", title: "A combined question", lines: [
      "Arrange N2, N2⁺ and N2⁻ by bond strength.",
      "= N2 has bond order 3, N2⁺ has lost an electron from a bonding orbital so its bond order is 2.5, and N2⁻ has gained an electron in an antibonding orbital so its bond order is 2.5 as well.",
      "= the strongest is N2, then N2⁺ and N2⁻, both at 2.5, noting that N2⁻ is slightly longer because its electron is in an antibonding orbital."
    ] },
    { t: "note", x: "A general rule: losing an electron from a bonding orbital lowers the stability, and losing an electron from an antibonding orbital raises the bond order and so raises the stability. The opposite happens when an electron is added." },
    { t: "ar", x: [
      "المقارنة بين النظريتين توضح متى نستخدم كل واحدة. VBT والتهجين يضعان الإلكترون في رابطة بين ذرتين محددتين، ويفسران الشكل والزاوية بقوة، لكنهما لا يفسران المغناطيسية ولا بارامغناطيسية O2. وMOT تضع الإلكترون في أوربيتال يخص الجزيء كله، وتفسر المغناطيسية بدقة ورتبة الرابطة بالحساب، لكنها لا تفسر الشكل مباشرة.",
      "وفي التطبيق: O2 به 16 إلكترونًا ورتبة الرابطة 2 وفيه إلكترونان فرديان. وO2⁺ فقد إلكترونًا من أوربيتال مضاد π*2p فزادت رتبة الرابطة إلى 2.5 وقل عدد الإلكترونات الفردية إلى واحد. وO2²⁻ كسب إلكترونين في π*2p فقلت رتبة الرابطة إلى 1. فالترتيب في قوة الرابطة: O2⁺ > O2 > O2²⁻، والطول بالعكس.",
      "وفي N2 وN2⁺ وN2⁻: N2 رتبة 3، وN2⁺ فقد إلكترونًا من أوربيتال رابط فصارت 2.5، وN2⁻ كسب إلكترونًا في أوربيتال مضاد فصارت 2.5 أيضًا، فالأقوى N2 ثم الاثنان الآخران، مع ملاحظة أن N2⁻ أطول قليلًا لأن إلكترونها في أوربيتال مضاد.",
      "والقاعدة العامة: فقد إلكترون من أوربيتال رابط يقلل الاستقرار، وفقد إلكترون من أوربيتال مضاد يزيد رتبة الرابطة فيزيد الاستقرار، والعكس عند إضافة إلكترون."
    ] }
  ]
});
