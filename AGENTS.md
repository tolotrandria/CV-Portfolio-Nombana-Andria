# AGENTS.md — Projet CV digital + Portfolio — Nombana Andria

> À placer à la racine du projet Codex sous le nom `AGENTS.md`.  
> Objectif : guider Codex pour construire un site vitrine professionnel, responsive et prêt à vendre pour une cliente professeure d’anglais, traductrice et interprète.

---

## 1. Mission du projet

Construire un **CV digital + portfolio professionnel** pour **Nombana Andria / ANDRIAMBOLOLONA Nombanjanahary**, spécialisée en :

- enseignement de l’anglais en ligne et en présentiel ;
- coaching TOEFL / IELTS / TOEIC ;
- traduction EN ↔ FR ;
- interprétation en direct, conférence et à distance ;
- révision/correction et adaptation créative de textes.

Le site doit être **moderne, élégant, rassurant, mobile-first, rapide, facile à administrer**, et orienté conversion : prise de contact, demande de devis, réservation de cours, téléchargement du CV.

La proposition doit transformer ses documents actuels en **présence digitale premium**, plus claire qu’un PDF classique : moins chargé, plus lisible, plus crédible, plus vendeur.

---

## 2. Sources de contenu fournies

Le contenu vient de deux documents fournis par le client :

1. **CV PDF** : `ENGLISH TUTOR ONLINE TEACHER_20260511_155104_0000.pdf`
2. **Portfolio PDF** : `traductriceinterprèteprofesseure d’anglais_20260524_142019_0000.pdf`

Ne pas inventer de diplômes, d’années, de clients ou de certifications non présents dans les documents.  
Quand une information n’est pas sûre, afficher un `TODO` clair dans le code ou dans les données.

### Points à vérifier avec le client avant mise en ligne

Il y a une incohérence entre les deux documents :

- Nom affiché dans le CV : **ANDRIAMBOLOLONA Nombanjanahary**
- Nom affiché dans le portfolio : **Nombana Andria**
- Email dans le CV : `nombana1997@gmail.com`
- Email dans le portfolio : `nombanaandriapro@gmail.com`
- Téléphone dans les deux documents : `0388653219`

Décision provisoire recommandée pour le site :

- utiliser **Nombana Andria** comme nom public plus court et mémorisable ;
- afficher le nom complet **ANDRIAMBOLOLONA Nombanjanahary** dans la section CV ;
- utiliser `nombanaandriapro@gmail.com` comme email professionnel ;
- ajouter un commentaire `TODO: confirmer email principal avec la cliente`.

---

## 3. Synthèse des bonnes pratiques web à appliquer

### UX / Portfolio

Un bon portfolio ne doit pas être une simple galerie. Il doit montrer rapidement :

- qui est la personne ;
- ce qu’elle fait ;
- pour qui elle le fait ;
- pourquoi elle est crédible ;
- comment la contacter.

La qualité vaut mieux que la quantité : mieux vaut mettre en avant quelques exemples forts, bien présentés, que beaucoup d’éléments confus. Les travaux doivent être contextualisés avec type de projet, langue source/cible, besoin client, résultat.

### SEO

Le site doit avoir un contenu utile, clair, organisé avec des titres lisibles, et intégrer les mots que les clients peuvent réellement chercher : “professeure d’anglais à Antsirabe”, “cours d’anglais en ligne”, “préparation TOEFL IELTS TOEIC”, “traductrice anglais français”, “interprète à Madagascar”, etc.

Chaque page ou section importante doit avoir :

- un `<title>` clair ;
- une meta description unique et humaine ;
- des titres `h1`, `h2`, `h3` logiques ;
- des images nommées proprement ;
- des textes alternatifs descriptifs ;
- des liens internes clairs ;
- du contenu visible qui correspond aux données structurées.

### Accessibilité

Le site doit viser au minimum une expérience WCAG AA :

