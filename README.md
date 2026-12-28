# Eduflow Pro — Site officiel

Site marketing Next.js du logiciel de gestion scolaire Eduflow Pro, édité par Florynx Labs.

## Démarrage local

```bash
pnpm install
pnpm dev
```

Ouvrir http://localhost:3000.

## Pages

- `/` : présentation et accès aux principales fonctions.
- `/fonctionnalites` : modules de gestion scolaire, financière et pédagogique.
- `/tarifs` : offres indicatives sur devis.
- `/demo` : demande de démonstration.
- `/a-propos` : présentation du produit et de son éditeur.
- `/faq` : questions fréquentes.
- `/contact` : contact commercial.

## SEO

- Métadonnées globales et spécifiques aux pages.
- Données structurées Schema.org pour le logiciel, l'éditeur et la FAQ.
- Sitemap généré par Next.js à `/sitemap.xml`.
- Robots.txt généré par Next.js à `/robots.txt`.
- URLs canoniques basées sur `NEXT_PUBLIC_SITE_URL`.

Avant le déploiement, configurer `NEXT_PUBLIC_SITE_URL` avec le domaine public réellement utilisé. Ne pas conserver localhost en production.

## À finaliser avant production

1. Remplacer les aperçus illustratifs par des captures réelles et validées de l'application.
2. Confirmer les tarifs, limites, modules inclus et modalités commerciales.
3. Connecter la demande de démonstration à un calendrier ou CRM si une réservation persistée est souhaitée.
4. Vérifier l'adresse commerciale utilisée par le formulaire et configurer le canal de contact définitif.
5. Ajouter les mentions légales et la politique de confidentialité adaptées à l'éditeur et au marché visé.
6. Vérifier le domaine, les redirections HTTPS, les balises canoniques et la propriété Search Console.

Les formulaires actuels préparent un email dans l'application de messagerie de l'utilisateur. Ils ne stockent pas les demandes côté serveur. Aucun paiement réel ni créneau de démonstration n'est réservé automatiquement.
