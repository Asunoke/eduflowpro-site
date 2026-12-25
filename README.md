# Ediflow Pro — Site officiel

Site marketing Next.js pour présenter Ediflow Pro, logiciel de gestion scolaire.

## Démarrage local

```bash
pnpm install
pnpm dev
```

Ouvrir http://localhost:3000.

## Structure

- `src/app` : pages App Router, layout et styles globaux.
- `src/components` : navigation, pied de page, composants marketing.
- `public/product-shots` : captures réelles à ajouter depuis l'application Ediflow Pro.

## À finaliser avant production

1. Remplacer les visuels de démonstration par les captures réelles fournies par l'équipe.
2. Valider les tarifs, limites et modalités commerciales.
3. Connecter la réservation de démo à un calendrier ou CRM.
4. Connecter le paiement à un prestataire (ex. agrégateur mobile money/carte choisi pour le marché cible), avec vérification serveur et webhooks.
5. Renseigner les coordonnées commerciales, mentions légales et politique de confidentialité.

Aucun paiement réel ni réservation persistée n'est activé dans cette version initiale.