- contraste suffisant ;
- navigation clavier ;
- textes alternatifs ;
- formulaires avec labels ;
- boutons et liens explicites ;
- aucun contenu important uniquement porté par la couleur ;
- animations discrètes et désactivables si l’utilisateur préfère réduire les mouvements.

### Performance

Le site doit être léger :

- images optimisées ;
- lazy loading ;
- pas de gros carrousels inutiles ;
- CSS propre ;
- bundle minimal ;
- Lighthouse cible : Performance 90+, Accessibility 90+, Best Practices 90+, SEO 90+.

### Mobile-first

La plupart des visiteurs viendront probablement via téléphone, WhatsApp ou Facebook.  
Le site doit d’abord être excellent sur mobile :

- header compact ;
- CTA visible ;
- bouton WhatsApp flottant discret ;
- sections courtes ;
- cartes lisibles ;
- formulaire simple ;
- téléchargement CV facile.

---

## 4. Positionnement de marque

### Positionnement principal

> Une professionnelle des langues qui crée des ponts entre les personnes, les cultures et les opportunités.

### Ton

- professionnel ;
- humain ;
- chaleureux ;
- clair ;
- rassurant ;
- international mais ancré localement à Madagascar/Antsirabe ;
- pas trop corporate, pas trop scolaire.

### Promesse

> Des cours d’anglais et services linguistiques personnalisés pour communiquer avec confiance, précision et naturel.

### Taglines possibles

Utiliser la tagline existante comme base :

- **La communication sans frontières**
- **Créer des ponts entre les cultures, mot après mot**
- **Apprendre, traduire, interpréter — avec clarté et confiance**
- **Votre message, dans la bonne langue, avec le bon ton**

---

## 5. Direction artistique

### Identité visuelle existante

Les documents actuels utilisent :

- portrait professionnel avec fond bleu/cyan ;
- vêtement rouge ;
- blanc dominant ;
- bleu foncé pour les textes ;
- style pédagogique/professionnel.

### Direction recommandée

Créer une version plus premium, plus web, plus aérée :

- fond principal : blanc cassé ou bleu très clair ;
- bleu nuit pour crédibilité ;
- cyan pour fraîcheur et pédagogie ;
- rouge comme accent très ponctuel, rappel de la photo ;
- cartes avec coins arrondis ;
- ombres légères ;
- typographie moderne.

### Palette proposée

```css
--color-navy: #0B1F3A;
--color-blue: #1B6CA8;
--color-cyan: #35C9E8;
--color-soft-cyan: #EAFBFF;
--color-red-accent: #D62839;
--color-cream: #F9FBFC;
--color-text: #102033;
--color-muted: #5B6B7A;
--color-border: #DCEAF0;
```

### Typographie

Option recommandée :

- titres : `Playfair Display`, `Fraunces`, ou `DM Serif Display` pour une touche élégante ;
- texte : `Inter`, `Nunito Sans`, ou `Source Sans 3` pour la lisibilité.

Éviter les polices trop fantaisistes.  
Le site doit inspirer confiance pour des clients professionnels, ONG, étudiants et parents.

---

## 6. Stack technique recommandée

### Option simple et efficace

- React + Vite + TypeScript
- Tailwind CSS
- Framer Motion pour animations légères
- Lucide React pour icônes
- React Hook Form + Zod si formulaire avancé
- Déploiement : Vercel, Netlify ou GitHub Pages

### Option Next.js si SEO plus sérieux

- Next.js + TypeScript
- Tailwind CSS
- génération statique
- metadata API
- sitemap/robots
- JSON-LD
- déploiement Vercel

Si le projet est pour une vente rapide, privilégier **Next.js statique** ou **Vite React** selon le niveau du développeur.  
Le site n’a pas besoin de backend au départ.

### Formulaire de contact

Version gratuite/simple :

- bouton WhatsApp ;
- lien mailto ;
- formulaire avec `mailto:` fallback ;
- ou service gratuit type Formspree/Web3Forms si le client accepte.

