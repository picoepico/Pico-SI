---
filiere: TCT
code: Chaîne d'énergie · 1
title_fr: "Chaîne d'énergie : Alimenter, Distribuer, Convertir & Transmettre"
title_ar: "سلسلة الطاقة : التغذية، التوزيع، التحويل والنقل (Chaîne d'énergie)"
title_en: 'Energy Chain: Supply, Distribute, Convert & Transmit'
desc_fr: "Sources d'énergie (ONE, centrales, piles, solaire, éolien, pneumatique FRL), préactionneurs (relais, contacteurs, distributeurs 2/2 à 5/2), actionneurs (moteurs, vérins, venturi), liaisons mécaniques, schéma cinématique et adaptation de mouvement. Doc : S. Chari."
desc_ar: مصادر الطاقة الكهربائية والهوائية (FRL)، الموزعات والمرحلات، المحركات والرافعات (F = p.S)، الوصلات الميكانيكية (6 درجات حرية)، المخطط الحركي ونقل الحركة. إعداد الأستاذ س. شاري.
desc_en: 'Energy sources (grid, renewables, FRL pneumatics), pre-actuators (relays, contactors, valves), actuators (motors, cylinders F=p·S, venturi), mechanical joints, kinematic diagrams and motion adapters. Doc: S. Chari.'
tags:
  - Chaîne-énergie
pdf_url: https://drive.google.com/file/d/1vMvSfWs5fAqUF8uYWMLVowm9CJrk2x4Z/view?usp=drive_link
video_url: ''
order: 2
---

Fonction Alimenter :
- Réseau électrique ONE : alternatif 50 Hz, 230V monophasé, 400V triphasé. Centrales hydrauliques (Kaplan 2-3m, Francis 30-200m, Pelton >200m), thermiques (charbon, mazout, fioul), nucléaires (uranium 239 : 1g ≈ 22 000 kWh).
- Énergie locale : piles (non rechargeables), accumulateurs/batteries (rechargeables), solaire photovoltaïque, éolienne.
- Énergie pneumatique (~6 bars) : compresseur + réservoir + unité de conditionnement FRL (Filtre, Mano-régulateur, Lubrificateur).
Fonction Distribuer (Préactionneurs TOR) :
- Électriques : Relais électromagnétique (bascule faible courant → fort courant), Contacteur KM (pour moteurs triphasés ; circuit puissance + circuit commande avec auto-alimentation).
- Pneumatiques : Distributeurs à tiroir caractérisés par nb d'orifices / nb de positions et pilotage (monostable avec rappel ressort, ou bistable). Ex : 2/2, 3/2 (vérin simple effet), 4/2 et 5/2 (vérin double effet).
Fonction Convertir (Actionneurs) :
- Moteurs électriques (CC à collecteur/aimants, ou AC asynchrone triphasé) : Pélec = U·I, Pméca = C·ω ; Électroaimant.
- Vérins pneumatiques : simple effet (monostable, ressort), double effet (bistable). Effort F = p·S (F en N, p en Pa, S en m² ; 1 bar = 10⁵ Pa) ; Ppneum = Q·P, Pméca = F·V.
- Générateur de vide (Venturi) pour ventouses.
Fonction Transmettre & Agir :
- Pièce libre : 6 degrés de liberté (Tx, Ty, Tz, Rx, Ry, Rz). Contacts : ponctuel, linéique, surfacique.
- 11 liaisons normalisées : Encastrement (0 ddl), Pivot (1R), Glissière (1T), Hélicoïdale (1T+1R conjuguées), Pivot glissant (1T+1R), Sphérique à doigt (2R), Appui plan (2T+1R), Rotule (3R), Linéaire annulaire (1T+3R), Linéaire rectiligne (2T+2R), Ponctuelle (2T+3R).
- Établissement d'un schéma cinématique (4 étapes) : classes d'équivalence (exclure joints, ressorts, roulements) → identification des liaisons → graphe des liaisons → schéma cinématique minimal.
- Adaptation/Transformation : Engrenages Ns = k·Ne (k = Ze/Zs) ; Poulies-courroies k = Ns/Ne = De/Ds ; Pignon-crémaillère Vs = ω·R (R = m·Z/2).
