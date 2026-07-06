# Chat

_Started 2026-07-06 07:37 UTC_

---

## User

Crée le design d'un dashboard de vie personnel, usage quotidien, mobile-first mais responsive desktop.

IDENTITÉ VISUELLE
Chaleureux, organique, qui donne envie d'ouvrir l'app le matin. À l'opposé d'un dashboard corporate froid ou d'une console tech austère. Pense : lumière douce, tons terreux/crème/ambre ou pastel profond (pas de blanc clinique, pas de bleu corporate), typographie humaine (serif ou sans-serif arrondie pour les titres, pas de mono/tech font), micro-interactions douces (fade, spring, jamais de glitch/neon). Coins arrondis généreux, espaces respirés, ombres douces plutôt que borders dures. L'objectif émotionnel : "safe space" personnel, pas "outil de productivité corporate".

STRUCTURE

1. Calendrier (hub central)
Vue semaine/mois, c'est le point d'ancrage de toute l'app. Les autres sections y injectent des events (entraînements, deadlines pro, habitudes du jour).

2. Entraînement triathlon
Synchronisé au calendrier : chaque séance planifiée (nage/vélo/course) apparaît comme event calendrier avec un tag distinct. Vue dédiée avec charge d'entraînement de la semaine, répartition par discipline, séance du jour mise en avant.

3. Habitudes / tracking quotidien
Liste d'habitudes avec streak visuel (compteur de jours consécutifs), check quotidien en un tap, vue rétrospective (mois écoulé en grille façon heatmap).

4. Métriques santé
Connectable à Whoop (récupération, sommeil, HRV) et Dexcom G6 (glycémie). Prévois un état "non connecté" avec CTA de connexion, et un état connecté avec courbes/résumés du jour. Pas besoin d'intégration réelle, juste l'UI avec données mockées réalistes.

5. Finances perso
Vue budget mensuel, dépenses par catégorie, solde restant. Simple, pas un outil comptable complexe.

6. Projets pro (Protiviti)
Liste de missions/projets en cours avec deadlines, qui remontent aussi dans le calendrier. Statut par projet (en cours / bloqué / terminé).

7. Notes rapides / brain dump
Zone de capture libre, accessible en un tap depuis n'importe où dans l'app, liste chronologique des notes.

NAVIGATION
Le calendrier est l'écran d'accueil. Les 6 autres sections sont accessibles via une nav (bottom tab mobile / sidebar desktop). Prévois une home alternative en dashboard résumé (widgets de chaque section) si plus pertinent, à toi de juger.

LIVRABLE
Maquette interactive complète (pas juste un écran), navigation fonctionnelle entre les sections, données mockées cohérentes et réalistes (pas de "Lorem Ipsum" ou "Item 1/2/3").

## Assistant

_[tool: read_skill_prompt]_

_[tool: update_todos]_

_[tool: dc_write]_

_[tool: dc_write]_

_[tool: set_project_title]_

_[tool: ready_for_verification]_

Maquette « Cadence » livrée : agenda semaine/mois en accueil, entraînement triathlon, habitudes avec streaks et heatmap, santé (Whoop connecté, Dexcom avec état non connecté + CTA), finances, projets Protiviti et brain dump avec note rapide accessible partout (bouton flottant). Bottom tabs en mobile, sidebar en desktop. Aucun tiret cadratin dans l'interface.

Dans les réglages (Tweaks) : unité de glycémie, Dexcom connecté par défaut, vue calendrier par défaut.