Ne pas intégrer de service payant sans validation.

---

## 7. Architecture du site

Créer un site one-page premium avec ancres, plus une route optionnelle `/cv` si besoin.

### Sections obligatoires

1. Hero
2. À propos / Présentation
3. Services
4. Parcours / Expérience
5. Formation & Certifications
6. Compétences & langues
7. Portfolio / Travaux réalisés
8. Témoignages
9. FAQ
10. Contact / CTA final

### Navigation

- Accueil
- Services
- CV
- Portfolio
- Témoignages
- Contact

Sur mobile : menu burger simple.

### CTA principaux

- **Réserver un cours**
- **Demander un devis**
- **Télécharger le CV**
- **Contacter sur WhatsApp**

---

## 8. Contenu structuré du site

Créer un fichier `src/data/profile.ts` ou `src/content/profile.ts` contenant toutes les données éditables.

### Identité

```ts
export const profile = {
  publicName: "Nombana Andria",
  fullName: "ANDRIAMBOLOLONA Nombanjanahary",
  title: "Professeure d’anglais · Traductrice · Interprète",
  shortTitle: "English Tutor / Online Teacher",
  location: "Antsirabe, Madagascar",
  phone: "0388653219",
  email: "nombanaandriapro@gmail.com", // TODO: confirmer email principal
  alternateEmail: "nombana1997@gmail.com",
  tagline: "La communication sans frontières",
  mission: "Créer des ponts entre les cultures, mot après mot.",
};
```

### Hero copy

Titre :

> Professeure d’anglais, traductrice et interprète pour apprendre, comprendre et communiquer sans frontières.

Sous-titre :

> J’accompagne étudiants, professionnels, organisations et particuliers avec des cours d’anglais personnalisés, des traductions précises et une interprétation claire pour faciliter les échanges entre cultures.

CTA :

- Réserver un cours
- Demander une traduction
- Voir le portfolio

Badges :

- Anglais C1
- TOEFL / IELTS / TOEIC
- Cours en ligne
- EN ↔ FR
- Antsirabe / Online

### Présentation

Texte recommandé :

> Je m’appelle Nombana, passionnée par les langues, la pédagogie et la communication interculturelle. Mon objectif est simple : aider chaque apprenant ou client à s’exprimer avec confiance, que ce soit dans un cours d’anglais, une traduction professionnelle ou une situation d’interprétation en direct. Chaque projet est pour moi une rencontre, une histoire à transmettre et une opportunité de créer un pont entre les personnes.

### Profil professionnel

Texte recommandé :

> Professeure d’anglais passionnée et expérimentée, spécialisée dans l’enseignement en ligne et le coaching aux examens internationaux comme le TOEFL, l’IELTS et le TOEIC. Forte d’une expérience auprès de plus de 100 étudiants, dont plusieurs accompagnements en ligne et en cours particuliers, j’adapte mes méthodes à chaque apprenant pour obtenir une progression concrète, dans une pédagogie active, ludique et interactive.

---

## 9. Services

Créer des cartes de service claires.

### Service 1 — Cours d’anglais personnalisés

Titre :

> Cours d’anglais personnalisés

Description :

> Des séances adaptées à votre niveau, vos objectifs et votre rythme : débutant, intermédiaire ou avancé. L’approche privilégie la pratique, la confiance à l’oral et une progression mesurable.

Points :

- cours en ligne ;
- cours à domicile selon disponibilité ;
- anglais général ;
- conversation ;
- grammaire pratique ;
- prononciation ;
- suivi personnalisé.

CTA :

> Réserver un cours

### Service 2 — Préparation TOEFL / IELTS / TOEIC

Titre :

> Coaching TOEFL, IELTS & TOEIC

Description :

> Un accompagnement ciblé pour préparer les examens internationaux avec méthode, exercices pratiques, stratégies de réponse et correction personnalisée.

Points :

- essay writing ;
- listening, reading, speaking, writing ;
- simulations ;
- objectifs de score ;
- anglais académique et professionnel.

