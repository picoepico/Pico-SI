---
filiere: 2STM
code: Alimenter · Physique
title_fr: 'Alimenter en énergie : Mécanique des fluides'
title_ar: 'التغذية بالطاقة : ميكانيك الموائع (Mécanique des fluides)'
title_en: 'Energy Supply: Fluid Mechanics'
desc_fr: "Statique des fluides (Pascal, Archimède), nombre de Reynolds, débit massique et volumique, théorème d'Euler, équation de Bernoulli et pertes de charge. Doc : Prof. Ezzahraoui."
desc_ar: سكونية الموائع (Pascal, Archimède)، عدد Reynolds، الصبيب، معادلة Bernoulli وضياع الشحنة. إعداد الأستاذ الزهراوي
desc_en: "Fluid statics (Pascal, Archimedes), Reynolds number, mass/volume flow rate, Euler's theorem, Bernoulli's equation and head losses. Doc: Prof. Ezzahraoui."
tags:
  - Alimenter
pdf_url: https://drive.google.com/file/d/16-ODQ0M2DsuzqffduaSkkuMRD8lJhXA-/view?usp=drive_link
video_url: ''
order: 1
---

Fluide parfait (pas de frottement/viscosité) vs fluide réel (visqueux).
Fluide incompressible : ρ = cte ; ΔV/V = -χθ·ΔP (eau χθ = 5·10⁻¹⁰ m²/N, mercure 3·10⁻¹¹ ; 1 bar = 10⁵ Pa = 0,1 N/mm² ; 1 MPa = 1 N/mm²). Pression P = F/S = dF/dS (Px = Py = Pz).
Hydrostatique : ΔP = PB - PA = ρ·g·(hA - hB). P_eff = P_abs - P_atm. Vases communicants : h1/h2 = ρ2/ρ1.
Théorème de Pascal : F1/F2 = d1²/d2² et h1/h2 = d2²/d1² (Wmoteur = F1·h1 = Wrécepteur).
Archimède : poussée R = poids du fluide déplacé (R > P monte, R = P flotte, R < P descend) ; ρ_eau = 1 kg/dm³ = 1000 kg/m³ ; ρ_air = 1,293 kg/m³.
Cinématique : Nombre de Reynolds Re = C·d / ν (ν en m²/s ; 1 Stokes = 10⁻⁴ m²/s ; μ = ν·ρ en Pa·s ou PI ; conduite non circulaire d = 4A/Ci). Régimes : Re ≤ 2300 laminaire ; Re ≥ 3000 turbulent ; 2300 < Re < 3000 intermédiaire/instable.
Débits : massique qm = ρ·S·C (kg/s) ; volumique qv = S·C = cte (m³/s) ; continuité S1·C1 = S2·C2.
Euler : ∑Fext = qm·(C2 - C1) = S2(P - Patm).
Bernoulli sans pertes : ΔW1-2 = (P2-P1)/ρ + (C2²-C1²)/2 + g(z2-z1) ; Pn = W1-2·qm (1 ch = 736 W). ΔW > 0 pompe ; ΔW < 0 turbine.
Pertes de charge (J1-2 = Jr + Js < 0) : régulières Jr = λ·C²·L/(2d) (laminaire λ = 64/Re ; turbulent lisse λ = 0,316/Re^0,25 ; rugueux λ = 0,79√(ε/d)) ; singulières Js = ε·C²/2. Rendement : pompe η = Pn/Pa, turbine η = Pu/Pn, Phyd = qv·ΔP.
