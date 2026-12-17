# Olite — maquette en code

Maquette HTML/CSS de la refonte d'olitehub.com, palette **Encre**. Aucune dépendance : ouvrir `accueil.html` dans un navigateur.

## Fichiers
| Fichier | Contenu |
|---|---|
| `accueil.html` | Accueil : recherche, appels qui ferment bientôt, deux entrées (ONG / partenaires) |
| `repertoire.html` | Répertoire : filtres, résultats, sélection et comparaison |
| `fiche.html` | Fiche d'une ONG |
| `revendiquer.html` | Revendication en 4 écrans (`#choisir`, `#compte`, `#preuve`, `#envoye`) |
| `espace.html` | Mon espace : complétude, messages |
| `opportunites.html`, `appel.html` | Liste des appels, détail d'un appel |
| `etats.html` | **Référence des états** : couleurs, survol, clavier, désactivé |
| `olite.css`, `parcours.css` | Styles communs, styles des parcours (fiche, revendication) |
| `olite.js` | Icônes (bibliothèque SVG intégrée), apparition au défilement, compteurs. Sans dépendance |

## Principes de style
- **Une couleur, un rôle** (voir `etats.html`). Brique `#A03A22` : échéance de 7 jours ou moins seulement. Vert `#1F6B4A` : « fait » seulement.
- **Aucun arrondi.** Le CSS impose `border-radius:0` partout, sauf le point des boutons radio.
- Police Plus Jakarta Sans, texte 15 px, titre principal 42 px (28 px sur mobile), cibles tactiles de 44 px minimum.
- Un seul point de rupture : 800 px.
- Contrastes vérifiés WCAG 2.1 AA (texte 18,4:1 ; gris 5,9:1 ; bordure de champ 3,7:1).

## Survols et clavier
Durée commune 0,2 s. Boutons : montée de 2 px et ombre. Cartes : contour encre et montée de 3 px. Liens : trait 1 → 2 px. Puces et choix : contour ou fond encre. Au clavier : contour de 2 px (blanc sur fond sombre). `prefers-reduced-motion` coupe les transitions.

## Pour l'intégration
- Les couleurs sont des variables dans `:root` de `olite.css` (`--ink`, `--muted`, `--blush`, `--sand2`, `--clay`, `--line`, `--urgent`, `--green`…).
- `olite.css` est écrit par couches : les blocs en fin de fichier ajustent les premiers. Il est à regrouper en un seul bloc de composants au passage en production.
- Les écrans de revendication s'enchaînent avec `:target` pour la démonstration. En production, ce sont des étapes d'un formulaire.
- Les données sont des exemples tirés du répertoire actuel. Les fiches de test doivent être retirées.

## Mouvement et icônes
- Icônes : trait de 1,75 px, 24 px, définies une fois dans `olite.js` (`icon('nom')`). Les étiquettes de secteur et les titres de blocs reçoivent leur icône automatiquement.
- Effets : apparition au défilement (décalée de 70 ms), compteurs des chiffres clés, aperçu produit qui flotte dans le hero, barres de délai qui se remplissent, en-tête avec ombre au défilement.
- Tout est coupé si le visiteur demande moins de mouvement (`prefers-reduced-motion`). Sans JavaScript, la page reste complète.
