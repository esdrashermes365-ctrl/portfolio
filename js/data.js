/* Contenu des compétences, parcours, services et projets, dans les deux langues.
   Projets : image/alt pour la capture (fichier dans img/), demo et depot pour les liens. Un champ vide n'est pas affiché.
   Rien n'est affiché qui ne soit pas vrai : un projet sans démonstration en ligne le dit. */

export const content = {
  fr: {
    /* Bandeau : [nom, mention]. Mention vide = utilisé ou maîtrisé ; "learning" = en cours d'apprentissage. */
    marquee: [
      ['HTML5', ''], ['CSS3', ''], ['JavaScript', ''], ['React', ''], ['Git', ''], ['GitHub', ''], ['Vercel', ''], ['Render', ''],
      ['PHP', ''], ['Laravel', ''], ['Python', ''], ['Node.js', ''], ['MySQL', ''],
      ['TypeScript', 'learning'], ['Next.js', 'learning'], ['Supabase', 'learning'],
    ],
    timeline: [
      ['Formation', 'Génie logiciel à l’EIG Bénin, actuellement en troisième année.'],
      ['Pratique', 'Environ un an de React : composants, Hooks, React Router, appels d’API. HTML, CSS et JavaScript pour les sites plus simples, Laravel ou Node.js quand il faut un serveur.'],
      ['Projets', 'Mes premiers sites en HTML et CSS (Latitude 6, Lucide), un générateur de devis en JavaScript (DevisFacile), puis les cinq projets présentés plus bas.'],
      ['Suite', 'Apprendre TypeScript puis Next.js, et prendre mes premières missions en freelance.'],
    ],
    services: [
      { nom: 'Développement web', pos: 'Applications et plateformes web sur mesure.', pb: 'Vous avez un besoin précis (commandes, suivi, comptes clients) qu’un site classique ne couvre pas.', contenu: 'Une application web : interface en React, reliée à un serveur en PHP, Laravel, Python ou Node.js quand le projet le demande.', valeur: 'Un outil qui suit votre façon de travailler, au lieu de vous la faire changer.', cta: 'Parler de mon application', sujet: 'Application web sur mesure' },
      { nom: 'Création de site web', pos: 'Une présence professionnelle en ligne.', pb: 'Vos clients vous cherchent sur Internet et ne vous trouvent pas, ou tombent sur une page illisible sur téléphone.', contenu: 'Un site vitrine ou une page unique, adapté au téléphone, mis en ligne, avec formulaire de contact et lien WhatsApp.', valeur: 'On comprend votre activité en quelques secondes et on peut vous écrire tout de suite.', cta: 'Demander un site', sujet: 'Création de site web' },
      { nom: 'Refonte web', pos: 'Moderniser un site existant.', pb: 'Votre site existe, mais il paraît daté, charge lentement ou se lit mal sur téléphone.', contenu: 'Reprise du design et du code côté interface, en gardant vos contenus.', valeur: 'Un site plus clair et plus rapide à utiliser, sans repartir de zéro.', cta: 'Faire revoir mon site', sujet: 'Refonte de site web' },
      { nom: 'E-commerce', pos: 'Une boutique en ligne et ses fonctions de vente.', pb: 'Vous vendez par messages et appels, et chaque commande se note à la main.', contenu: 'Catalogue, panier et commande en ligne, en PHP et MySQL ou en React selon le projet. Le paiement en ligne se discute au cas par cas.', valeur: 'Vos clients commandent sans vous écrire à chaque fois.', cta: 'Parler de ma boutique', sujet: 'Boutique en ligne' },
      { nom: 'Intégration UI/UX', pos: 'De la maquette à l’interface qui fonctionne.', pb: 'Vous avez une maquette et personne pour la transformer en vrai site.', contenu: 'Intégration fidèle en HTML, CSS, JavaScript ou React, sur tous les écrans, avec des composants réutilisables.', valeur: 'Le site final ressemble à la maquette, sur téléphone comme sur ordinateur.', cta: 'Envoyer ma maquette', sujet: 'Intégration de maquette' },
      { nom: 'Maintenance', pos: 'Corriger et faire évoluer une solution web existante.', pb: 'Votre site a un bug, une page à changer ou une fonction à ajouter, et personne pour s’en occuper.', contenu: 'Corrections, petites évolutions et améliorations d’un site ou d’une application existants côté interface.', valeur: 'Votre site reste à jour sans tout refaire.', cta: 'Décrire mon besoin', sujet: 'Maintenance de site' },
    ],
    projects: [
      { nom: 'Braise', statut: 'Projet de démonstration', resume: 'Site d’un restaurant fictif à Cotonou (grill contemporain) : menu, panier et commande en ligne. Construit pour le portfolio, ce n’est pas un établissement réel.', role: 'Développement du site', technos: ['React 18', 'React Router', 'Context API', 'Vite', 'CSS'], decisions: ['Panier géré avec le Context API, sans bibliothèque d’état', 'Navigation avec React Router'], limites: 'Pas de back-end : les commandes ne sont pas enregistrées.', image: '', alt: '', demo: 'https://braise-restaurant-bay.vercel.app', depot: '' },
      { nom: 'MaBoutique.bj', statut: 'Projet universitaire, en cours', resume: 'Boutique en ligne en PHP et MySQL, à sécuriser avec la cryptographie.', role: 'Sécurisation du code existant', technos: ['PHP', 'MySQL'], decisions: ['Chiffrement des numéros de téléphone', 'Signature des ventes effectuées', 'Correction des requêtes SQL et configuration dans un fichier .env'], limites: 'Chiffrement et signature en cours d’implémentation.', image: '', alt: '', demo: '', depot: '' },
      { nom: 'Special Panini', statut: 'Démonstration front-end', resume: 'Site du restaurant Spécial Panini à Cotonou : accueil, menu, fiche produit, panier, commande, confirmation et suivi de commande.', role: 'Design et développement du site', technos: ['HTML', 'CSS', 'JavaScript'], decisions: ['Parcours de commande complet côté interface', 'Testé sur six largeurs d’écran, de 360 à 1440 px'], limites: 'Pas de back-end ni de vrai paiement. Prix, adresse et horaires sont provisoires, le numéro de commande et le suivi sont fictifs.', image: '', alt: '', demo: 'https://special-panini.vercel.app', depot: '' },
      { nom: 'Novatask', statut: 'En cours de développement', resume: 'Application web de gestion de tâches et de productivité : tâches, calendrier, projets, habitudes, minuteur Pomodoro et statistiques. Installable comme une application (PWA).', role: 'Conception et développement', technos: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Supabase'], decisions: ['Connexion par e-mail et mot de passe', 'Développement par phases, chacune validée avant la suivante'], limites: 'Projet en cours : toutes les fonctions ne sont pas encore disponibles.', image: '', alt: '', demo: '', depot: '' },
      { nom: 'Revealskin', statut: 'Projet de démonstration', resume: 'Landing page et boutique d’une place de marché de créateurs de vidéos courtes. L’accueil présente un carrousel courbe de cartes vidéo que l’on fait glisser.', role: 'Design et développement du site', technos: ['HTML', 'CSS', 'JavaScript'], decisions: ['Carrousel déplaçable avec inertie', 'Panier et favoris gardés dans le navigateur (localStorage)'], limites: 'La commande est simulée : aucun paiement réel.', image: '', alt: '', demo: 'https://revealskin.vercel.app', depot: '' },
    ],
  },
  en: {
    marquee: [
      ['HTML5', ''], ['CSS3', ''], ['JavaScript', ''], ['React', ''], ['Git', ''], ['GitHub', ''], ['Vercel', ''], ['Render', ''],
      ['PHP', ''], ['Laravel', ''], ['Python', ''], ['Node.js', ''], ['MySQL', ''],
      ['TypeScript', 'learning'], ['Next.js', 'learning'], ['Supabase', 'learning'],
    ],
    timeline: [
      ['Education', 'Software engineering at EIG Bénin, currently in my third year.'],
      ['Practice', 'About a year of React: components, Hooks, React Router, API calls. HTML, CSS and JavaScript for simpler sites, Laravel or Node.js when a server is needed.'],
      ['Projects', 'My first HTML and CSS sites (Latitude 6, Lucide), a quote generator in JavaScript (DevisFacile), then the five projects shown below.'],
      ['Next', 'Learn TypeScript then Next.js, and take my first freelance missions.'],
    ],
    services: [
      { nom: 'Web development', pos: 'Custom web applications and platforms.', pb: 'You have a precise need (orders, tracking, customer accounts) that a standard website does not cover.', contenu: 'A web application: a React interface connected to a server in PHP, Laravel, Python or Node.js when the project requires it.', valeur: 'A tool that follows the way you work, instead of making you change it.', cta: 'Discuss my application', sujet: 'Custom web application' },
      { nom: 'Website creation', pos: 'A professional presence online.', pb: 'Your customers look for you online and cannot find you, or land on a page that is unreadable on a phone.', contenu: 'A business website or a single page, made for phones, put online, with a contact form and a WhatsApp link.', valeur: 'People understand what you do in seconds and can write to you right away.', cta: 'Request a website', sujet: 'Website creation' },
      { nom: 'Website redesign', pos: 'Modernise an existing website.', pb: 'Your site exists, but it looks dated, loads slowly or reads badly on a phone.', contenu: 'A rework of the design and of the interface code, keeping your content.', valeur: 'A clearer, faster site to use, without starting from scratch.', cta: 'Get my site redone', sujet: 'Website redesign' },
      { nom: 'E-commerce', pos: 'An online shop and its selling features.', pb: 'You sell through messages and calls, and every order is written down by hand.', contenu: 'Catalogue, cart and online ordering, in PHP and MySQL or in React depending on the project. Online payment is discussed case by case.', valeur: 'Your customers order without writing to you each time.', cta: 'Discuss my shop', sujet: 'Online shop' },
      { nom: 'UI/UX integration', pos: 'From mockup to a working interface.', pb: 'You have a mockup and nobody to turn it into a real website.', contenu: 'Faithful integration in HTML, CSS, JavaScript or React, on every screen size, with reusable components.', valeur: 'The final site looks like the mockup, on phone and desktop alike.', cta: 'Send my mockup', sujet: 'Mockup integration' },
      { nom: 'Maintenance', pos: 'Fix and evolve an existing web solution.', pb: 'Your site has a bug, a page to change or a feature to add, and nobody to take care of it.', contenu: 'Fixes, small changes and improvements to an existing website or application on the interface side.', valeur: 'Your site stays up to date without being rebuilt.', cta: 'Describe my need', sujet: 'Website maintenance' },
    ],
    projects: [
      { nom: 'Braise', statut: 'Demo project', resume: 'Website of a fictional restaurant in Cotonou (contemporary grill): menu, cart and online ordering. Built for the portfolio, not a real establishment.', role: 'Website development', technos: ['React 18', 'React Router', 'Context API', 'Vite', 'CSS'], decisions: ['Cart handled with the Context API, no state library', 'Navigation with React Router'], limites: 'No back-end: orders are not stored.', image: '', alt: '', demo: 'https://braise-restaurant-bay.vercel.app', depot: '' },
      { nom: 'MaBoutique.bj', statut: 'University project, in progress', resume: 'Online shop in PHP and MySQL, to be secured with cryptography.', role: 'Securing the existing code', technos: ['PHP', 'MySQL'], decisions: ['Encrypting phone numbers', 'Signing completed sales', 'Fixing SQL queries and moving the configuration to a .env file'], limites: 'Encryption and signing are being implemented.', image: '', alt: '', demo: '', depot: '' },
      { nom: 'Special Panini', statut: 'Front-end demo', resume: 'Website of the restaurant Spécial Panini in Cotonou: home, menu, product page, cart, checkout, confirmation and order tracking.', role: 'Design and website development', technos: ['HTML', 'CSS', 'JavaScript'], decisions: ['Complete ordering journey on the interface side', 'Tested on six screen widths, from 360 to 1440 px'], limites: 'No back-end and no real payment. Prices, address and opening hours are provisional, the order number and tracking are fictional.', image: '', alt: '', demo: 'https://special-panini.vercel.app', depot: '' },
      { nom: 'Novatask', statut: 'In development', resume: 'Web application for task management and productivity: tasks, calendar, projects, habits, Pomodoro timer and statistics. Installable like an app (PWA).', role: 'Design and development', technos: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Supabase'], decisions: ['Sign-in with email and password', 'Built in phases, each one approved before the next'], limites: 'Work in progress: not all features are available yet.', image: '', alt: '', demo: '', depot: '' },
      { nom: 'Revealskin', statut: 'Demo project', resume: 'Landing page and shop for a marketplace of short-video creators. The home page shows a curved carousel of video cards that you can drag.', role: 'Design and website development', technos: ['HTML', 'CSS', 'JavaScript'], decisions: ['Draggable carousel with inertia', 'Cart and favourites kept in the browser (localStorage)'], limites: 'Checkout is simulated: no real payment.', image: '', alt: '', demo: 'https://revealskin.vercel.app', depot: '' },
    ],
  },
}

/* Liens professionnels de la section Contact : renseigne l'adresse complète pour afficher l'icône, laisse vide pour la masquer.
   cv : chemin du PDF (ex. 'cv/cv-esdras.pdf'). Le bouton de téléchargement n'apparaît que s'il est renseigné. */
export const reseaux = { github: '', linkedin: '' }
export const cv = ''
