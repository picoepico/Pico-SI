window.PICO_FORMULAS = [
  {
    cat: "gears",
    title: { fr: "Engrenages & Transmission", ar: "المسننات ونقل القدرة (Engrenages)", en: "Gears & Transmission" },
    items: [
      { label: { fr: "Rapport simple (1 menante → 2 menée)", ar: "نسبة النقل البسيطة", en: "Simple gear ratio" }, eq: "$r = \\frac{\\omega_2}{\\omega_1} = \\frac{N_2}{N_1} = \\pm \\frac{Z_1}{Z_2}$", note: "- ext / + int" },
      { label: { fr: "Train d'engrenages (k contacts ext.)", ar: "سلسلة مسننات بسيطة", en: "Compound gear train" }, eq: "$r = (-1)^k \\cdot \\frac{\\prod Z_{\\text{menantes}}}{\\prod Z_{\\text{menées}}}$", note: "" },
      { label: { fr: "Train épicycloïdal (Willis)", ar: "علاقة Willis", en: "Planetary train (Willis)" }, eq: "$\\frac{\\omega_S - \\omega_{PS}}{\\omega_E - \\omega_{PS}} = (-1)^k \\cdot \\frac{\\prod Z_{\\text{men}}}{\\prod Z_{\\text{menées}}}$", note: "PS : porte-satellite" },
      { label: { fr: "Roue et vis sans fin", ar: "البرغي والعجلة", en: "Worm gear" }, eq: "$|r| = \\frac{Z_{\\text{vis}}}{Z_{\\text{roue}}}$", note: "Z_vis = nb filets" },
      { label: { fr: "Denture droite : pas & hauteur", ar: "خطوة وعلو السن", en: "Pitch & tooth height" }, eq: "$p = \\pi m \\; ; \\; d = m Z \\; ; \\; h = 2{,}25 m$", note: "ha = m ; hf = 1,25m" },
      { label: { fr: "Diamètres de tête et de pied", ar: "قطر الرأس والقاع", en: "Tip & root diameters" }, eq: "$d_a = m(Z + 2) \\; ; \\; d_f = m(Z - 2{,}5)$", note: "" },
      { label: { fr: "Entraxe (denture droite)", ar: "المسافة بين المحاور", en: "Center distance" }, eq: "$a = \\frac{m(Z_1 \\pm Z_2)}{2}$", note: "+ ext / - int" },
      { label: { fr: "Denture hélicoïdale", ar: "المسنن الحلزوني", en: "Helical gear" }, eq: "$m_t = \\frac{m_n}{\\cos\\beta} \\; ; \\; d = m_t \\cdot Z$", note: "" },
      { label: { fr: "Pignon-crémaillère / Poulie", ar: "تحويل الدوران ↔ الإزاحة", en: "Rack & pinion / Belt" }, eq: "$V = \\omega \\cdot R = \\omega \\cdot \\frac{d}{2}$", note: "m/s" },
      { label: { fr: "Système vis-écrou", ar: "نظام برغي-صامولة", en: "Lead screw" }, eq: "$V = \\frac{p \\cdot N}{60} \\; ; \\; \\Delta x = p \\cdot n_{\\text{tours}}$", note: "" }
    ]
  },
  {
    cat: "dyn",
    title: { fr: "Énergétique, Cinématique & Dynamique", ar: "القدرة، الحركية والديناميك (PFD)", en: "Power, Kinematics & Dynamics" },
    items: [
      { label: { fr: "Vitesse angulaire", ar: "السرعة الزاوية", en: "Angular velocity" }, eq: "$\\omega = \\frac{2\\pi N}{60} = \\frac{\\pi N}{30}$", note: "rad/s (N en tr/min)" },
      { label: { fr: "Puissance mécanique", ar: "القدرة الميكانيكية", en: "Mechanical power" }, eq: "$P = C \\cdot \\omega \\;\\; | \\;\\; P = F \\cdot V$", note: "Watts (W)" },
      { label: { fr: "Rendement & couple de sortie", ar: "المردودية والعزم", en: "Efficiency & output torque" }, eq: "$\\eta = \\frac{P_u}{P_a} \\; ; \\; C_s = \\eta \\cdot \\frac{C_e}{|r|}$", note: "η = η₁·η₂..." },
      { label: { fr: "Efforts sur denture droite", ar: "القوى على السن", en: "Gear tooth forces" }, eq: "$F_t = \\frac{2C}{d} = \\frac{C}{R} \\; ; \\; F_r = F_t \\tan\\alpha$", note: "α = 20°, d en m" },
      { label: { fr: "Embrayage / Frein à disque", ar: "عزم القابض / الفرملة", en: "Clutch / Brake torque" }, eq: "$C = n \\cdot f \\cdot F \\cdot R_m$", note: "n = nb surfaces" },
      { label: { fr: "PFD en translation", ar: "المبدأ الأساسي للديناميك (إزاحة)", en: "Newton's 2nd law (trans.)" }, eq: "$\\sum \\vec{F}_{\\text{ext}} = m \\cdot \\vec{a}_G$", note: "" },
      { label: { fr: "PFD en rotation (axe fixe)", ar: "المبدأ الأساسي للديناميك (دوران)", en: "Euler's law (rotation)" }, eq: "$\\sum M_{\\Delta}(\\vec{F}_{\\text{ext}}) = J_{\\Delta} \\cdot \\ddot{\\theta}$", note: "J en kg·m²" },
      { label: { fr: "Moment d'inertie (cylindre plein)", ar: "عزم القصور (أسطوانة)", en: "Inertia (solid cylinder)" }, eq: "$J = \\frac{1}{2} m R^2$", note: "" },
      { label: { fr: "Énergie cinétique", ar: "الطاقة الحركية", en: "Kinetic energy" }, eq: "$E_c = \\frac{1}{2} m V^2 \\;\\; ; \\;\\; E_c = \\frac{1}{2} J \\omega^2$", note: "Joules (J)" }
    ]
  },
  {
    cat: "rdm",
    title: { fr: "Résistance des Matériaux (RdM)", ar: "مقاومة المواد (RdM)", en: "Mechanics of Materials (RdM)" },
    items: [
      { label: { fr: "Traction / Compression simple", ar: "الشد والانضغاط البسيط", en: "Simple tension / compression" }, eq: "$\\sigma = \\frac{N}{S} \\le R_{pe} = \\frac{R_e}{s}$", note: "N en N, S en mm² → MPa" },
      { label: { fr: "Loi de Hooke & allongement", ar: "قانون هوك والاستطالة", en: "Hooke's law & elongation" }, eq: "$\\sigma = E \\cdot \\varepsilon \\; ; \\; \\Delta L = \\frac{N \\cdot L}{E \\cdot S}$", note: "E : module d'Young" },
      { label: { fr: "Cisaillement simple", ar: "القص البسيط", en: "Simple shear" }, eq: "$\\tau = \\frac{T}{S} \\le R_{pg} = \\frac{R_{eg}}{s}$", note: "" },
      { label: { fr: "Torsion simple (contrainte)", ar: "الالتواء البسيط (الإجهاد)", en: "Simple torsion (stress)" }, eq: "$\\tau_{\\max} = \\frac{M_t}{I_0 / v} \\le R_{pg}$", note: "v = d/2" },
      { label: { fr: "Torsion (angle unitaire θ)", ar: "الالتواء (زاوية الالتواء)", en: "Torsion twist angle" }, eq: "$M_t = G \\cdot I_0 \\cdot \\theta \\; ; \\; \\alpha = \\theta \\cdot L$", note: "θ en rad/mm" },
      { label: { fr: "Moment quadratique polaire I₀", ar: "عزم القصور القطبي", en: "Polar moment of inertia" }, eq: "$I_0 = \\frac{\\pi d^4}{32} \\; ; \\; I_{0\\text{ creux}} = \\frac{\\pi(D^4 - d^4)}{32}$", note: "" },
      { label: { fr: "Flexion simple (contrainte)", ar: "الانحناء البسيط", en: "Simple bending" }, eq: "$\\sigma_{\\max} = \\frac{|M_{f\\max}|}{I_{gz} / v} \\le R_{pe}$", note: "" },
      { label: { fr: "Moment quadratique Igz", ar: "عزم القصور Igz", en: "Second moment Igz" }, eq: "$I_{gz\\text{ cercle}} = \\frac{\\pi d^4}{64} \\; ; \\; I_{gz\\text{ rect}} = \\frac{b h^3}{12}$", note: "" }
    ]
  },
  {
    cat: "elec",
    title: { fr: "Électricité & Moteurs (STE / TCT)", ar: "الكهرباء والمحركات (STE / TCT)", en: "Electricity & Motors" },
    items: [
      { label: { fr: "Loi d'Ohm & puissance CC", ar: "قانون أوم والقدرة المستمرة", en: "Ohm's law & DC power" }, eq: "$U = R \\cdot I \\; ; \\; P = U \\cdot I$", note: "" },
      { label: { fr: "Moteur à courant continu (MCC)", ar: "محرك التيار المستمر", en: "DC Motor" }, eq: "$E = U - RI \\; ; \\; E = k\\Phi\\omega \\; ; \\; C_{em} = k\\Phi I$", note: "" },
      { label: { fr: "Monophasé / Triphasé équilibré", ar: "القدرة المتناوبة (أحادي/ثلاثي)", en: "AC Single / 3-Phase power" }, eq: "$P_{\\text{mono}} = UI\\cos\\varphi \\; ; \\; P_{\\text{tri}} = \\sqrt{3}\\,UI\\cos\\varphi$", note: "Watts (W)" },
      { label: { fr: "Moteur asynchrone triphasé", ar: "المحرك اللاتزامني ثلاثي الطور", en: "3-Phase induction motor" }, eq: "$n_s = \\frac{60 f}{p} \\; ; \\; g = \\frac{n_s - n}{n_s}$", note: "p = nb paires pôles" },
      { label: { fr: "Hacheur série (rapport cyclique α)", ar: "المقطع (Hacheur)", en: "DC Chopper" }, eq: "$U_{\\text{moy}} = \\alpha \\cdot U_{\\text{alim}} \\;\\; (\\alpha = \\frac{t_{\\text{on}}}{T})$", note: "0 ≤ α ≤ 1" }
    ]
  },
  {
    cat: "info",
    title: { fr: "Chaîne d'information & Logique", ar: "سلسلة المعلومات والمنطق", en: "Information Chain & Logic" },
    items: [
      { label: { fr: "CAN (n bits) : quantum q", ar: "محول CAN", en: "ADC (n-bit) resolution" }, eq: "$q = \\frac{U_{\\max}}{2^n - 1} \\; ; \\; N_{10} = \\text{Ent}\\left(\\frac{U_e}{q}\\right)$", note: "" },
      { label: { fr: "Pont diviseur de tension", ar: "مقسم التوتر", en: "Voltage divider" }, eq: "$U_s = U_e \\cdot \\frac{R_2}{R_1 + R_2}$", note: "" },
      { label: { fr: "AO idéal (régime linéaire)", ar: "المضخم العملياتي المثالي", en: "Ideal Op-Amp (linear)" }, eq: "$V^+ = V^- \\; ; \\; i^+ = i^- = 0$", note: "Contre-réaction nég." },
      { label: { fr: "Théorèmes de De Morgan", ar: "مبرهنة De Morgan", en: "De Morgan's laws" }, eq: "$\\overline{A \\cdot B} = \\overline{A} + \\overline{B} \\; ; \\; \\overline{A + B} = \\overline{A} \\cdot \\overline{B}$", note: "" }
    ]
  }
];
// END_FORMULAS