CTA :

> Préparer mon examen

### Service 3 — Traduction EN ↔ FR

Titre :

> Traduction anglais ↔ français

Description :

> Traductions précises, naturelles et adaptées culturellement pour documents professionnels, contenus personnels, rapports, supports marketing et communications d’entreprise.

Points :

- documents professionnels ;
- rapports ONG ;
- textes marketing ;
- adaptation créative ;
- révision et correction ;
- respect du ton d’origine.

CTA :

> Demander un devis

### Service 4 — Interprétation

Titre :

> Interprétation en direct et à distance

Description :

> Une communication fluide pour réunions, missions, événements, conférences et sessions en ligne, afin que chaque échange soit clair et compréhensible.

Points :

- réunions ;
- événements ;
- conférences ;
- sessions à distance ;
- missions terrain ;
- support multilingue.

CTA :

> Planifier une intervention

---

## 10. Parcours professionnel

Créer une timeline.

### Responsable pédagogique

- Organisation : English Center of Antsirabe
- Période : 2024 à ce jour
- Missions :
  - supervision et coordination des enseignants ;
  - élaboration et suivi des programmes pédagogiques ;
  - formation des professeurs ;
  - évaluation de la qualité des cours.

### Professeure d’anglais

- Organisation : English Center of Antsirabe
- Période : 2023 à ce jour
- Missions :
  - enseignement à plus de 100 étudiants ;
  - accompagnement de niveaux débutant à avancé ;
  - préparation TOEFL, IELTS, TOEIC ;
  - coaching essay writing et anglais des affaires ;
  - utilisation d’outils interactifs : Bamboozle, Google Slides.

### Professeure particulière

- Organisation : Cours à domicile & en ligne
- Période : 2022 à ce jour
- Missions :
  - environ 20 élèves en cours particuliers à domicile ;
  - une dizaine d’élèves en cours en ligne ;
  - suivi personnalisé ;
  - progression mesurable.

---

## 11. Formation & Certifications

Créer une section sobre avec cartes.

### Teaching English Online Formation

- Organisme : Cambridge University with FutureLearn
- Année : 2025
- Description : méthodologies d’enseignement à distance, outils numériques, engagement des apprenants.

### Niveau C1 en anglais

- Organisme : English Center of Antsirabe
- Période : 2008 – 2014
- Description : maîtrise avancée de l’anglais oral et écrit.

### Baccalauréat Série A1

- Année : 2014
- Mention : Assez Bien

---

## 12. Langues

- Malagasy : langue maternelle
- Français : courant
- Anglais : courant C1

Afficher sous forme de barres élégantes ou badges, sans exagération visuelle.

---

## 13. Compétences

Créer des badges groupés.

### Enseignement

- Enseignement tous niveaux
- Teaching English Online
- Gestion de groupe
- Dynamique de classe
- Création de supports pédagogiques
- Bamboozle
- Google Slides

### Examens & business English

- TOEFL
- IELTS
- TOEIC
- Essay writing
- Anglais des affaires

### Services linguistiques

- Traduction EN ↔ FR
- Révision et correction
- Adaptation culturelle
- Interprétation en direct
- Interprétation à distance
- Communication multilingue

---

## 14. Portfolio / Travaux réalisés

Créer des cartes de portfolio avec filtre par catégorie.

### Catégories

- Traduction professionnelle
- Rapport ONG
- Texte créatif / marketing
- Interprétation
- Enseignement

### Exemple 1 — Communication d’entreprise

Type : Traduction anglais → français  
Contexte : communication professionnelle / entreprise  
Résumé :

> Traduction d’un texte sur l’importance de la communication efficace dans la construction de la confiance client et l’expansion vers les marchés internationaux.

Afficher seulement un extrait court, pas tout le texte long, avec bouton “Voir l’extrait”.

### Exemple 2 — Rapport informatif pour ONG

