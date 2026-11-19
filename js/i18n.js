/* Tous les textes du site, en français et en anglais. Pour ajouter une langue : copier un bloc et traduire.
   Pour modifier un texte : le changer ici, jamais dans le HTML (le HTML garde le français comme version de secours). */

export const LANGS = ['fr', 'en']

export const dict = {
  fr: {
    'meta.title': 'Esdras Gnanhouele, développeur front-end junior à Cotonou',
    'meta.desc': 'Esdras Gnanhouele, développeur front-end junior à Cotonou : sites vitrines, landing pages et applications React. Projets, compétences et contact.',
    'skip': 'Aller au contenu',
    'nav.label': 'Navigation principale', 'nav.about': 'À propos', 'nav.journey': 'Parcours', 'nav.skills': 'Compétences', 'nav.services': 'Services', 'nav.projects': 'Projets', 'nav.contact': 'Contact',
    'nav.open': 'Ouvrir le menu', 'nav.close': 'Fermer le menu', 'nav.home': 'Esdras, retour en haut de page',
    'lang.label': 'Langue', 'lang.fr': 'Français', 'lang.en': 'English',
    'theme.toLight': 'Passer au thème clair', 'theme.toDark': 'Passer au thème sombre',
    'hero.title': 'Je suis Esdras',
    'hero.tag': 'Je conçois des sites et des applications web clairs et rapides, pour les entreprises qui veulent être trouvées et contactées en ligne.',
    'hero.cta': 'Me contacter', 'hero.cta2': 'Voir mes projets',
    'avatar.alt': 'Portrait animé d’Esdras : la tête et le regard suivent le curseur',
    'about.title': 'À propos',
    'about.p1': 'Je suis Esdras, développeur front-end junior à Cotonou, en troisième année de génie logiciel à l’EIG Bénin. Je développe avec React depuis environ un an, et j’utilise Laravel ou Node.js quand un projet a besoin d’un serveur.',
    'about.p2': 'Je pars d’une maquette ou d’une description, je construis l’interface en React ou en HTML, CSS et JavaScript selon le besoin, puis je la mets en ligne sur Vercel. Je cherche mes premières missions freelance, pour des petites structures qui veulent un site clair et rapide.',
    'journey.title': 'Parcours', 'journey.note': 'Les étapes sont données dans l’ordre, sans dates.',
    'skills.title': 'Compétences', 'skills.learning': 'En apprentissage', 'skills.marquee': 'Technologies utilisées', 'skills.pause': 'Mettre le défilement en pause', 'skills.play': 'Relancer le défilement',
    'services.title': 'Services', 'services.intro': 'Chaque prestation répond à un besoin précis. Dites-moi lequel, je vous réponds avec ce que je peux faire et ce que cela demande.',
    'svc.pb': 'Le besoin', 'svc.what': 'Ce que je fais', 'svc.value': 'Ce que vous y gagnez', 'services.quote': 'Demander un devis', 'services.quote.note': 'Réponse par e-mail ou WhatsApp.',
    'projects.title': 'Projets',
    'projects.intro': 'Cinq réalisations, chacune avec son statut réel et ses technologies.',
    'projects.shot': 'Capture à ajouter', 'projects.noDemo': 'Pas de démonstration en ligne pour l’instant.',
    'projects.demo': 'Voir la démo', 'projects.repo': 'Code sur GitHub', 'projects.newtab': 'nouvel onglet',
    'projects.role': 'Rôle', 'projects.tech': 'Technologies', 'projects.points': 'Points techniques', 'projects.limits': 'Limites',
    'contact.title': 'Contact', 'contact.write': 'Écris-moi', 'contact.cv': 'Télécharger mon CV (PDF)',
    'contact.lead': 'Dis-moi en quelques lignes ce dont tu as besoin et pour quand. Je te réponds par e-mail ou sur WhatsApp.',
    'form.name': 'Nom complet', 'form.name.ph': 'Ton nom',
    'form.email': 'Adresse e-mail', 'form.email.ph': 'toi@exemple.com',
    'form.tel': 'Téléphone ou WhatsApp', 'form.optional': '(facultatif)',
    'form.subject': 'Objet', 'form.subject.ph': 'Site vitrine, landing page',
    'form.message': 'Ton message', 'form.message.ph': 'Décris ton projet',
    'form.send': 'Envoyer le message',
    'form.err.name': 'Indique ton nom.', 'form.err.email': 'Indique une adresse e-mail valide.', 'form.err.subject': 'Indique l’objet de ta demande.', 'form.err.message': 'Écris au moins une phrase (10 caractères).',
    'form.sending': 'Envoi en cours...',
    'form.failed': 'L’envoi a échoué. Réessaie, ou écris-moi directement par e-mail ou sur WhatsApp.',
    'form.whatsapp': 'WhatsApp s’ouvre avec ton message prêt à partir : appuie sur Envoyer. Si rien ne s’ouvre, écris-moi par e-mail.',
    'form.done.title': 'Message envoyé', 'form.done.text': 'Merci, j’ai bien reçu ton message. Je te réponds dès que possible.', 'form.done.again': 'Écrire un autre message',
    'wa.intro': 'Bonjour Esdras, c’est', 'wa.subject': 'Objet', 'wa.mail': 'Mon e-mail', 'wa.phone': 'Mon numéro',
    'wa.prefill': 'Bonjour Esdras, j’ai vu ton portfolio et j’aimerais discuter d’un projet.',
    'mail.subject': 'Projet de site ou d’application',
    'coords.title': 'Coordonnées', 'coords.label': 'Coordonnées', 'coords.place': 'Cotonou, Bénin', 'coords.wa': 'Écrire sur WhatsApp',
    'copy': 'Copier', 'copied': 'Copiée', 'copied.msg': 'Adresse copiée', 'copy.select': 'Adresse sélectionnée, copie-la avec le clavier',
    'foot.copy': '© 2026 Esdras Gnanhouele. Aucun cookie, aucune mesure d’audience.', 'foot.legal': 'Mentions légales', 'foot.top': 'Haut de page',
    'legal.title': 'Mentions légales | Esdras Gnanhouele', 'legal.desc': 'Mentions légales du portfolio d’Esdras Gnanhouele : éditeur, hébergeur, données personnelles.',
    'legal.back': 'Retour au portfolio', 'legal.h1': 'Mentions légales',
    'legal.h.publisher': 'Éditeur du site', 'legal.publisher': 'Esdras Gnanhouele, développeur front-end, Cotonou, Bénin.', 'legal.contact': 'Contact',
    'legal.h.host': 'Hébergement', 'legal.host': 'Vercel Inc., États-Unis (vercel.com).',
    'legal.h.data': 'Données personnelles et cookies',
    'legal.data1': 'Ce site n’utilise ni cookie, ni outil de mesure d’audience, ni service tiers de polices : les polices sont hébergées avec le site. Le choix de la langue et du thème est gardé uniquement dans ton navigateur. Si tu m’écris, ton adresse et ton message ne servent qu’à te répondre.',
    'legal.data2': 'Comme tout site, l’hébergeur peut enregistrer des journaux techniques (adresse IP, date de visite) pour assurer le fonctionnement et la sécurité du service.',
    'legal.h.ip': 'Propriété', 'legal.ip': 'Les textes, le portrait animé et le code de ce site sont la propriété d’Esdras Gnanhouele. Les projets présentés appartiennent à leurs auteurs et commanditaires respectifs.',
    '404.title': 'Page introuvable | Esdras Gnanhouele', '404.h1': 'Page introuvable', '404.p': 'Cette adresse n’existe pas ou a changé.', '404.back': 'Retour à l’accueil',
  },
  en: {
    'meta.title': 'Esdras Gnanhouele, junior front-end developer in Cotonou',
    'meta.desc': 'Esdras Gnanhouele, junior front-end developer in Cotonou: business websites, landing pages and React applications. Projects, skills and contact.',
    'skip': 'Skip to content',
    'nav.label': 'Main navigation', 'nav.about': 'About', 'nav.journey': 'Journey', 'nav.skills': 'Skills', 'nav.services': 'Services', 'nav.projects': 'Projects', 'nav.contact': 'Contact',
    'nav.open': 'Open menu', 'nav.close': 'Close menu', 'nav.home': 'Esdras, back to top',
    'lang.label': 'Language', 'lang.fr': 'Français', 'lang.en': 'English',
    'theme.toLight': 'Switch to light theme', 'theme.toDark': 'Switch to dark theme',
    'hero.title': 'I’m Esdras',
    'hero.tag': 'I design clear, fast websites and web applications for businesses that want to be found and contacted online.',
    'hero.cta': 'Contact me', 'hero.cta2': 'See my projects',
    'avatar.alt': 'Animated portrait of Esdras: the head and eyes follow the cursor',
    'about.title': 'About',
    'about.p1': 'I’m Esdras, a junior front-end developer in Cotonou and a third-year software engineering student at EIG Bénin. I’ve been building with React for about a year, and I use Laravel or Node.js when a project needs a server.',
    'about.p2': 'I start from a mockup or a description, build the interface in React or in plain HTML, CSS and JavaScript depending on the need, then put it online on Vercel. I’m looking for my first freelance missions, with small businesses that want a clear, fast website.',
    'journey.title': 'Journey', 'journey.note': 'The steps are in order, without dates.',
    'skills.title': 'Skills', 'skills.learning': 'Learning', 'skills.marquee': 'Technologies used', 'skills.pause': 'Pause scrolling', 'skills.play': 'Resume scrolling',
    'services.title': 'Services', 'services.intro': 'Each service answers a specific need. Tell me which one, and I’ll reply with what I can do and what it takes.',
    'svc.pb': 'The need', 'svc.what': 'What I do', 'svc.value': 'What you get', 'services.quote': 'Request a quote', 'services.quote.note': 'Reply by email or WhatsApp.',
    'projects.title': 'Projects',
    'projects.intro': 'Five projects, each with its real status and technologies.',
    'projects.shot': 'Screenshot to be added', 'projects.noDemo': 'No online demo for now.',
    'projects.demo': 'View the demo', 'projects.repo': 'Code on GitHub', 'projects.newtab': 'new tab',
    'projects.role': 'Role', 'projects.tech': 'Technologies', 'projects.points': 'Technical points', 'projects.limits': 'Limits',
    'contact.title': 'Contact', 'contact.write': 'Write to me', 'contact.cv': 'Download my CV (PDF)',
    'contact.lead': 'Tell me in a few lines what you need and by when. I reply by email or on WhatsApp.',
    'form.name': 'Full name', 'form.name.ph': 'Your name',
    'form.email': 'Email address', 'form.email.ph': 'you@example.com',
    'form.tel': 'Phone or WhatsApp', 'form.optional': '(optional)',
    'form.subject': 'Subject', 'form.subject.ph': 'Business website, landing page',
    'form.message': 'Your message', 'form.message.ph': 'Describe your project',
    'form.send': 'Send message',
    'form.err.name': 'Enter your name.', 'form.err.email': 'Enter a valid email address.', 'form.err.subject': 'Enter the subject of your request.', 'form.err.message': 'Write at least one sentence (10 characters).',
    'form.sending': 'Sending...',
    'form.failed': 'Sending failed. Try again, or write to me directly by email or on WhatsApp.',
    'form.whatsapp': 'WhatsApp opens with your message ready to go: tap Send. If nothing opens, email me.',
    'form.done.title': 'Message sent', 'form.done.text': 'Thank you, I received your message. I’ll reply as soon as possible.', 'form.done.again': 'Write another message',
    'wa.intro': 'Hello Esdras, this is', 'wa.subject': 'Subject', 'wa.mail': 'My email', 'wa.phone': 'My number',
    'wa.prefill': 'Hello Esdras, I saw your portfolio and I’d like to discuss a project.',
    'mail.subject': 'Website or application project',
    'coords.title': 'Contact details', 'coords.label': 'Contact details', 'coords.place': 'Cotonou, Benin', 'coords.wa': 'Write on WhatsApp',
    'copy': 'Copy', 'copied': 'Copied', 'copied.msg': 'Address copied', 'copy.select': 'Address selected, copy it with your keyboard',
    'foot.copy': '© 2026 Esdras Gnanhouele. No cookies, no analytics.', 'foot.legal': 'Legal notice', 'foot.top': 'Back to top',
    'legal.title': 'Legal notice | Esdras Gnanhouele', 'legal.desc': 'Legal notice of Esdras Gnanhouele’s portfolio: publisher, host, personal data.',
    'legal.back': 'Back to the portfolio', 'legal.h1': 'Legal notice',
    'legal.h.publisher': 'Site publisher', 'legal.publisher': 'Esdras Gnanhouele, front-end developer, Cotonou, Benin.', 'legal.contact': 'Contact',
    'legal.h.host': 'Hosting', 'legal.host': 'Vercel Inc., United States (vercel.com).',
    'legal.h.data': 'Personal data and cookies',
    'legal.data1': 'This site uses no cookies, no analytics tool and no third-party font service: the fonts are hosted with the site. Your language and theme choices are kept only in your browser. If you write to me, your address and message are used only to reply.',
    'legal.data2': 'Like any site, the host may record technical logs (IP address, visit date) to keep the service running and secure.',
    'legal.h.ip': 'Ownership', 'legal.ip': 'The texts, the animated portrait and the code of this site belong to Esdras Gnanhouele. The projects shown belong to their respective authors and clients.',
    '404.title': 'Page not found | Esdras Gnanhouele', '404.h1': 'Page not found', '404.p': 'This address does not exist or has moved.', '404.back': 'Back to home',
  },
}

