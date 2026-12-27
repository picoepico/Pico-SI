window.PICO_FORMULAS = [
  {
    cat: "gears",
    title: { fr: "Engrenages & Transmission", ar: "المسننات ونقل القدرة (<span class='tech-term'>Engrenages</span>)", en: "Gears & Transmission" },
    items: [
      { label: { fr: "Rapport simple (1 menante → 2 menée)", ar: "نسبة النقل البسيطة", en: "Simple gear ratio" }, eq: "r = ω₂/ω₁ = N₂/N₁ = ± Z₁/Z₂", note: "- ext / + int" },
      { label: { fr: "Train d'engrenages (k contacts ext.)", ar: "سلسلة مسننات بسيطة", en: "Compound gear train" }, eq: "r = (-1)^k · (∏ Z_menantes / ∏ Z_menées)", note: "" },
      { label: { fr: "Train épicycloïdal (Willis)", ar: "علاقة <span class='tech-term'>Willis</span>", en: "Planetary train (Willis)" }, eq: "(ω_S - ω_PS) / (ω_E - ω_PS) = (-1)^k · (∏ Z_men / ∏ Z_menées)", note: "PS: porte-satellite" },
      { label: { fr: "Roue et vis sans fin", ar: "البرغي والعجلة", en: "Worm gear" }, eq: "|r| = Z_vis / Z_roue", note: "Z_vis = nb filets" },
      { label: { fr: "Denture droite : pas & hauteur", ar: "خطوة وعلو السن", en: "Pitch & tooth height" }, eq: "p = π·m ; d = m·Z ; ha = m ; hf = 1,25m ; h = 2,25m", note: "" },
      { label: { fr: "Diamètres de tête et de pied", ar: "قطر الرأس والقاع", en: "Tip & root diameters" }, eq: "da = m·(Z + 2) ; df = m·(Z - 2,5)", note: "" },
      { label: { fr: "Entraxe (denture droite)", ar: "المسافة بين المحاور", en: "Center distance" }, eq: "a = m · (Z₁ ± Z₂) / 2", note: "+ ext / - int" },
      { label: { fr: "Denture hélicoïdale", ar: "المسنن الحلزوني", en: "Helical gear" }, eq: "mt = mn / cos(β) ; d = mt · Z", note: "" },
      { label: { fr: "Pignon-crémaillère / Poulie", ar: "تحويل الدوران ↔ الإزاحة", en: "Rack & pinion / Belt" }, eq: "V = ω · R = ω · d / 2", note: "m/s" },
      { label: { fr: "Système vis-écrou", ar: "نظام برغي-صامولة", en: "Lead screw" }, eq: "V = p · N / 60  (Δx = p · n_tours)", note: "" }
    ]
  },
  {
    cat: "dyn",
    title: { fr: "Énergétique, Cinématique & Dynamique", ar: "القدرة، الحركية والديناميك (<span class='tech-term'>PFD</span>)", en: "Power, Kinematics & Dynamics" },
    items: [
      { label: { fr: "Vitesse angulaire", ar: "السرعة الزاوية", en: "Angular velocity" }, eq: "ω = 2π·N / 60 = π·N / 30", note: "rad/s (N en tr/min)" },
      { label: { fr: "Puissance mécanique", ar: "القدرة الميكانيكية", en: "Mechanical power" }, eq: "P = C · ω  (rot.)  |  P = F · V  (trans.)", note: "Watts (W)" },
      { label: { fr: "Rendement & couple de sortie", ar: "المردودية والعزم", en: "Efficiency & output torque" }, eq: "η = Pu / Pa  ;  Cs = η · Ce / |r|", note: "η = η₁·η₂..." },
      { label: { fr: "Efforts sur denture droite", ar: "القوى على السن", en: "Gear tooth forces" }, eq: "Ft = 2·C / d = C / R  ;  Fr = Ft · tan(α)", note: "α = 20°, d en m" },
      { label: { fr: "Embrayage / Frein à disque", ar: "عزم القابض / الفرملة", en: "Clutch / Brake torque" }, eq: "C = n · f · F · Rm", note: "n = nb surfaces" },
      { label: { fr: "PFD en translation", ar: "المبدأ الأساسي للديناميك (إزاحة)", en: "Newton's 2nd law (trans.)" }, eq: "∑ F_ext = m · a", note: "" },
      { label: { fr: "PFD en rotation (axe fixe)", ar: "المبدأ الأساسي للديناميك (دوران)", en: "Euler's law (rotation)" }, eq: "∑ M_Δ(F_ext) = J_Δ · θ''", note: "J en kg·m²" },
      { label: { fr: "Moment d'inertie (cylindre plein)", ar: "عزم القصور (أسطوانة)", en: "Inertia (solid cylinder)" }, eq: "J = ½ · m · R²", note: "" },
      { label: { fr: "Énergie cinétique", ar: "الطاقة الحركية", en: "Kinetic energy" }, eq: "Ec = ½·m·V² (trans.) ; Ec = ½·J·ω² (rot.)", note: "Joules (J)" }
    ]
  },
  {
    cat: "rdm",
    title: { fr: "Résistance des Matériaux (RdM)", ar: "مقاومة المواد (<span class='tech-term'>RdM</span>)", en: "Mechanics of Materials (RdM)" },
    items: [
      { label: { fr: "Traction / Compression simple", ar: "الشد والانضغاط البسيط", en: "Simple tension / compression" }, eq: "σ = N / S ≤ Rpe   (Rpe = Re / s)", note: "N en N, S en mm² → MPa" },
      { label: { fr: "Loi de Hooke & allongement", ar: "قانون هوك والاستطالة", en: "Hooke's law & elongation" }, eq: "σ = E · ε  ;  ΔL = (N · L) / (E · S)", note: "E: module d'Young" },
      { label: { fr: "Cisaillement simple", ar: "القص البسيط", en: "Simple shear" }, eq: "τ = T / S ≤ Rpg   (Rpg = Reg / s)", note: "" },
      { label: { fr: "Torsion simple (contrainte)", ar: "الالتواء البسيط (الإجهاد)", en: "Simple torsion (stress)" }, eq: "τmax = Mt / (I₀ / v) ≤ Rpg", note: "v = d/2" },
      { label: { fr: "Torsion (angle unitaire θ)", ar: "الالتواء (زاوية الالتواء)", en: "Torsion twist angle" }, eq: "Mt = G · I₀ · θ  ;  α = θ · L", note: "θ en rad/mm" },
      { label: { fr: "Moment quadratique polaire I₀", ar: "عزم القصور القطبي", en: "Polar moment of inertia" }, eq: "Plein: I₀ = π·d⁴/32 | Creux: π·(D⁴-d⁴)/32", note: "" },
      { label: { fr: "Flexion simple (contrainte)", ar: "الانحناء البسيط", en: "Simple bending" }, eq: "σmax = |Mfmax| / (Igz / v) ≤ Rpe", note: "" },
      { label: { fr: "Moment quadratique Igz", ar: "عزم القصور <span class='tech-term'>Igz</span>", en: "Second moment Igz" }, eq: "Cercle: π·d⁴/64 | Rect.: b·h³/12", note: "" }
    ]
  },
  {
    cat: "elec",
    title: { fr: "Électricité & Moteurs (STE / TCT)", ar: "الكهرباء والمحركات (<span class='tech-term'>STE / TCT</span>)", en: "Electricity & Motors" },
    items: [
      { label: { fr: "Loi d'Ohm & puissance CC", ar: "قانون أوم والقدرة المستمرة", en: "Ohm's law & DC power" }, eq: "U = R · I  ;  P = U · I", note: "" },
      { label: { fr: "Moteur à courant continu (MCC)", ar: "محرك التيار المستمر", en: "DC Motor" }, eq: "E = U - R·I ; E = k·Φ·ω ; Cem = k·Φ·I", note: "" },
      { label: { fr: "Monophasé / Triphasé équilibré", ar: "القدرة المتناوبة (أحادي/ثلاثي)", en: "AC Single / 3-Phase power" }, eq: "Mono: P = U·I·cosφ | Tri: P = √3·U·I·cosφ", note: "Watts (W)" },
      { label: { fr: "Moteur asynchrone triphasé", ar: "المحرك اللاتزامني ثلاثي الطور", en: "3-Phase induction motor" }, eq: "ns = 60·f / p  ;  g = (ns - n) / ns", note: "p = nb paires pôles" },
      { label: { fr: "Hacheur série (rapport cyclique α)", ar: "المقطع (<span class='tech-term'>Hacheur</span>)", en: "DC Chopper" }, eq: "Umoy = α · Ualim  (α = ton / T)", note: "0 ≤ α ≤ 1" }
    ]
  },
  {
    cat: "info",
    title: { fr: "Chaîne d'information & Logique", ar: "سلسلة المعلومات والمنطق", en: "Information Chain & Logic" },
    items: [
      { label: { fr: "CAN (n bits) : quantum q", ar: "محول <span class='tech-term'>CAN</span>", en: "ADC (n-bit) resolution" }, eq: "q = Umax / (2ⁿ - 1)  [ou Uref / 2ⁿ]", note: "N₁₀ = Ent(Ue / q)" },
      { label: { fr: "Pont diviseur de tension", ar: "مقسم التوتر", en: "Voltage divider" }, eq: "Us = Ue · R₂ / (R₁ + R₂)", note: "" },
      { label: { fr: "AO idéal (régime linéaire)", ar: "المضخم العملياتي المثالي", en: "Ideal Op-Amp (linear)" }, eq: "V⁺ = V⁻  ;  i⁺ = i⁻ = 0", note: "Contre-réaction nég." },
      { label: { fr: "Théorèmes de De Morgan", ar: "مبرهنة <span class='tech-term'>De Morgan</span>", en: "De Morgan's laws" }, eq: "not(A · B) = not(A) + not(B) ; not(A + B) = not(A) · not(B)", note: "" }
    ]
  }
];
// END_FORMULAS