Type : Traduction anglais → français  
Contexte : rapport informatif / mission humanitaire  
Résumé :

> Traduction d’un texte traitant de l’accès à l’eau potable, des impacts sur la santé, l’éducation et la stabilité économique des communautés rurales.

### Exemple 3 — Texte créatif / marketing

Type : Traduction français → anglais  
Contexte : marketing voyage / tourisme  
Résumé :

> Adaptation en anglais d’un texte promotionnel autour d’une expérience de voyage immersive, culturelle et mémorable.

### Recommandation importante

Pour des raisons de confidentialité et de professionnalisme, ne pas afficher de documents clients complets sans autorisation.  
Mettre des extraits courts, anonymisés, ou des exemples créés pour démonstration.

---

## 15. Témoignages

Créer deux témoignages en cartes, en mentionnant qu’ils sont traduits de l’anglais si affichés en français.

### Témoignage 1

Nom : Sarah N.  
Titre : Professionnelle de santé, Atlanta – Volontaire à la clinique mobile d’Antsirabe  
Résumé recommandé :

> Nombana a facilité la communication pendant une mission médicale à Antsirabe. Ses compétences linguistiques, sa disponibilité et sa personnalité bienveillante ont aidé l’équipe à accompagner les patients avec clarté et confiance.

### Témoignage 2

Nom : Fandresena A.  
Titre : Apprenant d’anglais – Préparation TOEFL  
Résumé recommandé :

> Des cours amusants, pratiques et orientés situations réelles, avec des leçons claires et engageantes.

---

## 16. FAQ

Ajouter une FAQ utile pour convertir les visiteurs.

### Questions recommandées

1. Proposez-vous des cours en ligne ?
2. Quels niveaux d’anglais accompagnez-vous ?
3. Pouvez-vous préparer au TOEFL, IELTS ou TOEIC ?
4. Travaillez-vous avec des professionnels ou des entreprises ?
5. Quels types de documents traduisez-vous ?
6. Faites-vous de l’interprétation à distance ?
7. Comment demander un devis ?
8. Les cours peuvent-ils être personnalisés ?

Réponses courtes, rassurantes et orientées action.

---

## 17. Contact

Créer une section très claire :

Titre :

> Prête à vous accompagner dans votre prochain objectif linguistique.

Texte :

> Que vous souhaitiez progresser en anglais, préparer un examen, traduire un document ou faciliter une communication multilingue, envoyez un message pour discuter de votre besoin.

Champs formulaire :

- Nom
- Email
- Téléphone / WhatsApp
- Type de demande :
  - Cours d’anglais
  - TOEFL / IELTS / TOEIC
  - Traduction
  - Interprétation
  - Autre
- Message

Boutons :

- Envoyer la demande
- Contacter par WhatsApp
- Envoyer un email

---

## 18. SEO à implémenter

### Title principal

> Nombana Andria — Professeure d’anglais, Traductrice & Interprète à Antsirabe

### Meta description

> Cours d’anglais personnalisés, coaching TOEFL/IELTS/TOEIC, traduction anglais-français et interprétation à Antsirabe et en ligne. Découvrez le CV et portfolio de Nombana Andria.

### Keywords naturelles à intégrer

Ne pas faire de bourrage de mots-clés. Les utiliser naturellement dans les titres et textes :

- professeure d’anglais à Antsirabe
- cours d’anglais en ligne Madagascar
- English tutor Madagascar
- préparation TOEFL IELTS TOEIC
- traductrice anglais français
- interprète anglais français Madagascar
- traduction professionnelle EN FR
- cours d’anglais pour professionnels
- anglais des affaires Madagascar

### Open Graph

Prévoir :

- `og:title`
- `og:description`
- `og:image`
- `og:type`
- `og:locale`
- `twitter:card`

Image recommandée : portrait professionnel optimisé, cadré proprement, sans texte lourd.

### JSON-LD recommandé

Ajouter un JSON-LD visible/cohérent avec le contenu de la page. Ne pas mettre d’information invisible.

