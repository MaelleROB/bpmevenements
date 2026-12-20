# BPM Événements

Site vitrine inspiré du template **Velvet Dark Band Music Portfolio** (Lovable), conçu pour **BPM Événements** — DJ indépendant spécialisé dans les **mariages, anniversaires, cocktails, vins d'honneur et événements d'entreprise** (sans boîte de nuit).

## Structure
- `index.html` — structure principale et navigation fixe
- `styles.css` — thème noir pur (`#000000`), glassmorphisme subtil, grain film SVG, animations Ken Burns & égaliseur waveform 24 barres
- `app.js` — routeur SPA par hash (`#/`, `#/prestations`, `#/formules`, `#/galerie`, `#/disponibilites`, `#/infos`) compatible nativement avec GitHub Pages
- `assets/images/` — sélection de 17 photos réelles optimisées pour le web (**3,68 Mo** au total)
- `.gitignore` — exclut les médias bruts WordPress situés à la racine (`.mov`, `.mp4`, photos haute résolution originales)
- `.github/workflows/pages.yml` — déploiement automatique sur GitHub Pages à chaque `git push` sur `main`

## Personnalisation rapide
- **Email de contact** : modifier `CONTACT_EMAIL` tout en haut de `app.js`.
- **Disponibilités** : modifier le tableau `AGENDA` dans `app.js`.
- **Formules & textes** : modifier `PRESTATIONS`, `FORMULES` et `GALERIE` dans `app.js`.

## Publication temporaire sur GitHub Pages
Une fois Git installé et votre clé SSH configurée sur GitHub :

```powershell
cd C:\General\bpmevenements
git init -b main
git add .gitignore .github README.md index.html styles.css app.js assets/
git commit -m "Initial commit: site BPM Evenements"
git remote add origin git@github.com:MaelleROB/bpmevenements.git
git push -u origin main
```

Puis dans **GitHub → Settings → Pages → Source**, sélectionnez **GitHub Actions** (le workflow `.github/workflows/pages.yml` déploiera automatiquement le site sur `https://maellerob.github.io/bpmevenements/`).