let lang = 'fr'
export const getLang = () => lang
export const t = (key) => dict[lang][key] ?? dict.fr[key] ?? key

/* Langue de départ : choix mémorisé, sinon langue du navigateur (anglais si elle commence par "en"), sinon français. */
export function initialLang() {
  try { const s = localStorage.getItem('lang'); if (LANGS.includes(s)) return s } catch {}
  return (navigator.language || 'fr').toLowerCase().startsWith('en') ? 'en' : 'fr'
}

/* Applique la langue à tout ce qui porte data-i18n (texte), data-i18n-ph (placeholder) ou data-i18n-aria (aria-label). */
export function applyLang(next, remember = true) {
  lang = LANGS.includes(next) ? next : 'fr'
  const root = document.documentElement
  root.lang = lang
  document.querySelectorAll('[data-i18n]').forEach((n) => { n.textContent = t(n.dataset.i18n) })
  document.querySelectorAll('[data-i18n-ph]').forEach((n) => { n.placeholder = t(n.dataset.i18nPh) })
  document.querySelectorAll('[data-i18n-aria]').forEach((n) => { n.setAttribute('aria-label', t(n.dataset.i18nAria)) })
  const title = t(document.body.dataset.titleKey || 'meta.title'); document.title = title
  const desc = document.querySelector('meta[name="description"]'); if (desc) desc.content = t(document.body.dataset.descKey || 'meta.desc')
  document.querySelectorAll('[data-lang]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)))
  if (remember) { try { localStorage.setItem('lang', lang) } catch {} }
  root.classList.remove('lang-wait')
  document.dispatchEvent(new CustomEvent('langchange', { detail: lang }))
}