Types possibles :

- `Person`
- `ProfessionalService`
- `WebSite`

Champs utiles :

- name
- alternateName
- jobTitle
- description
- email
- telephone
- addressLocality
- addressCountry
- knowsLanguage
- knowsAbout
- url
- image
- sameAs si réseaux sociaux fournis plus tard

Ne pas ajouter de réseaux sociaux inventés.

---

## 19. Accessibilité technique

- Une seule balise `h1`.
- Titres hiérarchiques propres.
- Tous les boutons doivent être de vrais `<button>` ou `<a>`.
- Les liens téléphone/email doivent être accessibles :
  - `tel:+261388653219` à confirmer format international ;
  - `mailto:nombanaandriapro@gmail.com`.
- Alt text photo :
  - “Portrait professionnel de Nombana Andria, professeure d’anglais, traductrice et interprète.”
- Focus visible au clavier.
- Respecter `prefers-reduced-motion`.
- Contraste fort entre textes et fonds.
- Ne pas cacher du contenu essentiel derrière des animations.

---

## 20. Composants à créer

Structure recommandée :

```txt
src/
  app/ or pages/
  components/
    Header.tsx
    Hero.tsx
    SectionHeading.tsx
    ServiceCard.tsx
    Timeline.tsx
    SkillBadge.tsx
    PortfolioCard.tsx
    TestimonialCard.tsx
    FAQ.tsx
    ContactForm.tsx
    Footer.tsx
    FloatingWhatsApp.tsx
  content/
    profile.ts
    services.ts
    portfolio.ts
    testimonials.ts
    faq.ts
  lib/
    seo.ts
    jsonLd.ts
  styles/
    globals.css
public/
  images/
    nombana-portrait.jpg
    og-nombana.jpg
  downloads/
    cv-nombana-andria.pdf
```

Si Vite :

```txt
src/
  main.tsx
  App.tsx
  components/
  content/
  lib/
public/
```

---

## 21. Expérience utilisateur cible

### Dès l’ouverture

Le visiteur doit comprendre en moins de 5 secondes :

- qui elle est ;
- ce qu’elle propose ;
- comment la contacter.

### Pour un étudiant

Mettre en avant :

- cours personnalisés ;
- préparation examens ;
- pédagogie active ;
- résultats concrets.

### Pour une entreprise / ONG

Mettre en avant :

- traduction professionnelle ;
- interprétation ;
- communication interculturelle ;
- témoignage mission médicale ;
- rigueur et clarté.

### Pour un parent

Mettre en avant :

- suivi personnalisé ;
- progression mesurable ;
- cours à domicile/en ligne ;
- pédagogie bienveillante.

---

## 22. Animations

Animations légères seulement :

- fade-in au scroll ;
- légère montée des cartes ;
- micro-interactions au hover ;
- pas de carrousel agressif ;
- pas d’animations qui ralentissent la lecture.

Respecter `prefers-reduced-motion`.

---

## 23. Fonctionnalités optionnelles

À intégrer seulement si rapide :

1. **Toggle FR/EN**  
   Très pertinent pour prouver son niveau et toucher les clients internationaux.
2. **Téléchargement CV PDF**
3. **Bouton WhatsApp flottant**
4. **Filtre portfolio par catégorie**
5. **FAQ accordion**
6. **Bouton “copier email”**
7. **Mode sombre léger** si cohérent, mais non prioritaire.

Priorité : site propre, rapide, mobile-first.

---

## 24. Contenu bilingue recommandé

Prévoir une structure qui permettra de traduire le site plus tard :

```ts
export const i18n = {
  fr: {
    heroTitle: "...",
  },
  en: {
    heroTitle: "...",
  }
}
```

Version anglaise possible du Hero :

> English teacher, translator and interpreter helping students, professionals and organizations communicate with clarity and confidence.

Ne pas faire une traduction automatique approximative. Si version EN complète, relire et garder un ton naturel.

