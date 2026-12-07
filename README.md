# Portfolio Joan Flatres

Site statique (HTML, CSS, JavaScript), sans framework ni service tiers, hébergé sur GitHub Pages.
Les pages sont générées par un script, mais tu peux modifier les fichiers HTML directement.

## Structure
```
index.html              Accueil : œil, services, projets, parcours, à propos, contact
projet1..4.html         Études de cas
mentions-legales.html   Mentions légales et données personnelles
404.html                Page d'erreur
css/style.css           Feuille de style unique (couleurs et polices en haut du fichier)
js/main.js              Menu, œil animé, visionneuse d'images, formulaire
img/                    Images WebP optimisées
fonts/                  Baumans et Jost (licence OFL, libres pour le web)
docs/                   CV en PDF
```

## Avant la mise en ligne
1. **Formulaire** : créer une clé gratuite sur https://web3forms.com, puis remplacer
   `REMPLACER_PAR_TA_CLE_WEB3FORMS` dans `index.html`. Sans clé, « Envoyer » ouvre la messagerie du visiteur.
   Le formulaire a 3 champs (nom, e-mail, message) ; le sujet du mail est fixé en champ caché.
2. **Textes à valider** (repérés par `À VÉRIFIER`, `À RELIRE`, `À FAIRE` dans le code) :
   ta situation dans l'accueil, la bio « À propos », la vidéo du projet 4.
3. **CV** : le PDF de `docs/` est la version web du CV (sans adresse ni téléphone). Garde le même nom de fichier si tu le remplaces.
4. **Nom de domaine** : après l'achat, remplacer `https://flatresjoan.github.io/Portfolio` par
   `https://joanflatres.fr` dans tous les fichiers, puis Settings → Pages → Custom domain.

## Ajouter un projet
Copier `projet4.html` en `projet5.html`, changer les textes et l'image, puis ajouter une tuile
dans la section `#projets` de `index.html`. Images : une version WebP et une version JPEG (secours pour les anciens navigateurs), 1100 px de large max, moins de 200 Ko,
noms en minuscules sans accents ni espaces.

## Règles à garder
- Chemins relatifs uniquement (`img/…`), jamais `/portfolio/img/…`.
- Pas de `<script>` dans les pages ni d'attribut `style="…"` : la Content-Security-Policy les bloque.
