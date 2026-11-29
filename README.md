# Hassan Barka Bichara — Portfolio

React + Vite + JavaScript + Lucide. Node.js 20.19+ ou 22.12+ recommandé.

```bash
npm install
npm run dev
```

Ouvrir l’URL affichée dans le terminal. `npm run build` génère `dist/`; `npm run preview` permet de vérifier le build. Sur Vercel : importer le dépôt, preset Vite, commande `npm run build`, sortie `dist`.

## Personnalisation
- `src/data.js` : expériences, projets, compétences, études et liens.
- `src/main.jsx` : sections, traductions, filtres, thème, navigation et GitHub.
- `src/style.css` : design responsive et palette.
- `public/cv.pdf` : CV fourni. Vérifier les coordonnées avant publication (il contient le téléphone et l’adresse mail).

GitHub : requête publique sans jeton, limitée à six dépôts récemment mis à jour. Si l’API échoue (réseau, quota), le lien du profil reste disponible. Aucun serveur requis. Contact par mailto (pas de formulaire ni d’envoi serveur). Les schémas sont des représentations conceptuelles, non des architectures vérifiées. Les projets professionnels ne sont pas liés à des dépôts non vérifiés. Les diplômes et relevés originaux ne sont pas inclus pour préserver la confidentialité. La date de disponibilité est à actualiser manuellement dans main.jsx et le CV.

## Version 2 — Certifications
- `src/data/certifications.js` : dix titres recensés dans la conversation, dates, organismes et catégories ; liste et dates à confirmer sur LinkedIn avant publication.
- `src/components/Certifications.jsx` : cartes bilingues, filtres par domaine et organisme, compteur, réinitialisation.
- Les icônes sont génériques, pas des logos officiels. Les liens ouvrent la section LinkedIn ; aucun identifiant ni lien de validation individuel non vérifié n'est publié.
