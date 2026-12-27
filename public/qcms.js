window.PICO_QCMS = [
  {
    id: "q1",
    tracks: ["2STM", "2SMB", "1STM"],
    topic: "Engrenages",
    q: {
      fr: "Dans un engrenage cylindrique extérieur, Z₁ = 20 et Z₂ = 60. Quel est |r| = N₂/N₁ ?",
      ar: "في مسنن خارجي، <span class='tech-term'>Z₁ = 20</span> و <span class='tech-term'>Z₂ = 60</span>. ما قيمة <span class='tech-term'>|r| = N₂/N₁</span>؟",
      en: "In an external gear pair with Z₁ = 20 and Z₂ = 60, what is |r| = N₂/N₁?"
    },
    opts: ["3", "1/3 (0.333)", "40", "1200"],
    ans: 1,
    explain: {
      fr: "r = Z₁ / Z₂ = 20 / 60 = 1/3 (réducteur de vitesse).",
      ar: "<span class='tech-term'>r = Z₁ / Z₂ = 20 / 60 = 1/3</span> (مخفض للسرعة).",
      en: "r = Z₁ / Z₂ = 1/3."
    }
  },
  {
    id: "q2",
    tracks: ["2STM", "1STM"],
    topic: "Engrenages",
    q: {
      fr: "Deux roues droites à contact extérieur ont m = 2 mm, Z₁ = 20 et Z₂ = 40. Quel est l'entraxe a ?",
      ar: "مسننان خارجيان لهما <span class='tech-term'>m = 2 mm</span>، <span class='tech-term'>Z₁ = 20</span> و <span class='tech-term'>Z₂ = 40</span>. ما هي المسافة بين المحاور <span class='tech-term'>a</span>؟",
      en: "Two external spur gears have m = 2 mm, Z₁ = 20 and Z₂ = 40. What is center distance a?"
    },
    opts: ["30 mm", "60 mm", "120 mm", "20 mm"],
    ans: 1,
    explain: {
      fr: "a = m · (Z₁ + Z₂) / 2 = 2 · (20 + 40) / 2 = 60 mm.",
      ar: "<span class='tech-term'>a = m · (Z₁ + Z₂) / 2 = 60 mm</span>.",
      en: "a = m · (Z₁ + Z₂) / 2 = 60 mm."
    }
  },
  {
    id: "q3",
    tracks: ["2STM"],
    topic: "RdM",
    q: {
      fr: "En traction simple, quelle est la formule de la contrainte normale σ ?",
      ar: "في الشد البسيط، ما هي علاقة الإجهاد العادي <span class='tech-term'>σ</span>؟",
      en: "In uniaxial tension, what is the normal stress formula σ?"
    },
    opts: ["σ = N × S", "σ = N / S", "σ = Mt / (I₀/v)", "σ = Mf / (Igz/v)"],
    ans: 1,
    explain: {
      fr: "σ = N / S (avec N en Newton et S en mm² ⇒ σ en MPa).",
      ar: "<span class='tech-term'>σ = N / S</span> وتعطي النتيجة بـ <span class='tech-term'>MPa</span>.",
      en: "σ = N / S (MPa)."
    }
  },
  {
    id: "q4",
    tracks: ["2STM"],
    topic: "RdM",
    q: {
      fr: "Pour un arbre cylindrique plein de diamètre d en torsion simple, quel est le moment quadratique polaire I₀ ?",
      ar: "بالنسبة لعمود أسطواني مملوء قطره <span class='tech-term'>d</span> في حالة الالتواء، ما هي عبارة <span class='tech-term'>I₀</span>؟",
      en: "For a solid circular shaft of diameter d under torsion, what is the polar moment I₀?"
    },
    opts: ["π · d⁴ / 64", "π · d⁴ / 32", "π · d² / 4", "b · h³ / 12"],
    ans: 1,
    explain: {
      fr: "En torsion (arbre plein) : I₀ = π·d⁴ / 32 (et en flexion : Igz = π·d⁴ / 64).",
      ar: "في الالتواء <span class='tech-term'>I₀ = π·d⁴ / 32</span>، أما في الانحناء <span class='tech-term'>Igz = π·d⁴ / 64</span>.",
      en: "Torsion: I₀ = π·d⁴ / 32 (Bending: Igz = π·d⁴ / 64)."
    }
  },
  {
    id: "q5",
    tracks: ["2STM", "2STE", "2SMB"],
    topic: "GRAFCET",
    q: {
      fr: "Dans un GRAFCET, une transition est franchie lorsque :",
      ar: "في <span class='tech-term'>GRAFCET</span>، يتم عبور الانتقال عندما:",
      en: "In a GRAFCET, a transition fires when:"
    },
    opts: [
      "La réceptivité associée est vraie uniquement",
      "L'étape amont est active uniquement",
      "Toutes les étapes amont sont actives ET la réceptivité associée est vraie",
      "L'étape aval est déjà active"
    ],
    ans: 2,
    explain: {
      fr: "Règle 2 : Validation (étapes amont actives) + Réceptivité vraie.",
      ar: "القاعدة الثانية: جميع المراحل السابقة نشطة وشرط الاستقبال صحيح.",
      en: "Rule 2: Preceding steps active AND receptivity true."
    }
  },
  {
    id: "q6",
    tracks: ["2STE", "1STE"],
    topic: "Électrique",
    q: {
      fr: "Un moteur asynchrone triphasé (f = 50 Hz) a p = 2 paires de pôles. Quelle est sa vitesse de synchronisme ns ?",
      ar: "محرك غير متزامن ثلاثي الطور (<span class='tech-term'>f = 50 Hz</span>) له زوجا أقطاب <span class='tech-term'>p = 2</span>. ما هي سرعة التزامن <span class='tech-term'>ns</span>؟",
      en: "A 3-phase induction motor (f = 50 Hz) has p = 2 pole pairs. What is synchronous speed ns?"
    },
    opts: ["3000 tr/min", "1500 tr/min", "1000 tr/min", "750 tr/min"],
    ans: 1,
    explain: {
      fr: "ns = 60 · f / p = (60 × 50) / 2 = 1500 tr/min.",
      ar: "<span class='tech-term'>ns = 60 · f / p = 3000 / 2 = 1500 tr/min</span>.",
      en: "ns = 60 · f / p = 1500 rpm."
    }
  },
  {
    id: "q7",
    tracks: ["2STE", "1STE"],
    topic: "Électrique",
    q: {
      fr: "Quelle est la formule de la puissance active P d'un récepteur triphasé équilibré (U tension composée) ?",
      ar: "ما هي علاقة القدرة الفعلية <span class='tech-term'>P</span> لمستقبل ثلاثي الطور متوازن؟",
      en: "What is the active power formula P of a balanced 3-phase load (line voltage U)?"
    },
    opts: ["P = U · I · cos(φ)", "P = √3 · U · I · cos(φ)", "P = 3 · U · I", "P = √3 · U · I · sin(φ)"],
    ans: 1,
    explain: {
      fr: "En triphasé équilibré : P = √3 · U · I · cos(φ) (en Watts).",
      ar: "<span class='tech-term'>P = √3 · U · I · cos(φ)</span> بالواط.",
      en: "P = √3 · U · I · cos(φ)."
    }
  },
  {
    id: "q8",
    tracks: ["2STE", "2SMB"],
    topic: "Chaîne d'info",
    q: {
      fr: "Combien de valeurs différentes peut coder un Convertisseur Analogique-Numérique (CAN) de 8 bits ?",
      ar: "كم عدد القيم المختلفة التي يرمزها محول <span class='tech-term'>CAN</span> ذو <span class='tech-term'>8 bits</span>؟",
      en: "How many distinct levels can an 8-bit ADC encode?"
    },
    opts: ["64", "128", "256", "512"],
    ans: 2,
    explain: {
      fr: "Nombre de combinaisons = 2⁸ = 256 valeurs (de 0 à 255).",
      ar: "عدد القيم = <span class='tech-term'>2⁸ = 256</span> (من 0 إلى 255).",
      en: "2⁸ = 256 levels (0 to 255)."
    }
  },
  {
    id: "q9",
    tracks: ["1STM", "1STE", "TCT"],
    topic: "Mécanique",
    q: {
      fr: "Combien de degrés de liberté autorise une liaison pivot parfaite ?",
      ar: "كم درجة حرية تسمح بها الوصلة المحورية الكاملة (<span class='tech-term'>Liaison pivot</span>)؟",
      en: "How many degrees of freedom does an ideal revolute (pivot) joint allow?"
    },
    opts: ["0", "1 (1 rotation)", "2 (1 rotation + 1 translation)", "3"],
    ans: 1,
    explain: {
      fr: "La liaison pivot autorise uniquement 1 rotation autour de son axe (0 translation).",
      ar: "تسمح بدوران واحد فقط حول محورها (<span class='tech-term'>1 rotation</span>).",
      en: "1 degree of freedom (1 rotation around its axis)."
    }
  },
  {
    id: "q10",
    tracks: ["2SMB", "1STE", "TCT"],
    topic: "Chaîne d'info",
    q: {
      fr: "Quel est l'équivalent décimal du nombre binaire (1010)₂ ?",
      ar: "ما هي القيمة العشرية للعدد الثنائي <span class='tech-term'>(1010)₂</span>؟",
      en: "What is the decimal value of binary (1010)₂?"
    },
    opts: ["8", "10", "12", "14"],
    ans: 1,
    explain: {
      fr: "(1010)₂ = 1×2³ + 0×2² + 1×2¹ + 0×2⁰ = 8 + 2 = 10.",
      ar: "<span class='tech-term'>8 + 0 + 2 + 0 = 10</span>.",
      en: "8 + 2 = 10."
    }
  },
  {
    id: "q11",
    tracks: ["TCT", "1STE"],
    topic: "Chaîne d'info",
    q: {
      fr: "Quel est l'ordre exact des fonctions génériques dans une chaîne d'information ?",
      ar: "ما هو الترتيب الصحيح للوظائف في سلسلة المعلومات (<span class='tech-term'>Chaîne d'information</span>)؟",
      en: "What is the correct order of functions in an information chain?"
    },
    opts: [
      "Traiter → Acquérir → Communiquer",
      "Acquérir → Traiter → Communiquer",
      "Alimenter → Distribuer → Convertir",
      "Communiquer → Traiter → Acquérir"
    ],
    ans: 1,
    explain: {
      fr: "Chaîne d'information : Acquérir (capteurs) → Traiter (API/µC) → Communiquer.",
      ar: "سلسلة المعلومات: <span class='tech-term'>Acquérir → Traiter → Communiquer</span>.",
      en: "Acquire → Process → Communicate."
    }
  }
];
// END_QCMS