---

## 25. Qualité de code

- TypeScript strict si possible.
- Composants simples et réutilisables.
- Pas de données hardcodées partout : centraliser dans `content/`.
- Noms de variables clairs.
- Éviter les dépendances inutiles.
- Design responsive testé sur :
  - 360px mobile ;
  - 768px tablette ;
  - 1024px laptop ;
  - 1440px desktop.
- Aucun secret/API key dans le code.
- Aucun contenu inventé.

---

## 26. Critères d’acceptation

Le projet est terminé quand :

- la page est responsive ;
- le contenu CV + portfolio est intégré ;
- les CTA fonctionnent ;
- le formulaire a au minimum un fallback email/WhatsApp ;
- les images sont optimisées ;
- le CV PDF peut être téléchargé ;
- le SEO de base est présent ;
- le JSON-LD est présent ;
- l’accessibilité de base est respectée ;
- le site peut être déployé gratuitement ;
- aucune information incertaine n’est présentée comme vérité.

---

## 27. Prompt direct pour Codex

Utilise ce prompt si Codex ne lit pas automatiquement ce fichier :

```md
Tu es un développeur frontend senior et designer UX/UI. Construis un site CV digital + portfolio premium pour Nombana Andria / ANDRIAMBOLOLONA Nombanjanahary, professeure d’anglais, traductrice et interprète à Antsirabe, Madagascar.

Objectif : créer une landing page professionnelle, mobile-first, rapide, SEO-friendly, accessible, avec sections Hero, À propos, Services, Expérience, Formation, Compétences, Portfolio, Témoignages, FAQ et Contact.

Utilise les contenus fournis dans ce AGENTS.md comme source principale. N’invente pas d’informations. Pour les données incertaines, mets TODO. Le design doit être élégant, clair, moderne, avec une palette bleu nuit / cyan / blanc cassé et un accent rouge subtil inspiré de la photo de profil.

Stack recommandée : Next.js ou React + Vite + TypeScript + Tailwind CSS. Crée des composants réutilisables, centralise le contenu dans des fichiers data/content, optimise les images, ajoute metadata SEO, Open Graph, JSON-LD Person/ProfessionalService, formulaire de contact avec mailto/WhatsApp fallback, bouton WhatsApp flottant et téléchargement du CV PDF.

Le site doit viser Lighthouse 90+ en Performance, Accessibility, Best Practices et SEO. Respecte les bonnes pratiques d’accessibilité WCAG AA, mobile-first, semantic HTML et prefers-reduced-motion.

À la fin, fournis une checklist de déploiement et les fichiers modifiés.
```

---

## 28. Checklist avant livraison client

- [ ] Confirmer le nom public à afficher.
- [ ] Confirmer l’email principal.
- [ ] Obtenir photo portrait en meilleure qualité si possible.
- [ ] Confirmer autorisation d’utiliser les témoignages.
- [ ] Confirmer autorisation d’afficher les extraits de travaux.
- [ ] Demander liens réseaux sociaux si disponibles.
- [ ] Ajouter CV PDF téléchargeable.
- [ ] Tester le formulaire.
- [ ] Tester WhatsApp sur mobile.
- [ ] Relire orthographe FR/EN.
- [ ] Déployer sur URL de démonstration.
- [ ] Présenter 2 variantes visuelles si le budget le permet.

---

## 29. Idée de livraison commerciale pour Ramongo

Livrer au client :

1. site CV digital responsive ;
2. portfolio intégré ;
3. bouton WhatsApp + email ;
4. CV PDF téléchargeable ;
5. SEO local de base ;
6. version démo hébergée ;
7. mini-guide pour demander des modifications ;
8. option maintenance mensuelle.

Option premium possible :

- version bilingue FR/EN ;
- réservation Calendly ;
- formulaire avancé ;
- domaine personnalisé ;
- analytics ;
- page blog/conseils anglais ;
- optimisation SEO locale approfondie.
