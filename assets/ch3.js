window.CONTENT.chapters.push({
  id: "ch3",
  num: "Chapter 3",
  title: "Electronic Structure",
  en: "Electronic Structure",
  summary: "Electromagnetic radiation and the properties of a wave, Planck quantum theory, the dual nature of light and the photoelectric effect, hydrogen spectra and the Rydberg equation, Bohr theory and its defects, then quantum mechanics, quantum numbers, electron configuration and the properties of the periodic table. The longest chapter of the course.",
  blocks: [
    { t: "h", x: "1) What Electronic Structure Is and Why We Study It" },
    {
      t: "p",
      x: "Electronic structure is the way the electrons are arranged inside the atom. Its importance is that it is the means by which we know the chemical properties of any element, since bonding, reactivity, polarity and valence are all direct results of how the electrons are arranged."
    },
    {
      t: "p",
      x: "The theory of electronic structure did not come from chemistry alone, but was drawn from experiments on electromagnetic radiation (EMR), because studying light and its energy is what revealed that the energy of an electron inside the atom is quantised, meaning it takes definite values and not just any value."
    },
    {
      t: "note",
      x: "The order of the chapter is logical: we understand light first, then use it to understand the electron, then build the electron configuration, then extract the properties of the elements from it."
    },
    {
      t: "ar",
      x: [
        "التركيب الإلكتروني (Electronic Structure) هو الطريقة التي تترتب بها الإلكترونات داخل الذرة، وأهميته أنه الوسيلة التي نعرف بها الخواص الكيميائية لأي عنصر، فالرابطة والتفاعل والقطبية والتكافؤ كلها نتائج مباشرة لترتيب الإلكترونات.",
        "ونظرية التركيب الإلكتروني لم تأتِ من الكيمياء وحدها، بل استُمدت من تجارب الإشعاع الكهرومغناطيسي (EMR)، لأن دراسة الضوء وطاقته هي التي كشفت أن طاقة الإلكترون داخل الذرة مُكمَّمة، أي تأخذ قيمًا محددة وليست أي قيمة.",
        "وترتيب الفصل منطقي ويستحق أن يُحفظ: نفهم الضوء أولًا، ثم نستخدمه لفهم الإلكترون، ثم نبني التوزيع الإلكتروني، ثم نستخرج منه خواص العناصر. ولذلك كل سؤال عن الجدول الدوري في آخر الفصل يرجع إلى التوزيع الإلكتروني."
      ]
    },
    { t: "h", x: "2) Electromagnetic Radiation: the Wave Nature" },
    {
      t: "p",
      x: "Light travels in a vacuum as a wave motion, and the speed of light in a vacuum is 2.997 × 10^8 {m|s}, which is roughly 3 × 10^8 {m|s}, and equals 3 × 10^10 {cm|s}."
    },
    { t: "p", x: "A wave has four main properties, and each has a unit and a symbol that must be memorised:" },
    { t: "h4", x: "a) Amplitude, A" },
    {
      t: "p",
      x: "It is the height of the crest or the depth of the trough, or the distance between the highest point of the wave and the midline. The amplitude depends on the intensity of the wave, so the greater the intensity of the light the greater the amplitude."
    },
    { t: "h4", x: "b) Wavelength, λ" },
    {
      t: "p",
      x: "It is the distance between two consecutive identical points, that is between two consecutive crests or two consecutive troughs. Its units are m, cm, nm or Å, and the conversions between them are essential in the problems:"
    },
    {
      t: "table",
      head: ["Unit", "In centimetres", "In metres"],
      rows: [
        ["cm", "1", "10^-2 m"],
        ["mm", "10^-1", "10^-3 m"],
        ["μm (micrometre)", "10^-4", "10^-6 m"],
        ["nm (nanometre)", "10^-7", "10^-9 m"],
        ["Å (angstrom)", "10^-8", "10^-10 m"]
      ]
    },
    { t: "h4", x: "c) Frequency, υ" },
    { t: "p", x: "It is the number of waves or cycles that pass a given point in one second. Its unit is s^-1, which is called the hertz (Hz)." },
    { t: "h4", x: "d) Wavenumber, ῡ" },
    { t: "p", x: "It is the number of waves in a unit of distance, and equals the reciprocal of the wavelength. Its units are m^-1, cm^-1 or nm^-1." },
    { t: "f", x: "ῡ = {1|λ}" },
    {
      t: "ex",
      title: "Example: converting between units",
      lines: [
        "A wavelength of 589 nm, how much is that in metres?",
        "= 589 × 10^-9 m = 5.89 × 10^-7 m",
        "And the number of waves in one metre = {1|λ} = 1.70 × 10^6 m^-1"
      ]
    },
    {
      t: "ar",
      x: [
        "الموجة الكهرومغناطيسية لها أربع خصائص رئيسية يجب حفظ رمز كل واحدة ووحدتها. السعة (Amplitude, A) هي ارتفاع القمة أو انخفاض القاع، وتعتمد على شدة الموجة (Intensity)، فكلما زادت شدة الضوء زادت السعة.",
        "والطول الموجي (Wavelength, λ) هو المسافة بين نقطتين متشابهتين متتاليتين، أي بين قمتين أو قاعين، ووحداته m وcm وnm وÅ. والتحويلات بينها أساسية: 1 cm = 10^-2 m، و1 nm = 10^-9 m، و1 Å = 10^-10 m.",
        "والتردد (Frequency, υ) هو عدد الموجات التي تمر بنقطة في الثانية، ووحدته s^-1 وتُسمى هرتز (Hz). والعدد الموجي (Wavenumber, ῡ) هو عدد الموجات في وحدة المسافة ويساوي مقلوب الطول الموجي، ووحداته m^-1 أو cm^-1.",
        "فطول موجي 589 nm يساوي 589 × 10^-9 m، وعدد الموجات في المتر الواحد = {1|λ} = 1.70 × 10^6 m^-1. وانتبه إلى أن التحويل إلى المتر قبل أي حساب هو أكثر نقطة يُخطئ فيها الطلبة."
      ]
    },
    { t: "h", x: "3) The Relation between Frequency, Wavelength and Energy" },
    { t: "p", x: "Frequency is inversely proportional to wavelength, and this relation is the origin of most of the chapter's problems:" },
    { t: "f", x: "υ = {C|λ}   ,   C = υ × λ" },
    {
      t: "p",
      x: "where C is the speed of light. So if the wavelength is long the frequency is low, and if it is short the frequency is high. Energy is directly proportional to frequency and to wavenumber, and inversely proportional to wavelength:"
    },
    { t: "f", x: "E ∝ υ ∝ ῡ ∝ {1|λ}" },
    {
      t: "table",
      head: ["If the wavelength λ increases", "The result"],
      rows: [
        ["The frequency υ", "Decreases"],
        ["The wavenumber ῡ", "Decreases"],
        ["The energy E", "Decreases"]
      ]
    },
    {
      t: "ex",
      title: "Example 1",
      lines: ["Yellow light from a sodium lamp has a wavelength of 589 nm, find the frequency.", "= υ = {3 × 10^8|589 × 10^-9} = 5.09 × 10^14 Hz"]
    },
    {
      t: "ex",
      title: "Example 2",
      lines: ["Light from a xenon lamp has a wavenumber of 4.115 × 10^6 m^-1, find the frequency.", "= υ = C × ῡ = 3 × 10^8 × 4.115 × 10^6 = 1.23 × 10^15 Hz"]
    },
    {
      t: "ex",
      title: "Example 3",
      lines: [
        "Two lamps: the first has a wavelength of 400 nm and the second 700 nm, which has the higher energy?",
        "= The first, because the shorter wavelength means a higher frequency and a higher energy."
      ]
    },
    {
      t: "ar",
      x: [
        "العلاقة بين التردد والطول الموجي عكسية، والصيغة هي υ = {C|λ} أي أن C = υ × λ، حيث C سرعة الضوء. فلو كان الطول الموجي طويلًا كان التردد منخفضًا، ولو كان قصيرًا كان التردد عاليًا.",
        "والطاقة تتناسب طرديًا مع التردد والعدد الموجي، وعكسيًا مع الطول الموجي، أي E ∝ υ ∝ ῡ ∝ {1|λ}. فإذا زاد الطول الموجي قلّ التردد وقلّ العدد الموجي وقلّت الطاقة، وهذه هي الإجابة النموذجية لسؤال: ماذا يحدث للطاقة عند زيادة الطول الموجي؟",
        "وفي التطبيق: ضوء الصوديوم طوله الموجي 589 nm فتردده {3 × 10^8|589 × 10^-9} = 5.09 × 10^14 Hz. ولمصباح زينون عدده الموجي 4.115 × 10^6 m^-1 فتردده 1.23 × 10^15 Hz. وبين مصباحين 400 nm و700 nm يكون الأول أعلى طاقة لأن طوله الموجي أقصر."
      ]
    },
    { t: "h", x: "4) Types of Electromagnetic Radiation" },
    {
      t: "p",
      x: "The electromagnetic spectrum is ordered from the shortest wavelength and highest energy to the longest and lowest: gamma rays (γ-ray), x-rays, ultraviolet (UV), visible light, infrared (IR), microwaves, and radio and television waves."
    },
    {
      t: "table",
      head: ["Type", "Wavelength", "Energy", "Note"],
      rows: [
        ["γ-ray", "Shortest", "Highest", "Nuclear radiation"],
        ["x-ray", "Very short", "High", "Medical imaging"],
        ["UV", "Short", "High", "Ultraviolet"],
        ["Visible", "400 - 700 nm", "Medium", "The light we see"],
        ["IR", "Long", "Low", "Infrared, heat"],
        ["Microwave", "Longer", "Lower", "Microwave ovens"],
        ["Radio and TV", "Longest", "Lowest", "Communications"]
      ]
    },
    { t: "p", x: "The colours of visible light from the shortest to the longest: violet, blue, cyan, green, yellow, orange, red." },
    {
      t: "note",
      x: "The lecture also writes the order on a wavelength scale: 10^-12, then 10^-10, then 10^-8, then 10^-6, then 10^-4, then 10^-2, then 10^-1, then 1 metre, and the further right we move the lower the energy."
    },
    {
      t: "ar",
      x: [
        "الطيف الكهرومغناطيسي مرتب من الأقصر طولًا موجيًا والأعلى طاقة إلى الأطول والأقل طاقة: أشعة جاما (γ-ray)، ثم أشعة إكس (x-ray)، ثم فوق البنفسجي (UV)، ثم الضوء المرئي (Visible)، ثم تحت الأحمر (IR)، ثم الميكروويف (microwave)، ثم موجات الراديو والتليفزيون.",
        "وألوان الضوء المرئي من الأقصر إلى الأطول: بنفسجي ثم أزرق ثم سماوي ثم أخضر ثم أصفر ثم برتقالي ثم أحمر. والضوء المرئي يقع بين 400 nm و700 nm تقريبًا.",
        "والقاعدة التي تحل أسئلة الترتيب كلها: كلما تحركنا في الطيف ناحية جاما زادت الطاقة وقصر الطول الموجي، وكلما تحركنا ناحية الراديو قلّت الطاقة وطال الطول الموجي. فالأشعة فوق البنفسجية أعلى طاقة من الأحمر، وجاما أعلى طاقة من إكس."
      ]
    },
    { t: "h", x: "5) Planck Quantum Theory" },
    { t: "p", x: "Planck's theory rests on three points:" },
    {
      t: "ol",
      x: [
        "Atoms and molecules can absorb or emit energy.",
        "The amount of energy absorbed or emitted is quantised, meaning it takes definite values and is not continuous.",
        "The quantum is the smallest amount of energy that a body can absorb or emit."
      ]
    },
    {
      t: "p",
      x: "In absorption the energy goes from a lower level to a higher one and E is positive, and in emission it goes from a higher level to a lower one and E is negative."
    },
    { t: "f", x: "E = h υ = {h C|λ} = h C ῡ" },
    { t: "p", x: "where h is Planck's constant = 6.63 × 10^-34 J.s, and equals 6.63 × 10^-27 erg.s because 1 joule = 10^7 erg." },
    {
      t: "ex",
      title: "Example",
      lines: [
        "The smallest amount of energy a body can absorb from yellow light with a wavelength of 589 nm.",
        "= E = hυ = {h C|λ}\n= {6.63 × 10^-34 × 3 × 10^8|589 × 10^-9}",
        "= 3.37 × 10^-19 J"
      ]
    },
    { t: "note", x: "According to Planck, energy is emitted or absorbed in whole multiples of the quantum: hυ or 2hυ or 3hυ, and it cannot be 1.67hυ or 3.98hυ." },
    {
      t: "ar",
      x: [
        "نظرية الكم لبلانك (Planck Quantum Theory) تقوم على ثلاث نقاط: أن الذرات والجزيئات يمكنها امتصاص (Absorption) أو إشعاع (Emission) الطاقة، وأن كمية الطاقة الممتصة أو المنبعثة مُكمَّمة (Quantized) أي تأخذ قيمًا محددة وليست متصلة، وأن الكم (Quantum) هو أصغر كمية طاقة يمكن أن يُمتصها أو يُشعها الجسم.",
        "ومعنى التكميم أن الطاقة تأتي في مضاعفات صحيحة للكم: hυ أو 2hυ أو 3hυ، ولا يمكن أن تكون 1.67hυ أو 3.98hυ. وهذا هو الفرق الأساسي بين الفيزياء الكلاسيكية ونظرية الكم.",
        "وفي الامتصاص تنتقل الطاقة من مستوى أقل إلى أعلى وتكون E موجبة، وفي الانبعاث تنتقل من أعلى إلى أقل وتكون E سالبة. وصيغة الكم E = hυ = {h C|λ} = h C ῡ، وثابت بلانك h = 6.63 × 10^-34 J.s = 6.63 × 10^-27 erg.s، لأن 1 J = 10^7 erg."
      ]
    },
    { t: "h", x: "6) The Dual Nature of Light and the Photoelectric Effect" },
    {
      t: "p",
      x: "Einstein said that light, besides its wave nature, also has a particle nature, meaning it consists of photons. From Einstein's relation E = mC² we conclude that a photon has mass, so light has a dual nature: wave and particle."
    },
    { t: "p", x: "The photoelectric effect is the emission of electrons from the surface of a metal when it is exposed to light, and it is used in photocells." },
    { t: "p", x: "Its three properties from the lecture:" },
    {
      t: "ul",
      x: [
        "When a photon strikes the metal surface its energy is transferred completely to the electron.",
        "The number of emitted electrons is directly proportional to the intensity of the light.",
        "The energy of the photons, and of the emitted electrons, is directly proportional to the frequency of the light, not to its intensity."
      ]
    },
    {
      t: "p",
      x: "The threshold frequency, υo, is the lowest frequency needed for electrons to be emitted from the metal, or the frequency above which the electrons start to be emitted. So if the frequency of the light is below υo no electrons are emitted however great the intensity."
    },
    { t: "f", x: "E = h υo + ½ m V^2" },
    {
      t: "p",
      x: "meaning the energy of the incoming photon = the ionisation energy, tied to the threshold frequency, + the kinetic energy of the emitted electron. The graph of E against υ is a straight line that cuts the frequency axis at υo."
    },
    {
      t: "ex",
      title: "Example",
      lines: [
        "If the intensity of the light falling on a metal is doubled while its frequency stays the same, what happens?",
        "= The number of emitted electrons doubles, but the energy of each electron stays the same, because the energy depends on the frequency and not on the intensity."
      ]
    },
    {
      t: "ar",
      x: [
        "أينشتاين قال إن الضوء، بجانب طبيعته الموجية، له طبيعة جسيمية أيضًا، أي أنه يتكون من فوتونات (Photons). ومن علاقة أينشتاين E = mC² نستنتج أن للفوتون كتلة، فالضوء له طبيعة مزدوجة: موجية وجسيمية.",
        "والتأثير الكهروضوئي (Photoelectric Effect) هو انبعاث الإلكترونات من سطح فلز عند تعرضه للضوء، ويُستخدم في الخلايا الكهروضوئية (Photocells). وخصائصه ثلاث: أن طاقة الفوتون تنتقل بالكامل إلى الإلكترون عند الاصطدام، وأن عدد الإلكترونات المنبعثة يتناسب طرديًا مع شدة الضوء، وأن طاقة الفوتونات والإلكترونات تتناسب طرديًا مع التردد لا مع الشدة.",
        "والتردد الحرج (Threshold frequency, υo) هو أقل تردد لازم لانبعاث الإلكترونات، فلو كان تردد الضوء أقل منه لا تنبعث إلكترونات مهما زادت الشدة. وصيغة التأثير: E = h υo + ½ m V^2، أي أن طاقة الفوتون الساقط = طاقة التأين + الطاقة الحركية للإلكترون المنبعث.",
        "وسؤال متكرر: لو تضاعفت شدة الضوء مع ثبات التردد، يتضاعف عدد الإلكترونات المنبعثة لكن طاقة كل إلكترون تبقى كما هي، لأن الطاقة تعتمد على التردد."
      ]
    },
    { t: "h", x: "7) Light and Spectra" },
    { t: "ul", x: ["Polychromatic light: it contains different wavelengths, such as white sunlight.", "Monochromatic light: a single wavelength, such as a laser."] },
    {
      t: "p",
      x: "A continuous spectrum is produced when white sunlight passes through a prism, so it breaks down into all the wavelengths and appears as a continuous rainbow with no gaps."
    },
    {
      t: "p",
      x: "A line spectrum is produced by a hydrogen lamp because of the emission of excited hydrogen atoms, and it shows only certain colours at definite wavelengths, such as red 656 nm, blue 434 nm and violet 410 nm, with black gaps between them."
    },
    {
      t: "note",
      x: "The existence of definite lines rather than a continuous spectrum is the experimental proof that the energy of the electron in the atom is quantised, and this is what Bohr built his theory on."
    },
    {
      t: "ar",
      x: [
        "الضوء نوعان: متعدد الأطوال الموجية (Polychromatic) مثل ضوء الشمس الأبيض، وأحادي الطول الموجي (Monochromatic) مثل الليزر. والطيف نوعان أيضًا.",
        "الطيف المتصل (Continuous Spectra) ينتج عندما يمر ضوء الشمس الأبيض خلال منشور، فيتحلل إلى كل الأطوال الموجية ويظهر كقوس قزح متصل بلا فواصل. والطيف الخطي (Line Spectra) ينتج من مصباح هيدروجين بسبب انبعاث ذرات هيدروجين مثارة، ولا يظهر إلا ألوانًا معينة بأطوال موجية محددة، مثل الأحمر 656 nm والأزرق 434 nm والبنفسجي 410 nm، وبينها فراغات سوداء.",
        "ووجود خطوط محددة وليس طيفًا متصلًا هو الدليل التجريبي على أن طاقة الإلكترون في الذرة مُكمَّمة، وهذا ما بنى عليه بور نظريته، وهو سبب اعتبار الطيف الخطي أهم دليل على التكميم."
      ]
    },
    { t: "h", x: "8) The Rydberg Equation and the Hydrogen Series" },
    { t: "p", x: "The line spectrum of the hydrogen atom can be calculated with the Rydberg equation:" },
    { t: "f", x: "ῡ = {1|λ} = R ( {1|n~1^2} - {1|n~2^2} )\n(n~2 > n~1)" },
    {
      t: "p",
      x: "where R is the Rydberg constant = 1.097 × 10^7 m^-1 = 1.097 × 10^5 cm^-1, and n~1 and n~2 are whole numbers representing the energy level numbers, and n~2 must be greater than n~1 for the value to be positive, because ῡ and λ are always positive."
    },
    {
      t: "table",
      head: ["Series", "n~1", "Lines (n~2)", "Region"],
      rows: [
        ["Lyman", "1", "2, 3, 4, ...", "Ultraviolet UV"],
        ["Balmer", "2", "3, 4, 5, ...", "Visible"],
        ["Paschen", "3", "4, 5, 6, ...", "Infrared IR"],
        ["Brackett", "4", "5, 6, 7, ...", "Infrared IR"],
        ["Pfund", "5", "6, 7, 8, ...", "Infrared IR"]
      ]
    },
    {
      t: "p",
      x: "The rule of energy and wavelength between the series: the energy order is Lyman > Balmer > Paschen > Brackett > Pfund, and the wavelength order is exactly the reverse: Lyman < Balmer < Paschen < Brackett < Pfund. That is, Lyman has the highest energy and the shortest wavelength because it ends at n~1 = 1."
    },
    {
      t: "ex",
      title: "Example 1: the 4 to 2 transition",
      lines: [
        "Find the wavelength of the transition of the electron in hydrogen from n = 4 to n = 2 (RH = 1.097 × 10^7 m^-1).",
        "= {1|λ} = 1.097 × 10^7 × ( {1|2²} - {1|4²} )\n= 1.097 × 10^7 × ( {1|4} - {1|16} )",
        "= 1.097 × 10^7 × 0.1875\n= 20.57 × 10^5 m^-1",
        "= λ = 4.86 × 10^-7 m = 486 nm, the blue line of the Balmer series"
      ]
    },
    {
      t: "ex",
      title: "Example 2: the third line of Paschen",
      lines: [
        "Paschen means n~1 = 3, and the third line means n~2 = 6.",
        "= {1|λ} = 1.097 × 10^7 × ( {1|3²} - {1|6²} )\n= 1.097 × 10^7 × ( {1|9} - {1|36} ) = 9.14 × 10^5 m^-1",
        "= λ = 1.09 × 10^-6 m ≈ 1090 nm"
      ]
    },
    {
      t: "ex",
      title: "Example 3: the 6 to 1 transition",
      lines: [
        "Find ῡ, λ and υ for the transition from n = 6 to n = 1.",
        "= ῡ = 1.097 × 10^7 × ( {1|1} - {1|36} )\n= 1.07 × 10^7 m^-1",
        "= λ = {1|ῡ} = 9.34 × 10^-8 m ≈ 94 nm",
        "= υ = {C|λ} = {3 × 10^8|94 × 10^-9}\n= 3.20 × 10^15 Hz"
      ]
    },
    {
      t: "ex",
      title: "Example 4: comparing the energy of two photons",
      lines: [
        "Ultraviolet light has a frequency of 2.73 × 10^16 s^-1, and yellow light 5.26 × 10^14 s^-1. Calculate the energy of a photon of each and the ratio between them.",
        "= E(UV) = 6.63 × 10^-34 × 2.73 × 10^16 = 1.81 × 10^-17 J",
        "= E(Y) = 6.63 × 10^-34 × 5.26 × 10^14 = 3.49 × 10^-19 J",
        "= the ratio = {1.81 × 10^-17|3.49 × 10^-19} = 51.9,\nso an ultraviolet photon has about 52 times the energy"
      ]
    },
    {
      t: "ar",
      x: [
        "الطيف الخطي لذرة الهيدروجين يُحسب بمعادلة ريدبرج: ῡ = {1|λ} = R ( {1|n~1^2} - {1|n~2^2} ) بشرط n~2 > n~1، حيث R = 1.097 × 10^7 m^-1 = 1.097 × 10^5 cm^-1. وشرط n~2 > n~1 ضروري لأن ῡ وλ موجبتان دائمًا.",
        "والمتسلسلات خمس: لايمان (Lyman) تنتهي عند n~1 = 1 وتقع في فوق البنفسجي، وبالمر (Balmer) عند n~1 = 2 وتقع في المرئي، وباشن (Paschen) عند n~1 = 3، وبراكيت (Brackett) عند n~1 = 4، وبفند (Pfund) عند n~1 = 5، والثلاث الأخيرة في تحت الأحمر.",
        "وقاعدة الترتيب: الطاقة Lyman > Balmer > Paschen > Brackett > Pfund، والطول الموجي بالعكس تمامًا، لأن لايمان أعلى طاقة وأقصر طول موجي. وهذا سؤال متكرر بصيغة: أي متسلسلة لها أكبر طول موجي؟ والإجابة Pfund.",
        "وفي التطبيق: الانتقال من n = 4 إلى n = 2 يعطي {1|λ} = 1.097 × 10^7 × ( {1|4} - {1|16} ) = 20.57 × 10^5 m^-1، إذن λ = 486 nm وهو الخط الأزرق في بالمر. والانتقال من 6 إلى 1 يعطي 94 nm."
      ]
    },
    { t: "h", x: "9) Bohr Theory" },
    {
      t: "p",
      x: "Bohr explained the spectrum of hydrogen by assuming that the electron moves in definite circular orbits, and his theory applies to the hydrogen atom and to hydrogen-like atoms that have only one electron, such as He⁺, Li²⁺ and Be³⁺."
    },
    { t: "h4", x: "Bohr's postulates" },
    {
      t: "ol",
      x: [
        "The electron moves around the nucleus in a circular orbit of fixed radius r.",
        "Electrons in the same orbit have the same energy, meaning the energy is quantised, definite and not just any value.",
        "The electron moves from a lower energy level (ground state) to a higher one (excited state) when it absorbs energy, and returns to the lower one by emitting energy."
      ]
    },
    { t: "p", x: "The amount of energy absorbed or emitted equals the difference in energy between the two levels:" },
    { t: "f", x: "ΔE = h υ = E~2 - E~1" },
    { t: "h4", x: "What can be calculated from Bohr theory" },
    { t: "p", x: "a) The radius of the orbit, r:" },
    { t: "f", x: "r = a~0 n^2   (H-atom)\nr = {a~0 n^2|Z}   (H-like)" },
    {
      t: "p",
      x: "where a~0 is the radius constant = 0.529 Å = 52.9 pm, and pm = 10^-12 m. The higher the level number n the larger the radius, so the further orbits are bigger."
    },
    { t: "p", x: "b) The energy of the orbit, E:" },
    { t: "f", x: "E = -{K|n^2}   (H-atom)\nE = -{K Z^2|n^2}   (H-like)" },
    {
      t: "p",
      x: "where K is the Bohr constant = 2.18 × 10^-18 J. The sign is negative because the electron is bound to the nucleus, and its energy increases, meaning it becomes less negative, the further it is from the nucleus."
    },
    { t: "p", x: "c) The energy difference between two levels:" },
    { t: "f", x: "ΔE = K Z^2 ( {1|n~i^2} - {1|n~f^2} )" },
    {
      t: "p",
      x: "So if the final level n~f is higher than the initial n~i the transition is absorption and ΔE is positive, and if n~f is lower the transition is emission and ΔE is negative."
    },
    { t: "ex", title: "Example 1: the radius of the first orbit", lines: ["= r = a~0 n² = 52.9 × 1² = 52.9 pm = 0.529 Å"] },
    {
      t: "ex",
      title: "Example 2: the 4 to 2 transition",
      lines: [
        "Calculate the energy, frequency and wavelength of the transition from n = 4 to n = 2 (K = 2.18 × 10^-18 J, h = 6.63 × 10^-34 J.s).",
        "= ΔE = 2.18 × 10^-18 × ( {1|4²} - {1|2²} )\n= 2.18 × 10^-18 × ( {1|16} - {1|4} )\n= -4.0875 × 10^-19 J (emission)",
        "= υ = {ΔE|h} = {4.0875 × 10^-19|6.63 × 10^-34}\n= 6.17 × 10^14 Hz",
        "= λ = {C|υ} = {3 × 10^8|6.17 × 10^14} = 486 nm"
      ]
    },
    {
      t: "ex",
      title: "Example 3: ionisation energy",
      lines: [
        "Ionisation energy is the energy needed for the electron to leave the atom completely, that is n~i = 1 and n~f = ∞.",
        "= ΔE = K × ( {1|1²} - {1|∞²} ) = 2.18 × 10^-18 × ( 1 - 0 )\n= 2.18 × 10^-18 J"
      ]
    },
    {
      t: "ex",
      title: "Example 4: the third ionisation energy of lithium",
      lines: ["Z = 3, n~i = 1, n~f = ∞.", "= ΔE = Z² K ( {1|1²} - {1|∞²} )\n= 9 × 2.18 × 10^-18 = 1.96 × 10^-17 J"]
    },
    { t: "h4", x: "From Bohr to the Rydberg equation" },
    {
      t: "p",
      x: "Setting ΔE = hCῡ equal to the Bohr expression gives the Rydberg equation itself, which proves that the Rydberg constant is not only an experimental number but equals K divided by hC:"
    },
    { t: "f", x: "RH = {K|h C}" },
    { t: "h4", x: "Defects of Bohr theory" },
    {
      t: "ul",
      x: [
        "It could not explain the spectra of atoms with more than one electron, so it applies only to one-electron systems.",
        "It assumed the electron is a particle with a fixed distance from the nucleus, meaning its position can be determined, and that is not correct in reality, which the uncertainty principle later dealt with."
      ]
    },
    {
      t: "note",
      x: "A note for the problems: ΔE from Bohr theory may be positive or negative depending on absorption or emission, but ῡ from the Rydberg equation is always positive. And for ionisation we always set n~f = ∞ and n~i = 1."
    },
    {
      t: "ar",
      x: [
        "فسّر بور طيف الهيدروجين بافتراض أن الإلكترون يدور في مدارات دائرية محددة، ونظريته تنطبق على ذرة الهيدروجين وعلى الذرات الشبيهة بها التي بها إلكترون واحد فقط مثل He⁺ وLi²⁺ وBe³⁺. وافتراضاته ثلاثة: أن الإلكترون يدور في مدار نصف قطره ثابت، وأن إلكترونات نفس المدار لها نفس الطاقة أي أن الطاقة مُكمَّمة، وأن الإلكترون ينتقل بين المستويات بالامتصاص والانبعاث.",
        "وما يُحسب من النظرية ثلاثة أشياء: نصف قطر المدار r = a~0 n^2 للهيدروجين وr = {a~0 n^2|Z} للذرات الشبيهة به، وطاقة المدار E = -{K|n^2} وE = -{K Z^2|n^2}، وفرق الطاقة ΔE = K Z^2 ( {1|n~i^2} - {1|n~f^2} ). وثابت بور K = 2.18 × 10^-18 J، وثابت نصف القطر a~0 = 0.529 Å = 52.9 pm.",
        "والإشارة في طاقة المدار سالبة لأن الإلكترون مرتبط بالنواة، وطاقته تزيد أي تصبح أقل سالبية كلما ابتعد عن النواة. فلو كان المستوى النهائي أعلى من الابتدائي كان الانتقال امتصاصًا وΔE موجبة، ولو كان أقل كان انبعاثًا وΔE سالبة.",
        "ومساوئ النظرية اثنتان: أنها لم تستطع تفسير أطياف الذرات التي بها أكثر من إلكترون واحد، وأنها افترضت أن الإلكترون جسيم له مسافة ثابتة من النواة أي يمكن تحديد موقعه، وهذا غير صحيح، وهو ما عالجه مبدأ عدم التأكد لاحقًا."
      ]
    },
    { t: "h", x: "10) Sommerfeld, de Broglie and the Uncertainty Principle" },
    { t: "p", x: "After Bohr came deeper models:" },
    {
      t: "ul",
      x: [
        "The Sommerfeld model: the electron moves in an elliptical orbit with a variable radius, not only a circular one.",
        "De Broglie: the electron has a dual nature, wave and particle, and the wavelength associated with any particle is λ = {h|m V}.",
        "The Heisenberg uncertainty principle: it is impossible to determine the position of the electron and its momentum, that is its velocity, at the same time precisely, and ΔX × m × ΔV ≥ {h|4π}.",
        "The Schrödinger equation: it describes the wave and particle nature of the electron, its behaviour and its energy, and its solution gives three quantum numbers only."
      ]
    },
    { t: "f", x: "λ = {h|m V}      (de Broglie, for any particle)" },
    {
      t: "ex",
      title: "Example 1: de Broglie for a baseball",
      lines: [
        "A ball with a mass of 146 g and a speed of 44.1 {m|s}.",
        "= λ = {6.63 × 10^-34|0.146 × 44.1}\n= 1.03 × 10^-34 m",
        "The wavelength is far too small to measure, which is why we do not notice the wave nature of large bodies."
      ]
    },
    {
      t: "ex",
      title: "Example 2: de Broglie for an electron",
      lines: [
        "An electron with a speed of 2.19 × 10^6 {m|s} and a mass of 9.11 × 10^-31 kg.",
        "= λ = {6.63 × 10^-34|2.19 × 10^6 × 9.11 × 10^-31}\n= 3.32 × 10^-10 m = 0.332 nm",
        "And this wavelength is on the scale of atomic dimensions, which is why the wave nature of the electron shows up clearly."
      ]
    },
    {
      t: "note",
      x: "In the de Broglie equation the mass must be in kilograms, because the joule = kg m^2 s^-2. And the speed is inversely proportional to the mass, so the order of speed is: ball < neutron < proton < electron."
    },
    {
      t: "ex",
      title: "Example 3: the uncertainty principle",
      lines: [
        "If the position of a body is fixed to within 1 × 10^-11 m, what is the uncertainty in its speed?",
        "For a ball of mass 0.416 kg: ΔV ≥ {6.63 × 10^-34|4 × ({22|7}) × 1 × 10^-11 × 0.416} ≈ 1.27 × 10^-23 {m|s}, an uncertainty that is negligible in practice.",
        "And for an electron of mass 9.11 × 10^-31 kg: ΔV ≥ {6.63 × 10^-34|4 × ({22|7}) × 1 × 10^-11 × 9.11 × 10^-31} = 5.8 × 10^6 {m|s}, an enormous uncertainty."
      ]
    },
    {
      t: "ar",
      x: [
        "بعد بور جاءت نماذج أعمق. نموذج سومرفيلد (Sommerfield) جعل الإلكترون يتحرك في مدار بيضاوي نصف قطره متغير وليس دائريًا فقط. ودي برولي (De-Broglie) قال إن الإلكترون له طبيعة مزدوجة موجية وجسيمية، وطول الموجة المرتبط بأي جسيم λ = {h|m V}.",
        "ومبدأ عدم التأكد لهيزنبرج (Heisenberg) يقول إنه يستحيل تحديد موضع الإلكترون وكمية حركته أي سرعته في نفس الوقت بدقة، وΔX × m × ΔV ≥ {h|4π}. ومعادلة شرودنجر (Schrödinger) تصف طبيعة الإلكترون الموجية والجسيمية وسلوكه وطاقته، وحلها يعطي ثلاثة أعداد كم فقط.",
        "وفي تطبيق دي برولي يجب أن تكون الكتلة بالكيلوجرام لأن الجول = kg m^2 s^-2. فكرة كتلتها 146 g وسرعتها 44.1 {m|s} طولها الموجي 1.03 × 10^-34 m أي صغير جدًا لا يُقاس، ولهذا لا نلاحظ الطبيعة الموجية للأجسام الكبيرة. أما الإلكترون فطوله الموجي 3.32 × 10^-10 m أي في مدى أبعاد الذرة، ولهذا تظهر طبيعته الموجية بوضوح."
      ]
    },
    { t: "h", x: "11) The Schrödinger Equation and What It Means" },
    {
      t: "p",
      x: "The Schrödinger wave equation describes the wave and particle nature of the electron, and describes its behaviour and its energy. Its most important results:"
    },
    {
      t: "ul",
      x: [
        "The electron does not exist in a definite circular orbit, but in an orbital, which is a region of space where the electron is likely to be found.",
        "The closer the electron is to the nucleus, the greater the probability of finding it there.",
        "The electrons exist in clouds around the nucleus.",
        "The equation has been solved accurately only for the hydrogen atom, and its solution gives three quantum numbers: n, l and ml."
      ]
    },
    {
      t: "p",
      x: "The wavefunction ψ describes two things: the probability of finding the electron in space, that is the orbital, and the energy of the electron in the atom. The function is separated into three parts in cartesian coordinates, and into three parts in spherical coordinates (r, θ and ∅)."
    },
    {
      t: "note",
      x: "The spin quantum number ms does not come out of the Schrödinger equation, but was added later to describe the spin of the electron. This is a frequently asked exam question."
    },
    {
      t: "ar",
      x: [
        "معادلة شرودنجر (Schrödinger wave equation) تصف الطبيعة الموجية والجسيمية للإلكترون، وتصف سلوكه وطاقته. وأهم نتائجها أن الإلكترون لا يوجد في مدار دائري محدد بل في أوربيتال (Orbital) وهو منطقة في الفراغ يُحتمل وجود الإلكترون فيها، وأنه كلما اقترب من النواة زاد احتمال وجوده هناك، وأن الإلكترونات توجد في سحابات (Clouds) حول النواة.",
        "والمعادلة حُلّت بدقة لذرة الهيدروجين فقط، وحلها يعطي ثلاثة أعداد كم: n وl وml. ودالة الموجة (Wavefunction, ψ) تصف شيئين: احتمال وجود الإلكترون في الفراغ أي الأوربيتال، وطاقة الإلكترون في الذرة.",
        "ونقطة امتحانية مهمة: عدد الكم المغزلي (ms) لا ينتج من معادلة شرودنجر، بل أُضيف بعد ذلك ليصف دوران الإلكترون، فإذا سُئلت أي عدد كم لا ينتج من حل المعادلة فالإجابة ms."
      ]
    },
    { t: "h", x: "12) The Four Quantum Numbers" },
    {
      t: "table",
      head: ["Number", "Symbol", "Allowed values", "What it determines"],
      rows: [
        ["Principal", "n", "1, 2, 3, 4, ...", "The energy level (shell) number: K, L, M, N, O, P, Q"],
        ["Azimuthal", "l", "0, 1, 2, ... (n-1)", "The subshells and the shape of the orbital: s=0, p=1, d=2, f=3"],
        ["Magnetic", "ml", "-l ... 0 ... +l", "The number of orbitals in the subshell and their orientation"],
        ["Spin", "ms", "+½ or -½", "The direction of the electron spin"]
      ]
    },
    { t: "h4", x: "The principal quantum number n in detail" },
    {
      t: "p",
      x: "It is the energy level (shell) number, and its values are the whole numbers 1 to 7, named K, L, M, N, O, P and Q. The smaller n is the lower the energy, and the larger n is the bigger the orbital and the further the electron from the nucleus."
    },
    { t: "h4", x: "The azimuthal quantum number l in detail" },
    {
      t: "p",
      x: "It determines the number of subshells and describes the shape of the region the electron occupies. Its values run from 0 to n-1, and they are labelled with letters: l = 0 is s, 1 is p, 2 is d, 3 is f."
    },
    {
      t: "table",
      head: ["n", "l", "Subshell"],
      rows: [
        ["1", "0", "1s"],
        ["2", "0 and 1", "2s and 2p"],
        ["3", "0, 1 and 2", "3s, 3p and 3d"],
        ["4", "0, 1, 2 and 3", "4s, 4p, 4d and 4f"]
      ]
    },
    { t: "h4", x: "The magnetic quantum number ml in detail" },
    { t: "p", x: "It determines the number of orbitals in each subshell and their orientation in space. Its values run from -l to +l passing through zero." },
    {
      t: "table",
      head: ["n", "l", "ml", "Subshell", "Number of orbitals"],
      rows: [
        ["1", "0", "0", "1s", "1"],
        ["2", "0", "0", "2s", "1"],
        ["2", "1", "-1, 0, +1", "2p", "3"],
        ["3", "0", "0", "3s", "1"],
        ["3", "1", "-1, 0, +1", "3p", "3"],
        ["3", "2", "-2, -1, 0, +1, +2", "3d", "5"],
        ["4", "3", "-3 ... +3", "4f", "7"]
      ]
    },
    { t: "h4", x: "The spin quantum number ms in detail" },
    { t: "p", x: "It determines the direction of the electron spin: clockwise (↑) gives ms = +½, and anticlockwise (↓) gives ms = -½." },
    { t: "h4", x: "The counting rules worth memorising" },
    {
      t: "ul",
      x: [
        "The number of orbitals in any subshell = 2l + 1.",
        "The number of orbitals in any shell = n².",
        "The number of electrons in any shell = 2n².",
        "The capacity of a subshell: s = 2 electrons, p = 6, d = 10, f = 14.",
        "Electrons in the same shell have the same n, electrons in the same subshell have the same n and l, and electrons in the same orbital have the same n, l and ml."
      ]
    },
    {
      t: "ex",
      title: "Example 1: quantum numbers for 2p²",
      lines: [
        "The first electron: n = 2, l = 1, ml = -1, ms = +½",
        "The second electron: n = 2, l = 1, ml = 0, ms = +½",
        "meaning the electrons are spread singly first with all spins up, and when they pair the direction is down."
      ]
    },
    {
      t: "ex",
      title: "Example 2: quantum numbers for 3s²",
      lines: ["The first electron: n = 3, l = 0, ml = 0, ms = +½", "The second electron: n = 3, l = 0, ml = 0, ms = -½"]
    },
    {
      t: "ex",
      title: "Example 3: the maximum number of electrons with n = 2 and ms = +½",
      lines: ["The second shell has 4 orbitals (2s and three 2p), and each orbital holds one electron with ms = +½.", "= 4 electrons"]
    },
    {
      t: "ex",
      title: "Example 4: the maximum number of electrons with n = 4 and ml = +1",
      lines: ["ml = +1 exists in 4p, 4d and 4f, that is 3 orbitals, and each orbital holds two electrons.", "= 6 electrons"]
    },
    {
      t: "ar",
      x: [
        "أعداد الكم أربعة. العدد الرئيسي n يحدد مستوى الطاقة أي الغلاف، وقيمه 1 و2 و3 إلى 7، وتُسمى الأغلفة K وL وM وN وO وP وQ. والعدد الثانوي l يحدد تحت المستويات وشكل الحيز، وقيمه من 0 إلى n-1، حيث s = 0 وp = 1 وd = 2 وf = 3. والعدد المغناطيسي ml يحدد عدد الأوربيتالات واتجاهها، وقيمه من -l إلى +l. والعدد المغزلي ms يحدد اتجاه دوران الإلكترون ويكون +½ أو -½.",
        "وقواعد العد التي تُحفظ: عدد الأوربيتالات في أي تحت مستوى = 2l + 1، وفي أي غلاف = n²، وعدد الإلكترونات في الغلاف = 2n²، وسعة تحت المستويات s = 2 وp = 6 وd = 10 وf = 14.",
        "وفي الأمثلة: الإلكترونان في 2p² يأخذان ml = -1 و0 وكلاهما ms = +½، لأن قاعدة هوند توزع الإلكترونات فردية أولًا. وأقصى عدد إلكترونات لـ n = 2 وms = +½ هو 4، لأن الغلاف الثاني فيه 4 أوربيتالات وفي كل أوربيتال إلكترون واحد بـ +½. وأقصى عدد لـ n = 4 وml = +1 هو 6، لأن ml = +1 يوجد في 4p و4d و4f أي 3 أوربيتالات وكل أوربيتال يستوعب إلكترونين."
      ]
    },
    { t: "h", x: "13) The Shapes of the Orbitals" },
    { t: "p", x: "An atomic orbital is the region of space where the electron is likely to be found. The shape of the orbital is determined by the quantum number l:" },
    {
      t: "ul",
      x: [
        "s-orbital (l = 0) starts at n = 1, is spherically symmetrical, and the radius of the sphere increases with n (1s, then 2s, then 3s).",
        "p-orbital (l = 1) starts at n = 2, is dumbbell shaped with two lobes and a node at the nucleus that contains no electrons, and has three orbitals of equal energy, Px, Py and Pz, that differ only in orientation.",
        "d-orbital (l = 2) starts at n = 3, and has five orbitals: dxy, dxz, dyz and dx²-y² with four lobes, and dz² along the Z axis which resembles the p, and all of them have equal energy.",
        "f-orbital (l = 3) starts at n = 4, and has seven orbitals."
      ]
    },
    {
      t: "note",
      x: "Orbitals of equal energy are called degenerate, such as the three p of the same shell, and the five d. The difference between them is only their orientation in space."
    },
    {
      t: "ar",
      x: [
        "الأوربيتال الذري (Atomic Orbital) هو المنطقة في الفراغ التي يُحتمل وجود الإلكترون فيها، وشكله يحدده عدد الكم l. فأوربيتال s يبدأ من n = 1 وشكله كروي متماثل، ونصف قطر الكرة يزيد بزيادة n. وأوربيتال p يبدأ من n = 2 وشكله دُمبل بفصين (Lobes) وعقدة (Node) عند النواة لا تحتوي إلكترونات، وله ثلاثة أوربيتالات متساوية الطاقة Px وPy وPz تختلف في الاتجاه فقط.",
        "وأوربيتال d يبدأ من n = 3 وله خمسة أوربيتالات: dxy وdxz وdyz وdx²-y² بأربعة فصوص، وdz² باتجاه المحور Z ويشبه الـ p، وكلها متساوية الطاقة. وأوربيتال f يبدأ من n = 4 وله سبعة أوربيتالات.",
        "والأوربيتالات المتساوية في الطاقة تُسمى Degenerate، مثل الثلاثة p في نفس الغلاف والخمسة d، والفرق بينها في الاتجاه في الفراغ فقط، وليس في الطاقة."
      ]
    },
    { t: "h", x: "14) The Energy of the Orbitals" },
    { t: "p", x: "The energy of the orbitals differs according to the type of atom:" },
    {
      t: "ul",
      x: [
        "In a one-electron atom, such as hydrogen: the energy depends on n only, so all the orbitals of the same shell have equal energy, that is 2s = 2p and 3s = 3p = 3d.",
        "In multi-electron atoms: the energy depends on n and l together, and the larger (n + l) is the higher the energy, and if (n + l) is equal then the smaller n is the lower in energy."
      ]
    },
    {
      t: "table",
      head: ["Comparison", "n + l", "Lower in energy"],
      rows: [
        ["2s and 2p", "2 and 3", "2s (filled first)"],
        ["3s and 2p", "3 and 3", "2p because n is smaller"],
        ["4s and 3d", "4 and 5", "4s (filled first)"]
      ]
    },
    {
      t: "ex",
      title: "Example",
      lines: ["Arrange 4s, 3d and 4p in increasing order of energy.", "= 4s (n+l = 4), then 3d (n+l = 5), then 4p (n+l = 5 but a larger n), so 4p comes after 3d"]
    },
    {
      t: "ar",
      x: [
        "طاقة الأوربيتالات تختلف حسب نوع الذرة. في الذرة أحادية الإلكترون مثل الهيدروجين تعتمد الطاقة على n فقط، فكل أوربيتالات نفس الغلاف متساوية في الطاقة، أي 2s = 2p و3s = 3p = 3d.",
        "وفي الذرات متعددة الإلكترونات تعتمد الطاقة على n وl معًا، وكلما زاد (n + l) زادت الطاقة، وإذا تساوى (n + l) كان الأقل n هو الأقل طاقة. ولهذا 4s أقل طاقة من 3d لأن (n + l) له يساوي 4 وللثاني 5، ولهذا يُملأ 4s أولًا.",
        "وفي المقارنة بين 3s و2p: كلاهما (n + l) = 3، لكن 2p أقل طاقة لأن n أصغر. وهذه القاعدة هي سبب ترتيب أوفباو الذي سيأتي بعد قليل."
      ]
    },
    { t: "h", x: "15) The Electron Configuration of the Elements" },
    { t: "h4", x: "a) The Aufbau principle" },
    { t: "p", x: "Electrons occupy the subshell of lowest energy first and then move up, and the full energy order is:" },
    { t: "f", x: "1s < 2s < 2p < 3s < 3p < 4s < 3d < 4p < 5s < 4d < 5p < 6s < 4f < 5d < 6p < 7s < 5f < 6d < 7p" },
    { t: "p", x: "Note that 4s is filled before 3d although its number is larger, because (n + l) for 4s equals 4 and for 3d equals 5, so the lower energy is filled first." },
    { t: "h4", x: "b) Hund's rule" },
    {
      t: "p",
      x: "The most stable arrangement of electrons in a subshell is the one with the greatest number of parallel spins, meaning the electrons are spread singly across the orbitals of the subshell first and then pair up. For example 2p³ is written as three single electrons in the three orbitals, not a pair plus one."
    },
    { t: "h4", x: "c) The Pauli exclusion principle" },
    {
      t: "p",
      x: "No two electrons in the same atom have the same four quantum numbers, so they must differ in at least one quantum number. The result is that one orbital holds only two electrons, and they differ in ms (+½ and -½)."
    },
    { t: "h4", x: "d) Ways of writing the electron configuration" },
    {
      t: "ol",
      x: [
        "Orbital notation: boxes and arrows, such as 1s with two arrows, then 2s, then 2p as three boxes.",
        "Long notation: 1s² 2s² 2p⁶ ...",
        "Shorthand or noble gas configuration: [Ne] 3s² 3p⁶ for the elements from 11 to 18, [Ar] 4s² 3d¹⁰ 4p⁶ for the elements from 19 to 36, and [Kr] 5s² 4d¹⁰ 5p⁶ for the elements from 37 to 54."
      ]
    },
    {
      t: "ex",
      title: "Examples of configurations",
      lines: ["7N: 1s² 2s² 2p³ or [He] 2s² 2p³", "12Mg: 1s² 2s² 2p⁶ 3s² or [Ne] 3s²", "19K: [Ar] 4s¹", "22Ti: [Ar] 4s² 3d²", "40Zr: [Kr] 5s² 4d²"]
    },
    { t: "note", x: "The order of stability between configurations: completely full > half full > partially full. That is why 3d⁵ is preferred over 3d⁴, and 3d¹⁰ over 3d⁹." },
    {
      t: "ar",
      x: [
        "التوزيع الإلكتروني يقوم على ثلاثة مبادئ. مبدأ أوفباو (Aufbau Principle): الإلكترونات تشغل تحت المستوى الأقل طاقة أولًا ثم تنتقل إلى الأعلى، وترتيب الطاقة 1s < 2s < 2p < 3s < 3p < 4s < 3d < 4p < 5s < 4d < 5p < 6s < 4f < 5d < 6p < 7s < 5f < 6d < 7p. ولهذا يُملأ 4s قبل 3d لأن (n + l) له 4 وللثاني 5.",
        "وقاعدة هوند (Hund's Rule): أكثر ترتيب مستقر للإلكترونات في تحت المستوى هو الذي به أكبر عدد من الدورانات المتوازية، أي أن الإلكترونات تُوزع فردية أولًا ثم تتزاوج، فـ 2p³ ثلاثة إلكترونات فردية لا زوج وإلكترون.",
        "ومبدأ باولي للاستبعاد (Pauli Exclusion Principle): لا يوجد إلكترونان في نفس الذرة لهما نفس أعداد الكم الأربعة، ونتيجة ذلك أن الأوربيتال الواحد يستوعب إلكترونين فقط ويكونان مختلفين في ms.",
        "وطرق كتابة التوزيع ثلاث: توزيع الأوربيتالات بالمربعات والأسهم، والتوزيع الطويل مثل 1s² 2s² 2p⁶، والتوزيع المختصر بالغاز النبيل مثل [Ne] 3s² 3p⁶. وترتيب الاستقرار: ممتلئ بالكامل أفضل من نصف ممتلئ، ونصف ممتلئ أفضل من ممتلئ جزئيًا."
      ]
    },
    { t: "h", x: "16) Anomalous Configurations (the Aufbau exceptions)" },
    {
      t: "p",
      x: "Some elements do not follow the expected order, because moving an electron from s to d gives a half-full or completely full subshell, and that extra stability is greater than the energy difference:"
    },
    {
      t: "table",
      head: ["Element", "Expected configuration", "Actual configuration", "Reason"],
      rows: [
        ["Cr (Z=24)", "[Ar] 4s² 3d⁴", "[Ar] 4s¹ 3d⁵", "The stability of a half-full 3d"],
        ["Cu (Z=29)", "[Ar] 4s² 3d⁹", "[Ar] 4s¹ 3d¹⁰", "The stability of a completely full 3d"],
        ["Mo (Z=42)", "[Kr] 5s² 4d⁴", "[Kr] 5s¹ 4d⁵", "The same reason as Cr"],
        ["Ag (Z=47)", "[Kr] 5s² 4d⁹", "[Kr] 5s¹ 4d¹⁰", "The same reason as Cu"],
        ["W (Z=74)", "[Xe] 4f¹⁴ 6s² 5d⁴", "[Xe] 4f¹⁴ 6s¹ 5d⁵", "The same reason as Cr"],
        ["Au (Z=79)", "[Xe] 4f¹⁴ 6s² 5d⁹", "[Xe] 4f¹⁴ 6s¹ 5d¹⁰", "The same reason as Cu"]
      ]
    },
    {
      t: "ex",
      title: "Example: which is more stable, Ni or Mn?",
      lines: [
        "28Ni: [Ar] 4s² 3d⁸, a partially full d.",
        "25Mn: [Ar] 4s² 3d⁵, a half-full d.",
        "= Mn is more stable than Ni, because half full is more stable than partially full."
      ]
    },
    {
      t: "ex",
      title: "Example: which is more stable, O⁻ or O²⁻?",
      lines: ["8O: 1s² 2s² 2p⁴", "O⁻: 1s² 2s² 2p⁵ (partially full) and O²⁻: 1s² 2s² 2p⁶ (completely full)", "= O²⁻ is more stable."]
    },
    {
      t: "ex",
      title: "Example: which is more stable, Fe²⁺ or Fe³⁺?",
      lines: ["26Fe: [Ar] 4s² 3d⁶", "Fe²⁺: [Ar] 3d⁶ (partially full) and Fe³⁺: [Ar] 3d⁵ (half full)", "= Fe³⁺ is more stable."]
    },
    {
      t: "ar",
      x: [
        "بعض العناصر لا تتبع ترتيب أوفباو المتوقع، لأن انتقال إلكترون من s إلى d يعطي تحت مستوى نصف ممتلئ أو ممتلئًا تمامًا، وهذا الاستقرار الإضافي أكبر من فرق الطاقة. والحالات الشاذة التي ذكرتها المحاضرة ست: الكروم Cr = [Ar] 4s¹ 3d⁵، والنحاس Cu = [Ar] 4s¹ 3d¹⁰، والموليبدنوم Mo = [Kr] 5s¹ 4d⁵، والفضة Ag = [Kr] 5s¹ 4d¹⁰، والتنغستن W = [Xe] 4f¹⁴ 6s¹ 5d⁵، والذهب Au = [Xe] 4f¹⁴ 6s¹ 5d¹⁰.",
        "وقاعدة الاستقرار التي تحل أسئلة المقارنة: ممتلئ بالكامل > نصف ممتلئ > ممتلئ جزئيًا. فالماغنسيوم 25Mn أكثر استقرارًا من 28Ni لأن 3d⁵ نصف ممتلئ مقابل 3d⁸، وFe³⁺ أكثر استقرارًا من Fe²⁺ لأن 3d⁵ مقابل 3d⁶، وO²⁻ أكثر استقرارًا من O⁻ لأن 2p⁶ ممتلئ تمامًا مقابل 2p⁵."
      ]
    },
    { t: "h", x: "17) The Electron Configuration of Ions" },
    {
      t: "ul",
      x: [
        "Neutral atom: the number of electrons = the atomic number Z.",
        "Positive ion: the number of electrons is less than Z, such as Na⁺ (Z = 11 and 10 electrons).",
        "Negative ion: the number of electrons is more than Z, such as Cl⁻ (Z = 17 and 18 electrons).",
        "For the elements from Z = 21 to 30: the electron is lost from 4s first and then from 3d, although 4s was filled first."
      ]
    },
    {
      t: "ex",
      title: "Worked examples",
      lines: [
        "Na (Z=11): 1s² 2s² 2p⁶ 3s¹ gives Na⁺: 1s² 2s² 2p⁶",
        "Ca (Z=20): [Ar] 4s² gives Ca²⁺: [Ar]",
        "Al (Z=13): 1s² 2s² 2p⁶ 3s² 3p¹ gives Al³⁺: 1s² 2s² 2p⁶",
        "O (Z=8): 1s² 2s² 2p⁴ gives O²⁻: 1s² 2s² 2p⁶",
        "Cu (Z=29): [Ar] 4s¹ 3d¹⁰ gives Cu⁺: [Ar] 3d¹⁰ (lost from 4s first)",
        "Ag (Z=47): [Kr] 5s¹ 4d¹⁰ gives Ag⁺: [Kr] 4d¹⁰",
        "Sc (Z=21): [Ar] 4s² 3d¹ gives Sc³⁺: [Ar]",
        "Cr (Z=24): [Ar] 4s¹ 3d⁵ gives Cr³⁺: [Ar] 3d³"
      ]
    },
    {
      t: "ar",
      x: [
        "في الذرة المتعادلة عدد الإلكترونات يساوي العدد الذري Z. وفي الأيون الموجب يكون عدد الإلكترونات أقل من Z، وفي الأيون السالب أكبر من Z. والقاعدة الحاكمة لكل أسئلة الأيونات: يُفقد الإلكترون من 4s أولًا ثم من 3d، رغم أن 4s مُلئ أولًا.",
        "فالنحاس Cu = [Ar] 4s¹ 3d¹⁰، وعند فقد إلكترون واحد يصبح Cu⁺ = [Ar] 3d¹⁰، أي أن الفقد من 4s أولًا. والفضة Ag⁺ = [Kr] 4d¹⁰ بنفس المنطق. والكروم Cr = [Ar] 4s¹ 3d⁵ وعند فقد 3 إلكترونات يصبح Cr³⁺ = [Ar] 3d³.",
        "وسبب هذه القاعدة أن 4s يُملأ قبل 3d لأنه أقل طاقة قبل الملء، لكنه يصبح أعلى طاقة بعد الملء، فيُفقد أولًا. وهذا سؤال متكرر جدًا في الامتحان."
      ]
    },
    { t: "h", x: "18) Valence Electrons, Magnetism and Isoelectronic Species" },
    {
      t: "p",
      x: "Valence electrons are the electrons of the outer shell, and they are responsible for bonding and reactivity, and their number equals the group number for the representative elements."
    },
    {
      t: "ex",
      title: "Examples",
      lines: [
        "11Na: 1s² 2s² 2p⁶ 3s¹, the outer shell is 3s with one electron, so the valence electrons = 1",
        "6C: 1s² 2s² 2p², the outer shell n=2 holds 4 electrons, so the valence electrons = 4",
        "16S: 1s² 2s² 2p⁶ 3s² 3p⁴, so the valence electrons = 6"
      ]
    },
    { t: "note", x: "In the transition elements the valence electrons = the sum of the d and s electrons, such as Fe: 2 + 6 = 8, and Cu: 1 + 10 = 11." },
    { t: "h4", x: "Magnetic properties" },
    {
      t: "table",
      head: ["Type", "Description", "Examples"],
      rows: [
        [
          "Paramagnetic",
          "It has unpaired electrons that are attracted to a magnetic field",
          "Na has one unpaired electron, and Fe has 4 unpaired electrons in 3d"
        ],
        ["Diamagnetic", "All of its electrons are paired", "Ne"]
      ]
    },
    { t: "h4", x: "Isoelectronic species" },
    {
      t: "p",
      x: "Atoms or ions with the same number of electrons, that is the same electron configuration. For example Na⁺, F⁻ and Ne all have 10 electrons, and Ca²⁺, K⁺, Cl⁻ and S²⁻ all have 18 electrons."
    },
    {
      t: "ar",
      x: [
        "إلكترونات التكافؤ (Valence electrons) هي إلكترونات الغلاف الخارجي، وهي المسؤولة عن تكوين الروابط والتفاعل، وعددها يساوي رقم المجموعة للعناصر الممثلة. فالصوديوم 11Na فيه إلكترون تكافؤ واحد، والكربون 6C فيه 4، والكبريت 16S فيه 6.",
        "وفي العناصر الانتقالية إلكترونات التكافؤ = مجموع إلكترونات d وs، مثل Fe: 2 + 6 = 8، وCu: 1 + 10 = 11.",
        "والخواص المغناطيسية نوعان: بارامغناطيسي (Paramagnetic) به إلكترونات فردية تنجذب للمجال المغناطيسي، مثل Na بإلكترون فردي وFe بأربعة إلكترونات فردية في 3d، وديامغناطيسي (Diamagnetic) كل إلكتروناته متزاوجة مثل Ne. والأيزوإلكترونية (Isoelectronic) تعني ذرات أو أيونات لها نفس عدد الإلكترونات، مثل Na⁺ وF⁻ وNe وكلها 10 إلكترونات، وCa²⁺ وK⁺ وCl⁻ وS²⁻ وكلها 18 إلكترونًا."
      ]
    },
    { t: "h", x: "19) The Periodic Table" },
    {
      t: "p",
      x: "Mendeleev arranged the elements in increasing order of atomic weight, while Moseley, the modern periodic table, arranged them in increasing order of atomic number Z, and that is the arrangement that proved correct."
    },
    {
      t: "p",
      x: "The modern table has 18 vertical groups (8 A groups and 10 B groups) and 7 horizontal periods. The groups are divided into four blocks according to the subshell in which the last electrons are filled:"
    },
    {
      t: "table",
      head: ["Block", "Contents", "Number of groups"],
      rows: [
        ["s", "Groups IA and IIA with H and He", "2"],
        ["p", "The last six groups IIIA to VIIIA", "6"],
        ["d", "The ten groups IB to VIIIB, the transition elements", "10"],
        ["f", "14 groups, the inner transition elements (lanthanides and actinides)", "14"]
      ]
    },
    {
      t: "table",
      head: ["Period", "Number of elements"],
      rows: [
        ["1", "2 (H and He)"],
        ["2 and 3", "8 each"],
        ["4 and 5", "18 each"],
        ["6", "32"],
        ["7", "Incomplete because of the newly made elements"]
      ]
    },
    { t: "h4", x: "The names of the important groups" },
    {
      t: "table",
      head: ["Group", "Name"],
      rows: [
        ["1A (IA)", "Alkali metals"],
        ["2A (IIA)", "Alkaline earth metals"],
        ["7A (VIIA)", "Halogens"],
        ["8A (VIIIA)", "Noble (inert) gases"]
      ]
    },
    { t: "h4", x: "Locating an element in the table" },
    {
      t: "ul",
      x: [
        "The group number = the number of electrons in the outer shell, that is the valence electrons.",
        "The period number = the principal quantum number n of the outer shell."
      ]
    },
    { t: "ex", title: "Example: sodium", lines: ["11Na: 1s² 2s² 2p⁶ 3s¹", "= one valence electron, so group IA", "= the outer shell has n = 3, so period 3"] },
    { t: "note", x: "In the transition elements the group number = the sum of the s and d electrons, except that a sum of 8, 9 or 10 is VIIIB, 11 is IB and 12 is IIB." },
    { t: "h4", x: "The families of elements and their properties" },
    {
      t: "ul",
      x: [
        "Hydrogen: a colourless gas whose molecule is diatomic, H~2; it reacts with non-metals and forms molecular compounds such as HCl, and with metals it forms metal hydrides such as NaH.",
        "Alkali metals: soft, with low melting points and low densities, highly reactive so they are never found free in nature, and they react with water to give an alkaline solution and hydrogen: 2Na + 2H~2O gives 2NaOH + H~2.",
        "Alkaline earth metals: harder, with higher melting points and denser than the alkali metals, less reactive than them, and they form insoluble basic oxides.",
        "Halogens: highly reactive diatomic non-metals; F~2 and Cl~2 are gases, Br~2 is a liquid and I~2 is a solid, and they form ionic compounds with metals, and with hydrogen they form acids whose strength is HI > HBr > HCl > HF.",
        "Noble gases: monatomic gases that are chemically inert, with very low melting and boiling points."
      ]
    },
    {
      t: "note",
      x: "Elements such as Zn, Cu, Fe, I and Co exist in the human body in tiny amounts, less than 0.1%, yet they are essential for growth, oxygen transport, metabolism and defence against disease."
    },
    {
      t: "ar",
      x: [
        "مندليف رتّب العناصر تصاعديًا حسب الوزن الذري، أما موزلي في الجدول الدوري الحديث فرتّبها تصاعديًا حسب العدد الذري Z، وهذا الترتيب هو الذي ثبت صحته. والجدول الحديث 18 مجموعة رأسية، منها 8 مجموعات A و10 مجموعات B، و7 دورات أفقية.",
        "والمجموعات تُقسم إلى أربعة بلوكات حسب تحت المستوى الذي تُملأ فيه الإلكترونات الأخيرة: بلوك s وفيه المجموعتان IA وIIA مع H وHe، وبلوك p وفيه آخر ست مجموعات IIIA إلى VIIIA، وبلوك d وفيه عشر مجموعات IB إلى VIIIB وهي العناصر الانتقالية، وبلوك f وفيه 14 مجموعة وهي العناصر الانتقالية الداخلية.",
        "وتحديد موضع أي عنصر من توزيعه: رقم المجموعة = عدد إلكترونات الغلاف الخارجي، ورقم الدورة = عدد الكم الرئيسي n للغلاف الخارجي. فالصوديوم 1s² 2s² 2p⁶ 3s¹ فيه إلكترون تكافؤ واحد فال مجموعة IA، والغلاف الخارجي n = 3 فالدورة 3.",
        "وأسماء المجموعات المهمة: الفلزات القلوية (Alkali metals) و1A، والفلزات القلوية الأرضية (Alkaline earth metals) و2A، والهالوجينات (Halogens) و7A، والغازات النبيلة (Noble gases) و8A. وفي العناصر الانتقالية رقم المجموعة = مجموع إلكترونات s وd، إلا إذا كان المجموع 8 أو 9 أو 10 فهو VIIIB، و11 فهو IB، و12 فهو IIB."
      ]
    },
    { t: "h", x: "20) Effective Nuclear Charge (Zeff)" },
    {
      t: "p",
      x: "The nuclear charge is the atomic number Z, but the inner electrons shield part of that charge from the valence electrons, and are called shielding electrons, S, so only part of it stays effective:"
    },
    { t: "f", x: "Zeff = Z - S = number of valence electrons" },
    {
      t: "ul",
      x: [
        "The smaller Zeff is, the weaker the effect of the nuclear charge on the valence electrons, and the easier it becomes to lose an electron.",
        "The shielding effect stays constant across a period, and increases down a group."
      ]
    },
    {
      t: "ex",
      title: "Worked examples",
      lines: [
        "6C: 1s² 2s² 2p², the shielding electrons are 2, so Zeff = 6 - 2 = 4",
        "11Na: 1s² 2s² 2p⁶ 3s¹, the shielding electrons are 10, so Zeff = 11 - 10 = 1",
        "12Mg: the shielding electrons are 10, so Zeff = 12 - 10 = 2",
        "10Ne: the shielding electrons are 2, so Zeff = 10 - 2 = 8"
      ]
    },
    {
      t: "ar",
      x: [
        "الشحنة النووية الفعالة (Zeff) هي الجزء الفعّال من شحنة النواة الذي يصل إلى إلكترونات التكافؤ بعد أن تحجب الإلكترونات الداخلية جزءًا منها. والصيغة: Zeff = Z - S، حيث S عدد الإلكترونات الحاجبة.",
        "وكلما قلت Zeff قل تأثير الشحنة النووية على إلكترونات التكافؤ فأصبح فقد الإلكترون أسهل. وتأثير الحجب يظل ثابتًا خلال الدورة ويزيد خلال المجموعة من أعلى إلى أسفل.",
        "وفي الأمثلة: الكربون 6C الحاجبة 2 إذن Zeff = 4، والصوديوم 11Na الحاجبة 10 إذن Zeff = 1، والماغنسيوم 12Mg إذن Zeff = 2، والنيون 10Ne إذن Zeff = 8. ولاحظ أن Zeff للصوديوم تساوي 1، وهذا يفسر سهولة فقدانه للإلكترون."
      ]
    },
    { t: "h", x: "21) Atomic Radius" },
    {
      t: "ul",
      x: [
        "Across a period from left to right: the radius decreases, because Zeff increases and the effective charge pulls the electrons more strongly.",
        "Down a group from top to bottom: the radius increases, because the number of shells increases while Zeff stays the same.",
        "Radius of an anion > radius of the neutral atom > radius of the cation, because gaining an electron increases the repulsion between the electrons and the size grows, while losing one reduces the repulsion and the size shrinks."
      ]
    },
    {
      t: "ex",
      title: "Example 1: ordering the radius",
      lines: [
        "11Na, 13Al, 17Cl and 39Rb",
        "= Na, Al and Cl are in the same period, so the radius order is Na > Al > Cl",
        "= Rb and Na are in the same group, and Rb is further down so it is larger",
        "= Rb > Na > Al > Cl"
      ]
    },
    {
      t: "ex",
      title: "Example 2: an isoelectronic series",
      lines: [
        "Cl⁻, Ca²⁺, K⁺ and S²⁻ all have 18 electrons.",
        "= S²⁻ > Cl⁻ > K⁺ > Ca²⁺",
        "because the more positive the charge the smaller the radius, and the more negative the larger."
      ]
    },
    { t: "ex", title: "Example 3", lines: ["Arrange Na⁺, F⁻, Al³⁺, Mg²⁺, O²⁻ and Ne in decreasing order of radius.", "= O²⁻ > F⁻ > Ne > Na⁺ > Mg²⁺ > Al³⁺"] },
    {
      t: "ar",
      x: [
        "نصف القطر الذري (Atomic Radius) يقل خلال الدورة من اليسار لليمين، لأن Zeff يزيد والشحنة الفعالة تجذب الإلكترونات بقوة أكبر. ويزيد خلال المجموعة من أعلى لأسفل، لأن عدد الأغلفة يزيد مع ثبات Zeff.",
        "ونصف قطر الأيون السالب أكبر من نصف قطر الذرة المتعادلة، ونصف قطر الذرة أكبر من نصف قطر الأيون الموجب، لأن كسب الإلكترون يزيد التنافر فيكبر الحجم، وفقد الإلكترون يقلل التنافر فيصغر. فالسلسلة: S²⁻ > S > S²⁺.",
        "وفي الأسئلة: Na وAl وCl في نفس الدورة فنصف القطر Na > Al > Cl، وRb أسفل Na في نفس المجموعة فحجمه أكبر، فالترتيب Rb > Na > Al > Cl. وللأيونات المتساوية في عدد الإلكترونات مثل Cl⁻ وCa²⁺ وK⁺ وS²⁻ وكلها 18 إلكترونًا، الترتيب S²⁻ > Cl⁻ > K⁺ > Ca²⁺ لأن الشحنة الموجبة تقلص والسالبة تكبر."
      ]
    },
    { t: "h", x: "22) Ionisation Energy" },
    {
      t: "p",
      x: "It is the energy needed to remove an electron from an atom in the gaseous state: M(g) gives M⁺(g) + e⁻. Across a period it increases, because Zeff increases and the radius decreases, and down a group it decreases, because the radius increases."
    },
    { t: "f", x: "IE ∝ {1|size (radius)}" },
    { t: "p", x: "The noble gases have the highest ionisation energy because their radius is the smallest, their Zeff the highest and their shell completely full." },
    { t: "h4", x: "The exceptions to ionisation energy" },
    {
      t: "ul",
      x: [
        "The ionisation energy of group IIA is greater than that of IIIA (Be > B, and Mg > Al), because in IIA the s subshell is completely full and therefore more stable, while IIIA starts the p subshell.",
        "The ionisation energy of group VA is greater than that of VIA (N > O, and P > S), because in VA the p subshell is half full and therefore more stable, while VIA has a paired electron."
      ]
    },
    {
      t: "p",
      x: "Successive ionisation energies always increase: the first ionisation energy is lower than the second, which is lower than the third, because after each electron is removed Zeff increases and the next becomes harder to remove. For example Li, then Li⁺, then Li²⁺, then Li³⁺, and the third is greater than the second which is greater than the first."
    },
    {
      t: "ex",
      title: "Example: the ionisation energy curve",
      lines: [
        "When ionisation energy is plotted against atomic number across period 2, there is a general rise with two peaks at Be and N, and dips at B and O.",
        "= the two peaks are caused by the extra stability of the full 2s² in Be and the half-full 2p³ in N."
      ]
    },
    {
      t: "ar",
      x: [
        "طاقة التأين (Ionisation Energy) هي الطاقة اللازمة لفصل إلكترون من ذرة في الحالة الغازية: M(g) ← M⁺(g) + e⁻. وتزيد خلال الدورة لأن Zeff يزيد ونصف القطر يقل، وتقل خلال المجموعة لأن نصف القطر يزيد. والغازات النبيلة لها أعلى طاقة تأين لأن نصف قطرها أصغر وZeff أعلى وغلافها ممتلئ تمامًا.",
        "والاستثناءات اثنان ولا يُنسيان: طاقة تأين IIA أكبر من IIIA، مثل Be > B وMg > Al، لأن IIA تحت المستوى s ممتلئ تمامًا وهو أكثر استقرارًا. وطاقة تأين VA أكبر من VIA، مثل N > O وP > S، لأن VA تحت المستوى p نصف ممتلئ وهو أكثر استقرارًا.",
        "وطاقات التأين المتتالية تزيد دائمًا: الأولى أقل من الثانية أقل من الثالثة، لأن بعد كل إلكترون يُفقد تزيد Zeff فيصعب فقد التالي. ولهذا يظهر في منحنى طاقة التأين مقابل العدد الذري ارتفاع عام مع قمتين عند Be وN وانخفاض عند B وO."
      ]
    },
    { t: "h", x: "23) Electron Affinity" },
    {
      t: "p",
      x: "It is the change in energy when an electron is added to an atom in the gaseous state: X(g) + e⁻ gives X⁻(g). Its value is negative when the process is exothermic, meaning the electron is added easily, and positive when it is endothermic, meaning the addition is very difficult."
    },
    {
      t: "table",
      head: ["Case", "Sign", "Meaning", "Example"],
      rows: [
        ["Easy addition", "A large negative value", "High electron affinity", "F: -328 {kJ|mol}"],
        ["Difficult addition", "A small negative value or zero", "Low electron affinity", "B: -23 {kJ|mol} and N: zero"],
        ["Very difficult addition", "A positive value", "Very low electron affinity", "Be: +241 {kJ|mol}"]
      ]
    },
    {
      t: "ul",
      x: [
        "Across a period from left to right: electron affinity increases, becoming more negative, because the radius decreases and Zeff increases, so gaining an electron becomes easier.",
        "Down a group from top to bottom: electron affinity decreases, becoming less negative, because the radius increases."
      ]
    },
    { t: "h4", x: "The exceptions to electron affinity" },
    {
      t: "ul",
      x: [
        "The electron affinity of group IA is greater than that of IIA (Li > Be), because adding an electron to s¹ makes it full, while in IIA the electron goes into an empty p and the stability drops.",
        "The electron affinity of group IVA is greater than that of VA (C > N), because adding an electron to p² makes it half-full p³, while in VA the electron goes into p⁴.",
        "The electron affinity of period 2 is lower than that of period 3 (F < Cl), because the small size of F makes the repulsion between the incoming electron and the electrons of the atom strong, so the addition becomes harder."
      ]
    },
    {
      t: "ex",
      title: "Example: why is F lower than Cl?",
      lines: [
        "= because the fluorine atom is very small, so the repulsion between the incoming electron and the existing electrons is strong, which makes adding an electron harder, so the electron affinity falls even though fluorine is the most electronegative element."
      ]
    },
    {
      t: "ar",
      x: [
        "الميل الإلكتروني (Electron Affinity) هو التغير في الطاقة عند إضافة إلكترون إلى ذرة في الحالة الغازية: X(g) + e⁻ ← X⁻(g). وقيمته سالبة عندما تكون العملية طاردة للحرارة أي أن الإلكترون يُضاف بسهولة، وموجبة عندما تكون ماصة للحرارة أي أن الإضافة صعبة جدًا.",
        "ويزيد خلال الدورة من اليسار لليمين لأن نصف القطر يقل وZeff يزيد فيصبح كسب الإلكترون أسهل، ويقل خلال المجموعة من أعلى لأسفل لأن نصف القطر يزيد. فقيمة الفلور -328 {kJ|mol}، والبورون -23 {kJ|mol}، والنيتروجين صفر، والبريليوم +241 {kJ|mol}.",
        "والاستثناءات ثلاثة: ميل إلكتروني IA أكبر من IIA مثل Li > Be، وميل IVA أكبر من VA مثل C > N، وميل الدورة الثانية أقل من الثالثة أي F < Cl. وسبب الأخير أن صغر حجم الفلور يجعل التنافر بين الإلكترون الداخل وإلكترونات الذرة قويًا، فتصبح الإضافة أصعب رغم أن الفلور أعلى كهروسلبية."
      ]
    },
    { t: "h", x: "24) Electronegativity" },
    {
      t: "p",
      x: "It is the ability of an atom inside a molecule to attract the bonding electrons to itself. Down a group it decreases as the radius increases, so F > Cl > Br > I, and across a period it increases, so F > O > N > C > H."
    },
    { t: "f", x: "EN ∝ {1|size (radius)}" },
    { t: "p", x: "The electronegativity order memorised in the lecture: F > O > N > Cl > S > Br > I > C > H." },
    {
      t: "p",
      x: "Electronegativity decides the type of bond: if the difference is zero the bond is non-polar covalent, if the difference is between 0 and 2 it is polar covalent, and if it is greater than 2 it is ionic."
    },
    {
      t: "table",
      head: ["Compound", "Electronegativity difference", "Type of bond"],
      rows: [
        ["F~2", "4 - 4 = 0", "Non-polar covalent"],
        ["HF", "4 - 2.1 = 1.9", "Polar covalent"],
        ["LiF", "4 - 1 = 3", "Ionic"]
      ]
    },
    {
      t: "p",
      x: "The polarity of a bond increases with the electronegativity difference: C-F > C-Cl > C-Br > C-I, and likewise C-F > C-O > C-N > C-H. Polarity is measured by the dipole moment:"
    },
    { t: "f", x: "μ = Q × r" },
    {
      t: "p",
      x: "in debye units, where Q is the charge and r the distance between the two atoms. So if μ = 0 the molecule is non-polar, and if μ ≠ 0 the molecule is polar."
    },
    {
      t: "ex",
      title: "Example",
      lines: [
        "Arrange Cs, F and Cl in increasing order of electronegativity.",
        "= Cs < Cl < F, because caesium is a metal at the far left and fluorine has the highest electronegativity in the table."
      ]
    },
    {
      t: "ar",
      x: [
        "الكهروسلبية (Electronegativity) هي قدرة الذرة داخل الجزيء على جذب إلكترونات الرابطة إليها. وتقل خلال المجموعة بزيادة نصف القطر، لذلك F > Cl > Br > I، وتزيد خلال الدورة، لذلك F > O > N > C > H. والترتيب المحفوظ في المحاضرة: F > O > N > Cl > S > Br > I > C > H.",
        "والكهروسلبية تحدد نوع الرابطة: إذا كان الفرق صفرًا فالرابطة تساهمية غير قطبية مثل F~2، وإذا كان الفرق بين 0 و2 فهي تساهمية قطبية مثل HF بفرق 1.9، وإذا زاد عن 2 فهي أيونية مثل LiF بفرق 3.",
        "وقطبية الرابطة تزيد بزيادة فرق الكهروسلبية: C-F > C-Cl > C-Br > C-I، وكذلك C-F > C-O > C-N > C-H. وتُقاس القطبية بعزم ثنائي القطب (Dipole moment) بالديباي: μ = Q × r، فإذا كان μ = 0 فالجزيء غير قطبي، وإذا كان μ ≠ 0 فالجزيء قطبي."
      ]
    },
    { t: "h", x: "25) Metallic Character" },
    {
      t: "p",
      x: "Metallic character decreases across a period from left to right, and increases down a group from top to bottom. The most metallic element is francium Fr, and the least metallic is fluorine F."
    },
    {
      t: "table",
      head: ["Metals", "Non-metals", "Metalloids"],
      rows: [
        ["Left of the table", "Right of the table", "On the dividing line"],
        ["Shiny, malleable and ductile", "Dull, brittle or soft", "Intermediate properties"],
        ["Conduct electricity and heat", "Do not conduct electricity", "Semiconductors"],
        ["Solid except for liquid Hg", "Solid, liquid or gas", "B, Si, Ge, As, Sb, Te and At"],
        ["Form basic oxides", "Form acidic oxides", "Form acidic and basic oxides"],
        ["Low Zeff, IE and EA", "High Zeff, IE and EA"]
      ]
    },
    {
      t: "ar",
      x: [
        "الصفة الفلزية (Metallic Character) تقل خلال الدورة من اليسار لليمين، وتزيد خلال المجموعة من أعلى لأسفل. وأكثر العناصر فلزية هو الفرانسيوم Fr، وأقلها فلزية هو الفلور F.",
        "والجدول يقسم العناصر إلى فلزات ولافلزات وأشباه فلزات (Metalloids). الفلزات لامعة وقابلة للطرق والسحب وتوصل الكهرباء والحرارة وتكوّن أكاسيد قاعدية، وصلبة ما عدا الزئبق Hg السائل. واللافلزات غير لامعة وهشة أو صلبة أو طرية ولا توصل الكهرباء وتكوّن أكاسيد حمضية. وأشباه الفلزات لها خواص متوسطة وتعمل أشباه موصلات (Semiconductors)، وهي B وSi وGe وAs وSb وTe وAt.",
        "والسبب في الاتجاهين أن الصفة الفلزية تعني سهولة فقد الإلكترون، وفقد الإلكترون يسهل عندما يقل Zeff ويكبر نصف القطر، أي في أسفل الجدول ويساره."
      ]
    },
    { t: "h", x: "26) The Inert Pair Effect" },
    {
      t: "p",
      x: "Elements such as In, Sn, Sb, Tl, Pb, Bi and Po are less reactive than expected, and their highest oxidation state is two lower than expected, because the pair of 5s² or 6s² electrons is inert and is not lost easily."
    },
    {
      t: "table",
      head: ["Element", "The expected state (not found)", "The more stable state"],
      rows: [
        ["Tl", "+3", "+1"],
        ["Pb", "+4", "+2"],
        ["Bi", "+5", "+3"]
      ]
    },
    { t: "note", x: "A frequently asked question: why is PbCl~2 more stable than PbCl~4? Because the 6s² pair in lead is inert, so the +2 state is more stable than +4." },
    {
      t: "ar",
      x: [
        "أثر الزوج الخامل (Inert Pair Effect) يفسر لماذا تكون عناصر مثل In وSn وSb وTl وPb وBi وPo أقل تفاعلًا من المتوقع، ولماذا تكون أعلى حالة تأكسد لها أقل من المتوقع بـ 2. والسبب أن زوج الإلكترونات 5s² أو 6s² خامل ولا يُفقد بسهولة.",
        "فالرصاص Pb حالته المتوقعة +4 لكن الأكثر استقرارًا هي +2، والبزموت Bi المتوقعة +5 لكن الأكثر استقرارًا +3، والثاليوم Tl المتوقعة +3 لكن الأكثر استقرارًا +1.",
        "وسؤال متكرر: لماذا PbCl~2 أكثر استقرارًا من PbCl~4؟ لأن زوج 6s² في الرصاص خامل، فحالة +2 أكثر استقرارًا من +4. وهذه نقطة تُسأل أيضًا في صيغة: أي أكسيد للرصاص أكثر استقرارًا؟"
      ]
    },
    { t: "h", x: "27) The Diagonal Relationship" },
    { t: "p", x: "It is a similarity in properties between elements that belong to different groups and periods but are diagonally adjacent in the periodic table:" },
    { t: "ul", x: ["Lithium Li resembles magnesium Mg.", "Beryllium Be resembles aluminium Al.", "Boron B resembles silicon Si."] },
    { t: "p", x: "The cause of the similarity is the closeness of their electronegativity and their polarizing power, which is defined as the ratio of charge to radius:" },
    { t: "f", x: "Polarizing power = {charge (Z)|radius (r)}" },
    {
      t: "ar",
      x: [
        "العلاقة القطرية (Diagonal Relationship) هي تشابه في الخواص بين عناصر تنتمي لمجموعات ودورات مختلفة لكنها متجاورة قطريًا في الجدول الدوري. والأمثلة الثلاثة: الليثيوم Li يشبه الماغنسيوم Mg، والبريليوم Be يشبه الألومنيوم Al، والبورون B يشبه السيليكون Si.",
        "وسبب التشابه تقارب الكهروسلبية وقدرة الاستقطاب (Polarizing power)، وتعريفها نسبة الشحنة إلى نصف القطر: Polarizing power = {charge (Z)|radius (r)}.",
        "والمعنى العملي أن العنصرين القطريين يتصرفان كأنهما في موضع واحد في الجدول، فيتشابهان في نوع المركبات والذوبانية وسلوك الأكاسيد، وهذه نقطة تأتي في أسئلة المقارنة."
      ]
    },
    { t: "h", x: "28) A Summary of the Periodic Properties in One Table" },
    {
      t: "table",
      head: ["Property", "Across a period (left to right)", "Down a group (top to bottom)", "Reason"],
      rows: [
        ["Atomic radius", "Decreases", "Increases", "Zeff increases, and the number of shells increases"],
        ["Ionisation energy", "Increases", "Decreases", "The same reason"],
        ["Electron affinity", "Increases", "Decreases", "The same reason"],
        ["Electronegativity", "Increases", "Decreases", "The same reason"],
        ["Metallic character", "Decreases", "Increases", "The ease of losing an electron"],
        ["Zeff", "Increases", "Constant", "The shielding is constant across a period"]
      ]
    },
    { t: "note", x: "The exceptions not to forget: IE of IIA > IIIA, IE of VA > VIA, EA of IA > IIA, EA of IVA > VA, and the EA of period 2 < period 3 (F < Cl)." },
    {
      t: "ar",
      x: [
        "هذا الجدول يجمع كل خواص الجدول الدوري في مكان واحد، وهو أهم ما يُراجع قبل الامتحان. خلال الدورة من اليسار لليمين: نصف القطر يقل، وطاقة التأين تزيد، والميل الإلكتروني يزيد، والكهروسلبية تزيد، والصفة الفلزية تقل، وZeff تزيد. وخلال المجموعة من أعلى لأسفل: نصف القطر يزيد، وطاقة التأين تقل، والميل الإلكتروني يقل، والكهروسلبية تقل، والصفة الفلزية تزيد، وZeff ثابتة.",
        "والسبب واحد في معظم الصفوف: Zeff وعدد الأغلفة. فزيادة Zeff خلال الدورة تجذب الإلكترونات بقوة أكبر فتقلل الحجم وتزيد طاقة التأين والكهروسلبية، وزيادة عدد الأغلفة خلال المجموعة تكبّر الحجم فتقلل طاقة التأين والكهروسلبية.",
        "والاستثناءات الخمسة التي لا تُنسى: طاقة تأين IIA أكبر من IIIA، وطاقة تأين VA أكبر من VIA، والميل الإلكتروني IA أكبر من IIA، والميل الإلكتروني IVA أكبر من VA، وميل إلكتروني الدورة الثانية أقل من الثالثة أي F < Cl."
      ]
    }
  ]
});
