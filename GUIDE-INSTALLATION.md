# FARHAN FITNESS — Installer l'application sur ton téléphone Android

La PWA doit être servie en **HTTPS** pour s'installer. Ouvre `index.html` directement depuis les fichiers ne suffit pas.

## Étape 1 — Mettre les fichiers en ligne (gratuit, 5 min)
Choisis une option :
- **Netlify Drop** : va sur app.netlify.com/drop, glisse-dépose le dossier `farhan-fitness` (décompressé). Tu obtiens un lien HTTPS.
- **GitHub Pages** : crée un dépôt, envoie tous les fichiers à la racine, puis Settings > Pages > branche `main`.
- **Cloudflare Pages / Vercel** : importe le dossier, aucun réglage de build.

## Étape 2 — Installer sur Android (Chrome)
1. Ouvre le lien HTTPS dans **Google Chrome** sur ton téléphone.
2. Attends quelques secondes que la page se charge entièrement (mise en cache hors connexion).
3. Menu ⋮ (en haut à droite) > **Installer l'application** (ou « Ajouter à l'écran d'accueil »).
4. Confirme. L'icône FARHAN FITNESS apparaît sur l'écran d'accueil.

## Utilisation
- Fonctionne **hors connexion** après le premier chargement.
- Les données sont enregistrées **sur ton téléphone** (aucun compte). Si tu effaces les données de Chrome ou du site, l'historique sera supprimé.
- Pour mettre à jour : modifie `V` dans `sw.js` (ex. `farhan-fitness-v2`) puis remets les fichiers en ligne.

## Test en local (ordinateur)
Dans le dossier : `python3 -m http.server 8000` puis ouvre http://localhost:8000 (localhost est accepté sans HTTPS).

## Santé
Échauffe-toi toujours. Arrête-toi en cas de douleur ou de malaise. En cas de doute, consulte un professionnel de santé.
