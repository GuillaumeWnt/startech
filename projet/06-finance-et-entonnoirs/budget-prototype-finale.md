# Budget Prévisionnel du Prototype de Finale — Dispositif Arrière Vélo (`devoir3.txt` point 4)

> Objectif : estimer le budget nécessaire pour fabriquer **1 à 2 prototypes physiques fonctionnels** (feu stop auto IMU 6 axes + clignotants sans fil + télécommande guidon + témoin batterie + boîtier imprimé 3D sur collier tige de selle + pochette amovible + démonstrateur localisation) pour la finale Startech.

## 1. Détail des Postes de Dépenses (Estimations à valider par devis)

| # | Poste / Composant | Catégorie | Qté | Coût unitaire TVAC (€) | Total TVAC (€) | Fournisseur pressenti | Justification technique pour la démo finale |
| :-: | :--- | :--- | :---: | :---: | :---: | :--- | :--- |
| 1 | Microcontrôleurs BLE (`ESP32-C3` / `Seeed XIAO nRF52840` × 2 : arrière + télécommande) | Électronique | 4 | 10,00 | 40,00 | Mouser / DigiKey / Gotronic | Unité arrière + télécommande guidon + 1 jeu de secours |
| 2 | Module IMU 6 axes (`LSM6DSO` / `MPU6050` breakout haute précision) | Capteurs | 2 | 12,00 | 24,00 | Adafruit / SparkFun | Détection de freinage fiable avec filtrage vibrations/pente |
| 3 | LED haute intensité rouge + ambre (matrices / bandeaux WS2812B ou LED puissance + drivers) | Optique | 2 | 15,00 | 30,00 | Gotronic / RS | Visibilité forte du feu stop et des chevrons clignotants |
| 4 | Batteries Li-ion protégées (18650 2500–3000 mAh) + modules charge USB-C BMS + piles CR2032 | Énergie | 2 | 14,00 | 28,00 | NKON / Gotronic | Autonomie démo + affichage 4 LED témoin de charge |
| 5 | Module GNSS + LTE-M / GPS (ex. `SIM7080G` ou module GPS UART + antenne) | Connectivité | 1 | 38,00 | 38,00 | Waveshare / Mouser | Démonstration réelle de la géolocalisation antivol |
| 6 | Prototype PCB (fabrication 5 pièces + composants passifs / connecteurs étanches) | Électronique | 1 | 45,00 | 45,00 | JLCPCB / AISLER | Intégration propre et compacte dans le boîtier |
| 7 | Impression 3D résine / PETG / TPU (boîtier + optique diffuseur + collier inserts tige de selle) | Mécanique | 1 | 40,00 | 40,00 | Labo HENALLUX / filament | Fixation rigide sur tige de selle (Concept B) |
| 8 | Pochette textile zippée compacte + visserie inox / joints toriques étanchéité | Textile / Assemblage | 2 | 18,00 | 36,00 | Decathlon / quincaillerie | Module rangement chambre à air + outils |
| 9 | Imprévus & frais de port (15 %) | Divers | 1 | 42,00 | 42,00 | — | Marge sécurité commandes composants |
| **Total estimé** | | | | | **323,00 €** | | **Budget réaliste pour 1 prototype complet + pièces de secours** |

---

## 2. Délais & Plan B (Gestion des Risques)
- **Délai critique :** fabrication PCB + livraison module GNSS/LTE-M (compter **2 à 3 semaines** → commander dès validation de l'électronique sur breadboard).
- **Plan B démo finale :** si le réseau cellulaire passe mal dans la salle de jury, prévoir un mode démonstration Wi-Fi/BLE local affichant la position temps réel sur la page web (`code/web/`) + la maquette 3D Blender (`code/3d/exports/`).
