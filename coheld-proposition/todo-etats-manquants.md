# À faire : états du produit absents de la maquette

Source : comparaison du vrai produit (goythom/coheld, main e9ac384) avec la maquette.
Méthode : même audit /20 que les autres pages (seuil 17, aucun critère à 0).

## Lot 1 — E-mails
- [x] 1. mail-account-exists-google-1 — « Vous avez déjà un compte » (compte Google)
- [x] 2. mail-account-exists-password-1 — « Vous avez déjà un compte » (mot de passe)
- [x] 3. mail-guest-invite-1 — invitation d'un invité sur un projet
- [x] 4. mail-billing-1 — e-mail d'abonnement (« Mon abonnement »)

## Lot 2 — Erreurs bloquantes
- [x] 5. login-link-expired-1 — lien expiré ou déjà servi
- [x] 6. login-failed-1 — connexion échouée
- [x] 7. signup-check-1 — vérification anti-robot (chargement, expirée, échec, réessayer)
- [x] 8. project-not-found-1 — projet introuvable ou sans accès
- [x] 9. doc-conflict-1 — conflit de version + lecture/enregistrement impossible
- [x] 10. billing-error-1 + billing-limit-1 — paiement qui ne s'ouvre pas, trop de tentatives, annulé
- [x] 11. import-error-1 — import refusé
- [x] 12. app-crash-1 — « Cette page n'a pas pu s'afficher »

## Lot 3 — États vides
- [x] 13. project-empty-1 · 14. memory-empty-1 · 15. projects-nomatch-1 · 16. search-type-empty-1
- [x] 17. shares-empty-1 · 18. inbox-empty-1 · 19. team-empty-1 · 20. exports-empty-1

## Lot 4 — Petits éléments d'interface
- [ ] 21. chargement · 22. notifications · 23. menu du compte · 24. palette de commandes
- [ ] 25. invitations d'équipe · 26. dialogue « Annuler l'invitation ? » · 27. test Slack/Discord
- [ ] 28–29. journal d'erreurs admin (rempli/vide, indisponible)

## Décisions côté vrai produit (pas dans la maquette)
- Titre raccourci de l'invitation d'équipe : à valider avant report.
- Pas de vraie 404 dans l'app (adresse inconnue → accueil).
