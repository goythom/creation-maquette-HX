# Règles des écrans de l'application Coheld

À lire avant de créer ou de changer un écran `app-*.html`. Méthode et liste de contrôle tirées du kit « The AI App Cleanup Guide » de Revmp (www.revmp.studio), remplies avec les choix de Coheld.

## 1. Le produit
- Ce qu'il fait : il garde la mémoire de travail d'une équipe, la même pour toutes les personnes et tous leurs agents.
- Qui s'en sert : une petite équipe dont chacun travaille avec son propre agent (Claude, ChatGPT Business, Grokbot…).
- Ce qu'on vient y faire : lire ce qu'un agent a écrit, et décider.
- Il doit paraître : calme et net. Jamais : décoré ni bavard.
- Polices : Big Shoulders pour les titres, Overpass pour lire, Overpass Mono pour les noms de fichiers et les phrases à copier.
- Couleur : un seul rouge, « à vous de décider ».

## 2. Avant de dessiner
1. Chercher la pièce qui existe déjà dans `app-systeme.html`. Ne pas en faire une deuxième version.
2. S'il n'y en a pas, proposer une seule pièce nouvelle, et l'ajouter à `app-systeme.html`.
3. Aucune couleur, taille, espace ou arrondi hors de `ds/tokens.css` et `ds/css/typo.css`.
4. Finir la phrase « On vient ici pour… ». S'il faut un « et », il y a peut-être deux écrans.

## 3. Mise en page
- Une seule action forte par écran : rouge pour décider, noire pour le reste. Les autres sont grises, ou de simples liens.
- Espaces : 4, 8, 12, 16, 24, 32, 40, 48, 64 px. Moins d'espace dans un groupe qu'entre deux groupes.
- Environ 65 signes par ligne pour un texte à lire (`--lecture`).
- Pas de boîte dans une boîte. Fond blanc ; le gris clair est réservé à ce qui se touche et aux traits d'attente.

## 4. Texte
- Cinq tailles : 14 pour une mention, 16 pour lire, écrire et agir, 22, titre de feuille, titre d'écran. Trois graisses : 400, 600, 800.
- Jamais sous 14 px. Pour distinguer deux textes de 16 px, on change la graisse ou le gris, pas la taille : l'œil ne voit pas la différence entre 15 et 16.
- Un bouton dit ce qui se passe : « Garder la version 5 », pas « Envoyer ».
- Un état n'a qu'un nom : validé, en cours, à décider, refusé, dépassé.

## 5. Chaque écran a aussi ses autres moments
| Moment | Règle | Exemple |
|---|---|---|
| Vide | ce qui viendra là, et un bouton pour commencer | `app-projet-vide`, `app-sacha-projets` |
| En chargement | la forme de ce qui arrive, à la même place ; ne rien affirmer avant de savoir | `app-chargement-accueil`, `app-chargement-projet` |
| En panne | ce qui se passe, ce qui est sauf, quoi faire | `app-panne-projet` |
| Hors connexion | le texte écrit reste là, « Réessayer » à côté | `app-hors-ligne` |
| Réussi | dit à l'endroit du geste, avec « Annuler » | `app-doc-garde`, `app-doc-valide` |
| Trop plein | noms très longs, soixante textes : rien ne déborde | `app-projet-rempli` |

## 6. Champs
- Une colonne, le nom au-dessus, toujours visible. Ce qui est facultatif le dit.
- Contour visible (`--bord-champ`), texte à 16 px.
- Une adresse mal écrite se dit quand on quitte le champ, jamais pendant qu'on écrit. La phrase est sous le champ et dit quoi faire. Ce qui est écrit reste.

## 7. Téléphone et accès
- 44 px au moins pour ce qui se touche au doigt. Un lien au milieu d'une phrase fait exception.
- Tout se fait au clavier, avec un contour visible. « Réduire les animations » est respecté.
- Contraste : 4,5 pour un texte, 3 pour un contour de champ. Une couleur ne dit jamais rien toute seule : il y a toujours un mot.

## 8. Là où Coheld s'écarte du kit, par choix
- Le kit réserve le rouge au danger. Chez Coheld il veut dire « à vous de décider » ; il sert aussi à effacer pour de bon.
- Le kit écrit les titres en minuscules. Ceux de Coheld sont en capitales étroites : c'est sa signature.
- Le kit propose un bleu, une police du système et un thème sombre. Coheld garde les siens, et n'a pas de thème sombre.

## 9. Avant de dire que c'est fini
- [ ] Une action forte, et on la voit en plissant les yeux
- [ ] Aucune couleur, taille ou pièce ajoutée sans le dire
- [ ] Vide, chargement et panne existent
- [ ] Bon à 375 px et à 1440 px
- [ ] Bon au clavier seul
- [ ] Chaque mot affiché est vrai
