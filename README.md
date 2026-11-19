# Portfolio d'Esdras

Site d'une seule page en HTML, CSS et JavaScript, sans outil de build. Les scripts sont des modules : il faut le servir en HTTP, pas l'ouvrir en double-clic.

## Lancer en local

Dans ce dossier :

- `npx serve` puis ouvrir l'adresse affichée, ou
- `py -m http.server 8000` (Windows) puis http://localhost:8000, ou
- l'extension Live Server de VS Code.

## Où modifier quoi

| Je veux changer | Fichier |
|---|---|
| Un texte du site, en français ou en anglais | `js/i18n.js` |
| Les services, projets, technologies du bandeau, étapes du parcours | `js/data.js` |
| Le CV, GitHub, LinkedIn | `js/data.js` (`cv`, `reseaux`) |
| Couleurs des deux thèmes, espacements | `css/style.css` (variables en haut) |
| Le point de réception du formulaire | `index.html`, attribut `data-endpoint` du formulaire |
| Les en-têtes de sécurité | `vercel.json` |

Chaque texte existe en français et en anglais. Pour en ajouter un, ajoute la même clé dans les deux blocs de `js/i18n.js`.

## Structure

- `index.html` : la page. Un petit script en tête applique le thème et la langue mémorisés avant l'affichage, pour éviter tout clignotement.
- `js/ui.js` : barre de navigation, bouton de thème, choix de langue (partagé avec les mentions légales et la 404).
- `js/main.js` : contenu, avatar, cartes empilées, formulaire.
- `js/marquee.js` : bandeau de technologies. `js/logos.js` : logos simple-icons (licence CC0).
- `js/portrait-engine.js` et `avatar/` : le portrait animé.

## Ajouter une capture de projet

1. Mets l'image optimisée (WebP, 1200 px de large) dans un dossier `img/`.
2. Dans `js/data.js`, renseigne `image` et `alt` pour ce projet, dans les deux langues.

## Brancher le formulaire

1. Crée un formulaire sur Formspree (ou équivalent) et copie son adresse.
2. Mets-la dans `data-endpoint` du formulaire de `index.html`.
3. Si l'adresse n'est pas sur `formspree.io`, ajoute son domaine dans `connect-src` et `form-action` de `vercel.json`. Si tu modifies le petit script de `index.html`, recalcule son empreinte `sha256` dans `script-src`.

Tant que `data-endpoint` est vide, le formulaire ouvre WhatsApp avec le message prêt à partir. Aucune confirmation n'est affichée sans envoi réussi.

## Apres la mise en ligne

Une fois l'adresse du site connue (par exemple `https://mon-site.vercel.app`) :

1. Renomme `sitemap.modele.xml` en `sitemap.xml` et remplace `REMPLACE-PAR-TON-DOMAINE` par l'adresse.
2. Ajoute dans `robots.txt` la ligne `Sitemap: https://ton-adresse/sitemap.xml`.
3. Dans `index.html`, `mentions-legales.html` et `404.html`, mets l'adresse complete dans la balise `og:image` (par exemple `https://ton-adresse/og.jpg`), pour que l'apercu s'affiche sur WhatsApp et les reseaux.
4. Dans les reglages Formspree, ajoute l'adresse aux domaines autorises, puis envoie un message de test.
5. Complete les mentions legales avec ton statut reel.
