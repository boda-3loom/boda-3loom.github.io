window.CONTENT.chapters.push({
  id: "ch2",
  num: "Chapter 2",
  title: "Atomic Structure",
  en: "Atomic Structure",
  summary: "The history of the atom from Democritus to Dalton, the laws that built atomic theory, the experiments of Thomson, Millikan, Rutherford and Chadwick, the subatomic particles, atomic number and mass number, then isotopes and the calculation of average atomic weight.",
  blocks: [
    { t: "h", x: "1) Chemistry and Matter (quick review)" },
    {
      t: "p",
      x: "The chapter opens with a quick reminder that chemistry is the study of the properties of matter and the changes it undergoes, and that matter is anything with mass that occupies a portion of space. It then moves straight into the history of the atom, because understanding the structure of the atom is the key to understanding the rest of the course."
    },
    {
      t: "ar",
      x: [
        "الفصل يبدأ بتذكير سريع بتعريف الكيمياء بأنها دراسة خواص المادة والتغيرات التي تحدث بها، وبأن المادة هي كل ما له كتلة ويشغل حيزًا من الفراغ، ثم ينتقل مباشرة إلى تاريخ الذرة.",
        "والسبب في هذا الانتقال أن تركيب الذرة هو المفتاح لفهم باقي المنهج: الرابطة والتفاعل والتكافؤ والقطبية كلها نتائج مباشرة لترتيب الإلكترونات داخل الذرة، فمن فهم الذرة فهم ما بعدها.",
        "احفظ التعريفين معًا: الكيمياء دراسة المادة وتغيراتها، والمادة ما له كتلة ويشغل حيزًا، فهذان التعريفان يتكرران في أسئلة الفصل الأول والثاني."
      ]
    },
    { t: "h", x: "2) History of the Atom: Democritus and Dalton" },
    {
      t: "p",
      x: "The first to propose the idea of the atom was Democritus, and his postulate was that all materials are made of very small particles that cannot be divided, which he called Atomos, meaning indivisible."
    },
    {
      t: "p",
      x: "Then came John Dalton and built a complete theory known as the atomic theory of matter, whose base is that the atom is the basic unit in the structure of matter. Dalton's postulates are four:"
    },
    {
      t: "ol",
      x: [
        "All materials, whether elements, compounds or mixtures, are made of very small particles called atoms.",
        "All the atoms of one element are identical, and the atoms of different elements are different, so all hydrogen atoms are identical, and oxygen atoms are identical, but they differ from hydrogen atoms.",
        "Compounds form when atoms combine with each other, so for example 2 hydrogen atoms + 1 oxygen atom give one molecule of water, H~2O.",
        "In a chemical reaction the atoms of one element do not turn into the atoms of another element, meaning atoms cannot be created or destroyed."
      ]
    },
    {
      t: "note",
      x: "The fourth postulate is the one that explains the law of conservation of mass, because in a reaction the atoms only rearrange themselves and are not destroyed."
    },
    {
      t: "ar",
      x: [
        "أول من قال بفكرة الذرة هو ديموقريطس (Democritus)، وكان افتراضه أن كل المواد تتكون من جسيمات صغيرة جدًا غير قابلة للتجزئة أسماها Atomos أي غير القابل للتجزئة.",
        "ثم جاء جون دالتون (John Dalton) وبنى نظرية متكاملة هي النظرية الذرية للمادة (Atomic theory of matter)، وقاعدتها أن الذرة هي الوحدة الأساسية في بناء المادة. وافتراضاته أربعة: أن كل المواد تتكون من ذرات، وأن ذرات العنصر الواحد متطابقة وذرات العناصر المختلفة مختلفة، وأن المركبات تتكون من اتحاد الذرات بنسب ثابتة، وأن الذرات لا تفنى ولا تُستحدث في التفاعل الكيميائي.",
        "والافتراض الرابع هو الذي يفسر قانون حفظ الكتلة، لأن الذرات في التفاعل تعيد ترتيب نفسها فقط، فتكون الكتلة قبل التفاعل مساوية للكتلة بعده."
      ]
    },
    { t: "h", x: "3) The Laws that Built Atomic Theory" },
    { t: "h4", x: "a) Conservation of Mass" },
    { t: "p", x: "Matter is neither created nor destroyed, meaning the total mass before a reaction equals the total mass after it." },
    {
      t: "ex",
      title: "Example: burning butane",
      lines: [
        "C~4H~10 + O~2 gives H~2O + CO~2",
        "The masses: 58 g of butane + 208 g of oxygen give 176 g of carbon dioxide + 90 g of water.",
        "= 58 + 208 = 266 g before the reaction, and 176 + 90 = 266 g after it, so the mass is conserved."
      ]
    },
    { t: "h4", x: "b) Definite Proportions" },
    {
      t: "p",
      x: "Different samples of the same compound contain the same elements in the same proportions by mass, however much the source or the size of the sample differs."
    },
    {
      t: "ex",
      title: "Worked example: CuCO~3",
      lines: [
        "Atomic masses: Cu = 63, C = 12, O = 16.",
        "Total mass = 63 + 12 + (16 × 3) = 123 g",
        "= %Cu = ({63|123}) × 100 = 51%",
        "= %C = ({12|123}) × 100 = 10%",
        "= %O = ({48|123}) × 100 = 39%"
      ]
    },
    {
      t: "p",
      x: "And if we take a second sample with 126 g of copper, 24 g of carbon and 96 g of oxygen, the total mass is 246 g and the percentages are the same: 51%, 10% and 39%. That is the meaning of definite proportions: the proportion does not change when the mass of the sample changes."
    },
    { t: "h4", x: "c) Multiple Proportions" },
    {
      t: "p",
      x: "If two elements form more than one compound, the masses of one element that combine with a fixed mass of the other are in the ratio of small whole numbers."
    },
    {
      t: "ex",
      title: "Example 1: CO and CO~2",
      lines: [
        "In CO: 12 g of carbon combine with 16 g of oxygen.",
        "In CO~2: 12 g of carbon combine with 32 g of oxygen.",
        "= the ratio of the oxygen mass in CO to that in CO~2 = {16|32} = {1|2}, that is 1 : 2"
      ]
    },
    {
      t: "ex",
      title: "Example 2",
      lines: ["Nitrogen with oxygen forms NO, N~2O and N~2O~5, and the ratios are 1 : 1, 2 : 1 and 2 : 5, all of them ratios of small whole numbers."]
    },
    {
      t: "note",
      x: "Notice the difference: definite proportions are inside one compound, and multiple proportions are between two different compounds of the same two elements."
    },
    {
      t: "ar",
      x: [
        "ثلاثة قوانين بنت النظرية الذرية، وكل قانون يثبت فكرة أن المادة مبنية من ذرات. قانون حفظ الكتلة (Conservation of Mass): المادة لا تفنى ولا تُستحدث، فالكتلة الكلية قبل التفاعل تساوي الكتلة بعده، ومثال المحاضرة احتراق البيوتان 58 g + 208 g ← 176 g + 90 g، والمجموع 266 g في الحالتين.",
        "وقانون النسب الثابتة (Definite Proportions): العينات المختلفة لنفس المركب تحتوي على نفس العناصر وبنفس النسب بالكتلة، مهما اختلف المصدر أو الحجم، كما في CuCO~3 حيث النسب 51% و10% و39% في أي عينة.",
        "وقانون النسب المتضاعفة (Multiple Proportions): إذا كوّن عنصران أكثر من مركب واحد، فكتل أحد العنصرين التي تتحد مع كتلة ثابتة من الآخر تكون في نسبة أعداد صحيحة صغيرة، كما في CO وCO~2 حيث 16 إلى 32 أي 1 : 2.",
        "والفرق بين القانونين سؤال متكرر: النسب الثابتة داخل المركب الواحد، والنسب المتضاعفة بين مركبين مختلفين من نفس العنصرين."
      ]
    },
    { t: "h", x: "4) The Scientists and their Discoveries" },
    {
      t: "table",
      head: ["Scientist", "Discovery", "Experiment"],
      rows: [
        ["J.J. Thomson", "The electron", "Cathode rays"],
        ["Millikan", "The charge of the electron", "Oil drop"],
        ["Rontgen", "Radioactivity", "Photographic plate"],
        ["Marie Curie", "Radioactivity", "Uranium"],
        ["Antoine", "Radioactivity", "A photographic plate exposed to uranium"]
      ]
    },
    {
      t: "table",
      head: ["Scientist", "Discovery", "Experiment or model"],
      rows: [
        ["J.J. Thomson", "The atom as a positive sphere with electrons embedded in it (plum pudding)", "The positive sphere model"],
        ["Rutherford", "The nucleus", "Gold foil: the positive charge and most of the mass are in the nucleus"],
        ["Chadwick", "The neutron", "A thin beryllium plate"]
      ]
    },
    {
      t: "ar",
      x: [
        "جدول العلماء من أهم ما يُحفظ في هذا الفصل، لأن الأسئلة تأتي مباشرة على اسم العالم وما اكتشفه. طومسون (J.J. Thomson) اكتشف الإلكترون بأشعة المهبط (Cathode rays). وميليكان (Millikan) قاس شحنة الإلكترون بتجربة قطرة الزيت (Oil drop). ورونتجن (Rontgen) اكتشف النشاط الإشعاعي بلوح فوتوغرافي، وماري كوري (Marie Curie) درست النشاط الإشعاعي في اليورانيوم.",
        "وفي النماذج: طومسون اقترح نموذج الكرة الموجبة التي تغمس فيها الإلكترونات (Plum pudding). ورذرفورد (Rutherford) أثبت وجود النواة بتجربة رقاقة الذهب. وتشادويك (Chadwick) اكتشف النيوترون بصفيحة رقيقة من البيريليوم.",
        "ولاحظ الفرق بين طومسون وميليكان: طومسون اكتشف الإلكترون وقاس نسبة الشحنة إلى الكتلة، وميليكان قاس شحنة الإلكترون نفسه. وهذا سؤال متكرر بصيغتين."
      ]
    },
    { t: "h", x: "5) Thomson's Cathode Ray Experiment" },
    { t: "p", x: "Cathode rays are produced inside a discharge tube when it is connected to a high voltage, and studying them led Thomson to the following properties:" },
    {
      t: "ul",
      x: [
        "They travel in straight lines.",
        "They are negative in charge.",
        "They are deflected by electric and magnetic fields.",
        "They produce sharp shadows.",
        "They are able to move a small paddle wheel."
      ]
    },
    {
      t: "p",
      x: "The conclusion: cathode rays are made of negatively charged particles, meaning the atom emits electrons, and the electrons are part of the atom. On that basis Thomson proposed the plum pudding model: the atom is a sphere of positive charge with the electrons embedded in it."
    },
    { t: "p", x: "Thomson was also the first to measure the charge to mass ratio of the electron." },
    { t: "note", x: "Cathode rays themselves were discovered before Thomson by Faraday, but Thomson was the first to prove that the atom emits negative particles." },
    {
      t: "ar",
      x: [
        "تجربة أشعة المهبط (Cathode rays) هي التي قادت طومسون إلى اكتشاف الإلكترون. أشعة المهبط تنتج داخل أنبوبة تفريغ عند توصيلها بجهد عالٍ، وخصائصها التي ذكرتها المحاضرة خمس: أنها تنتقل في خطوط مستقيمة، وأنها سالبة الشحنة، وأنها تنحرف بالمجال الكهربائي والمغناطيسي، وأنها تُحدث ظلالًا حادة، وأنها قادرة على تحريك عجلة صغيرة.",
        "والاستنتاج المهم أن هذه الأشعة تتكون من جسيمات سالبة الشحنة، أي أن الذرة تُصدر إلكترونات، والإلكترونات جزء من الذرة. وبناء على ذلك اقترح طومسون نموذج الكرة الموجبة (Plum pudding): الذرة كرة من شحنة موجبة تغمس فيها الإلكترونات.",
        "ولاحظ أن أشعة المهبط اكتُشفت قبل طومسون بواسطة فاراداي، لكن طومسون هو أول من أثبت أن الذرة تُصدر جسيمات سالبة، وهو أيضًا أول من قاس نسبة الشحنة إلى الكتلة للإلكترون."
      ]
    },
    { t: "h", x: "6) The Rutherford Experiment" },
    { t: "p", x: "Rutherford fired alpha particles (which are helium nuclei, ⁴₂He²⁺) at a very thin gold foil and watched what happened to them:" },
    {
      t: "ul",
      x: [
        "Most alpha particles pass through without changing direction, because most of the volume of the atom is empty space.",
        "A few are diverted, because of repulsion by the positive charge in the nucleus.",
        "Very few are reflected back, because of a very close collision with a dense nucleus."
      ]
    },
    {
      t: "p",
      x: "The conclusion: most of the mass of the atom and all of its positive charge are concentrated in a very small region, the nucleus, with a large number of electrons outside the nucleus, and the atom is mostly empty space."
    },
    {
      t: "ex",
      title: "Frequently asked question",
      lines: [
        "Which of the following happens to alpha particles fired at a gold foil?",
        "= Most pass through unchanged, a few are diverted, and very few are reflected. But deflection by attraction to the electrons is wrong, because the mass of an electron is far too small to deflect an alpha particle."
      ]
    },
    {
      t: "ar",
      x: [
        "تجربة رذرفورد (Rutherford) هي التجربة التي أثبتت وجود النواة. قذف رذرفورد جسيمات ألفا، وهي أنوية هيليوم ⁴₂He²⁺، على رقاقة رقيقة جدًا من الذهب، وراقب ثلاث نتائج.",
        "معظم جسيمات ألفا تمر دون تغيير اتجاه، لأن معظم حجم الذرة فراغ. وقليل منها ينحرف (Diverted) بسبب التنافر مع الشحنة الموجبة في النواة. وقليل جدًا يرتد للخلف (Reflected) بسبب تصادم قريب جدًا مع نواة كثيفة.",
        "والخلاصة أن معظم كتلة الذرة وكل شحنتها الموجبة مركزة في حيز صغير جدًا هو النواة، ويوجد عدد كبير من الإلكترونات خارج النواة، والذرة معظمها فراغ. وانتبه إلى الخطأ الشائع: الانحراف بسبب التجاذب مع الإلكترونات غير صحيح، لأن كتلة الإلكترون صغيرة جدًا ولا تكفي لانحراف جسيم ألفا."
      ]
    },
    { t: "h", x: "7) The Subatomic Particles" },
    { t: "p", x: "After the Rutherford model the atom consists of three subatomic particles: protons and neutrons in the nucleus, and electrons in energy levels around it." },
    {
      t: "table",
      head: ["Particle", "Symbol", "Charge", "Mass (g)"],
      rows: [
        ["Proton", "P", "+1", "1.6727 × 10^-24"],
        ["Neutron", "n", "0", "1.6750 × 10^-24"],
        ["Electron", "e", "-1", "9.11 × 10^-28"]
      ]
    },
    { t: "p", x: "The lecture's notes on this table:" },
    {
      t: "ol",
      x: [
        "The atom is electrically neutral because the number of positive protons equals the number of negative electrons.",
        "The mass of the neutron is slightly greater than the mass of the proton, and the mass of the electron is far smaller than both.",
        "So the mass of the atom is concentrated in its nucleus and depends on the protons and neutrons, and the mass of the electrons is neglected."
      ]
    },
    {
      t: "ar",
      x: [
        "بعد نموذج رذرفورد أصبحت الذرة تتكون من ثلاث جسيمات تحت ذرية: البروتونات والنيوترونات في النواة، والإلكترونات في مستويات الطاقة حولها. البروتون شحنته +1 وكتلته 1.6727 × 10^-24 g، والنيوترون شحنته صفر وكتلته 1.6750 × 10^-24 g، والإلكترون شحنته -1 وكتلته 9.11 × 10^-28 g.",
        "وملاحظات المحاضرة على الجدول ثلاث: أن الذرة متعادلة كهربيًا لأن عدد البروتونات الموجبة يساوي عدد الإلكترونات السالبة، وأن كتلة النيوترون أكبر قليلًا من كتلة البروتون وكتلة الإلكترون أصغر بكثير منهما، ولذلك تتركز كتلة الذرة في نواتها وتعتمد على البروتونات والنيوترونات وكتلة الإلكترونات مهملة.",
        "وانتبه إلى المقارنة في الأسئلة: النيوترون هو الأكبر كتلة ثم البروتون ثم الإلكترون، وكتلة الإلكترون أصغر من البروتون بنحو 1836 مرة، ولهذا يُهمل في حساب الكتلة الكلية للذرة."
      ]
    },
    { t: "h", x: "8) Atomic Number and Mass Number" },
    {
      t: "ul",
      x: [
        "Atomic number, Z: the number of protons, which in a neutral atom equals the number of electrons.",
        "Mass number, A: the number of protons + the number of neutrons.",
        "Number of neutrons n = A - Z = A - P."
      ]
    },
    { t: "ex", title: "Example 1: carbon ¹²₆C", lines: ["A = 12 and Z = 6", "= P = 6 and n = 12 - 6 = 6, and the atom is neutral so the electrons are 6"] },
    { t: "ex", title: "Example 2: nitrogen ¹⁴₇N", lines: ["A = 14 and Z = 7", "= P = 7 and n = 14 - 7 = 7 and the electrons are 7"] },
    { t: "ex", title: "Example 3: sodium ²³₁₁Na", lines: ["A = 23 and Z = 11", "= P = 11 and n = 23 - 11 = 12 and the electrons are 11"] },
    {
      t: "ar",
      x: [
        "هذا الجزء هو أكثر جزء يُسأل عنه في الفصل. العدد الذري (Atomic Number, Z) هو عدد البروتونات، وفي الذرة المتعادلة يساوي عدد الإلكترونات. والعدد الكتلي (Mass Number, A) هو عدد البروتونات + عدد النيوترونات. ومنهما نحسب عدد النيوترونات: n = A - Z.",
        "ففي الكربون ¹²₆C يكون Z = 6 وA = 12، إذن البروتونات 6 والنيوترونات 12 - 6 = 6 والإلكترونات 6. وفي النيتروجين ¹⁴₇N البروتونات 7 والنيوترونات 7 والإلكترونات 7. وفي الصوديوم ²³₁₁Na البروتونات 11 والنيوترونات 12 والإلكترونات 11.",
        "والخطأ الشائع أن الطالب يعتبر A هو عدد البروتونات، والصحيح أن A هو مجموع البروتونات والنيوترونات، أما عدد البروتونات فهو Z."
      ]
    },
    { t: "h", x: "9) Ions" },
    { t: "p", x: "A neutral atom has as many protons as electrons. When it loses or gains electrons it becomes an ion:" },
    {
      t: "table",
      head: ["Type", "Relation", "Examples"],
      rows: [
        ["Neutral atom", "P = e", "C, Na, Fe"],
        ["Positive ion, cation", "P > e", "Na⁺, Mg²⁺, Al³⁺"],
        ["Negative ion, anion", "P < e", "F⁻, Cl⁻, O²⁻, S²⁻"]
      ]
    },
    {
      t: "ex",
      title: "The lecture exercises, worked",
      lines: [
        "²⁴₁₂Mg: A = 24 and Z = 12, so P = 12, n = 12 and the electrons are 12 (neutral).",
        "¹⁰⁷₄₇Ag: P = 47, n = 107 - 47 = 60 and the electrons are 47.",
        "⁵⁹₂₇Co: P = 27, n = 59 - 27 = 32 and the electrons are 27.",
        "²³₁₁Na⁺: it lost one electron, so the electrons are 10, the protons 11 and the neutrons 12.",
        "²⁶₁₃Al³⁺: it lost 3 electrons, so the electrons are 10, the protons 13 and the neutrons 13.",
        "¹⁶₈O²⁻: it gained two electrons, so the electrons are 10, the protons 8 and the neutrons 8."
      ]
    },
    { t: "note", x: "An ion forms only by adding or removing electrons, and the protons and neutrons do not change when the ion forms." },
    {
      t: "ar",
      x: [
        "الذرة المتعادلة عدد بروتوناتها يساوي عدد إلكتروناتها. وعندما تفقد إلكترونات تصبح أيونًا موجبًا (Cation) فيكون P > e، وعندما تكسب إلكترونات تصبح أيونًا سالبًا (Anion) فيكون P < e.",
        "وفي الأيون لا تتغير البروتونات ولا النيوترونات، بل تتغير الإلكترونات فقط. فالصوديوم ²³₁₁Na⁺ فقد إلكترونًا واحدًا، فالإلكترونات 10 والبروتونات 11 والنيوترونات 12. والألومنيوم ²⁶₁₃Al³⁺ فقد 3 إلكترونات فالإلكترونات 10 والبروتونات 13 والنيوترونات 13. والأكسجين ¹⁶₈O²⁻ كسب إلكترونين فالإلكترونات 10 والبروتونات 8 والنيوترونات 8.",
        "والقاعدة السريعة: الشحنة الموجبة تُطرح من عدد الإلكترونات، والشحنة السالبة تُضاف إليه، أما Z وA فلا يتغيران."
      ]
    },
    { t: "h", x: "10) Isotopes" },
    { t: "p", x: "Isotopes are atoms of the same element with the same atomic number Z but different mass number A, because the number of neutrons differs." },
    {
      t: "table",
      head: ["Hydrogen isotopes", "Protons", "Neutrons", "Mass number"],
      rows: [
        ["Protium", "1", "0", "1"],
        ["Deuterium", "1", "1", "2"],
        ["Tritium", "1", "2", "3"]
      ]
    },
    {
      t: "table",
      head: ["Carbon isotopes", "Protons", "Neutrons", "Mass number"],
      rows: [
        ["C-12", "6", "6", "12"],
        ["C-13", "6", "7", "13"],
        ["C-14", "6", "8", "14"]
      ]
    },
    {
      t: "p",
      x: "The chemical properties of isotopes are almost identical because they depend on the electrons, while the physical properties may differ slightly because the mass differs."
    },
    {
      t: "note",
      x: "A frequently asked question: the isotope X has atomic number 7 and mass number 15, so it is an isotope of nitrogen with 8 neutrons (both statements are true)."
    },
    {
      t: "ar",
      x: [
        "النظائر (Isotopes) هي ذرات نفس العنصر، لها نفس العدد الذري Z وتختلف في العدد الكتلي A بسبب اختلاف عدد النيوترونات. فنظائر الهيدروجين الثلاثة Protium وDeuterium وTritium كلها بروتون واحد، وتختلف في النيوترونات 0 و1 و2، وفي الكتلة 1 و2 و3. ونظائر الكربون C-12 وC-13 وC-14 كلها 6 بروتونات وتختلف في النيوترونات 6 و7 و8.",
        "والخواص الكيميائية للنظائر متطابقة تقريبًا لأنها تعتمد على الإلكترونات، أما الخواص الفيزيائية فقد تختلف قليلًا بسبب اختلاف الكتلة.",
        "وسؤال متكرر: نظير عدده الذري 7 وعدده الكتلي 15 هو نظير للنيتروجين وفيه 8 نيوترونات، والجملتان صحيحتان معًا، لأن Z يحدد العنصر وA - Z يحدد النيوترونات."
      ]
    },
    { t: "h", x: "11) Relative Atomic Weight" },
    {
      t: "p",
      x: "The mass of a carbon C-12 atom is 12.000 amu, and it is taken as the reference weight against which the masses of all other atoms are measured. The relative atomic weight of any atom is the ratio of its mass to the mass of carbon C-12."
    },
    { t: "f", x: "{atomic mass of O-16|atomic mass of C-12} = 1.3329" },
    {
      t: "ex",
      title: "Example 1: oxygen",
      lines: [
        "The ratio of the atomic weight of O-16 to C-12 equals 1.3329, so what is the mass of an oxygen atom?",
        "= the mass of O-16 = 12.000 × 1.3329 = 15.9948 amu"
      ]
    },
    {
      t: "ex",
      title: "Example 2: nitrogen",
      lines: ["A mass spectrometer showed that the ratio of the atomic weight of N-14 to C-12 equals 1.1675.", "= the mass of N-14 = 12.000 × 1.1675 = 14.01 amu"]
    },
    {
      t: "ex",
      title: "Example 3: sodium",
      lines: ["The ratio of the atomic weight of Na-23 to C-12 equals 1.916.", "= the mass of Na-23 = 12.000 × 1.916 = 22.99 amu, roughly 23"]
    },
    { t: "note", x: "amu is the atomic mass unit, and it equals {1|12} of the mass of a carbon C-12 atom." },
    {
      t: "ar",
      x: [
        "الوزن الذري النسبي (Relative Atomic Weight) يقوم على مرجع واحد: كتلة ذرة الكربون C-12 تساوي 12.000 amu، وتُتخذ مرجعًا تُقاس عليه كتل باقي الذرات. والوزن الذري النسبي لأي ذرة هو نسبة كتلتها إلى كتلة الكربون C-12.",
        "فإذا كانت النسبة لأكسجين O-16 تساوي 1.3329، فكتلة ذرة الأكسجين = 12.000 × 1.3329 = 15.9948 amu. وللنيتروجين النسبة 1.1675 فتكون الكتلة 14.01 amu. وللصوديوم النسبة 1.916 فتكون الكتلة 22.99 amu أي 23 تقريبًا.",
        "ووحدة الكتلة هنا هي amu أي وحدة الكتلة الذرية (Atomic mass unit)، وتساوي {1|12} من كتلة ذرة الكربون C-12، وهذا التعريف هو سبب اختيار الكربون مرجعًا، لأنه النظير الأكثر ثباتًا في القياس."
      ]
    },
    { t: "h", x: "12) Average Atomic Weight" },
    {
      t: "p",
      x: "The real atomic weight of an element in the periodic table is not the mass of one isotope, but the average of the masses of its isotopes weighted by the abundance of each isotope in nature, which is why the atomic weight of carbon is 12.011 and not exactly 12.000."
    },
    { t: "f", x: "Average Atomic Weight\n= Σ (isotope mass × {%abundance|100})" },
    {
      t: "ex",
      title: "Example 1: carbon",
      lines: [
        "98.892% of carbon atoms are C-12 with a mass of 12.000 amu, and 1.108% are C-13 with a mass of 13.00335 amu.",
        "= (12.000 × {98.892|100})\n+ (13.00335 × {1.108|100})",
        "= 11.867 + 0.144 = 12.011 amu"
      ]
    },
    {
      t: "ex",
      title: "Example 2: magnesium",
      lines: [
        "78.70% Mg-24 with a mass of 23.99 amu, 10.15% Mg-25 with a mass of 24.984 amu, and 11.17% Mg-26 with a mass of 25.98 amu.",
        "= (23.99 × {78.70|100}) + (24.984 × {10.15|100})\n+ (25.98 × {11.17|100})",
        "= 18.880 + 2.536 + 2.902 = 24.318 amu"
      ]
    },
    {
      t: "ex",
      title: "Example 3: gallium",
      lines: [
        "Two isotopes with masses of 68.95 amu and 70.95 amu, and their abundances are 60.16% and 39.84%.",
        "= (68.95 × 0.6016) + (70.95 × 0.3984) = 41.48 + 28.27 = 69.75 amu"
      ]
    },
    {
      t: "ex",
      title: "Example 4: copper",
      lines: ["69.2% Cu-63 with a mass of 62.93 amu, and 30.8% Cu-65 with a mass of 64.93 amu.", "= (62.93 × 0.692) + (64.93 × 0.308) = 43.55 + 20.00 = 63.55 amu"]
    },
    {
      t: "note",
      x: "Notice that the average atomic weight always lies between the lightest isotope mass and the heaviest, which is why any choice outside that range can be ruled out in a multiple choice question."
    },
    {
      t: "p",
      x: "One of the numbers worth knowing: uranium U-235 is used in nuclear reactors and atomic bombs, while its isotope U-238 is not, even though it is the more abundant one in nature."
    },
    {
      t: "ar",
      x: [
        "الوزن الذري الحقيقي للعنصر في الجدول الدوري ليس رقم النظير الواحد، بل متوسط أوزان نظائره بالنسبة لوفرة كل نظير في الطبيعة، ولهذا فإن الوزن الذري للكربون 12.011 وليس 12.000 بالضبط.",
        "والصيغة: Average Atomic Weight = Σ (isotope mass × {%abundance|100}). ففي الكربون (12.000 × {98.892|100}) + (13.00335 × {1.108|100}) = 12.011 amu. وفي الماغنسيوم الناتج 24.318 amu، وفي النحاس 63.55 amu.",
        "وقاعدة تختصر الوقت في الاختيار من متعدد: الوزن الذري المتوسط يقع دائمًا بين أقل كتلة نظير وأعلاها، فأي اختيار خارج هذا المدى يُستبعد فورًا دون حساب. ومن الأرقام المهمة أن U-235 يستخدم في المفاعلات والقنابل الذرية، أما U-238 فلا، رغم أنه الأكثر وفرة."
      ]
    },
    { t: "h", x: "13) Past Exam Questions (samples from the lecture)" },
    { t: "p", x: "The last pages of the chapter (18 to 23) are past exam questions, and these are their most important ideas because they repeat:" },
    {
      t: "ul",
      x: [
        "The probability of getting a carbon atom with a mass of exactly 12.011 is zero, because 12.011 is an average and not the mass of any single atom.",
        "The first to prove that the atom emits negative particles was Thomson.",
        "The number of protons, neutrons and electrons in ⁴⁰₂₀Ca²⁺ is 20, 20 and 18.",
        "The species with 12 protons and 10 electrons is Mg²⁺.",
        "The mass percentage of hydrogen in HNO~3 equals 1 out of 63, that is about 1.6%.",
        "The ion ¹⁰⁸₄₇Ag⁺ is the one with 47 protons, 61 neutrons and 46 electrons.",
        "The order of particle masses from the smallest: electron << proton < neutron.",
        "The element with atomic number 19 and mass number 39 has 19 protons and 20 neutrons."
      ]
    },
    { t: "ex", title: "Example: the hydrogen percentage in HNO~3", lines: ["Molar mass = 1 + 14 + (16 × 3) = 63", "= %H = ({1|63}) × 100 = 1.59% ≈ 1.6%"] },
    {
      t: "ar",
      x: [
        "آخر صفحات الفصل أسئلة امتحانات سابقة، وأفكارها تتكرر بنفس الصيغة تقريبًا، ولهذا تُحفظ كقواعد. أهمها: أن احتمال الحصول على ذرة كربون كتلتها 12.011 بالضبط هو صفر، لأن 12.011 متوسط وليس كتلة أي ذرة مفردة.",
        "وأن أول من أثبت أن الذرة تُصدر جسيمات سالبة هو طومسون. وأن ⁴⁰₂₀Ca²⁺ فيه 20 بروتونًا و20 نيوترونًا و18 إلكترونًا. وأن الأنواع التي بها 12 بروتونًا و10 إلكترونات هي Mg²⁺. وأن الأيون ¹⁰⁸₄₇Ag⁺ له 47 بروتونًا و61 نيوترونًا و46 إلكترونًا.",
        "ونسبة كتلة الهيدروجين في HNO~3 تساوي 1 من 63 أي 1.6% تقريبًا، وترتيب كتل الجسيمات من الأصغر: الإلكترون ثم البروتون ثم النيوترون. والعنصر الذي عدده الذري 19 وعدده الكتلي 39 فيه 19 بروتونًا و20 نيوترونًا."
      ]
    }
  ]
});
