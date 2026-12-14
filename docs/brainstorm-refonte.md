# Refonte du CV en ligne : décisions et plan d'action

Les textes ci-dessous sont des brouillons en français. Les versions EN et ES seront traduites à l'implémentation. Les points marqués **❓** attendent ta réponse.

---

## 1. Positionnement

| Élément | Décision |
|---|---|
| Titre | **Full-Stack Software Engineer**, en anglais aussi sur le CV français |
| Sous-titre | Architecture · Cloud · AI Engineering |
| Accroche | **From problem to production.** |
| Texte du hero | *Je conçois, développe et déploie des systèmes logiciels de bout en bout, en associant compréhension métier, choix d'architecture et ingénierie logicielle.* <br> *Mon approche intègre le Spec-Driven Development, les agents IA et l'automatisation pour livrer des solutions fiables, maintenables et adaptées aux besoins réels.* |
| Tags du hero | System Design · Spec-Driven Development · Agentic Engineering · Cloud & DevOps |
| Méthode signature | Spec-Driven Development |
| LinkedIn | `Full-Stack Software Engineer · Architecture · Cloud (AWS) · AI Engineering · Spec-Driven Development` |

**4 domaines** (les mêmes sur la home, le CV et LinkedIn) :
1. **Architecture & System Design** : concevoir des systèmes cohérents, analyser les contraintes, choisir les technologies adaptées.
2. **Full-Stack Software Engineering** : développer, moderniser et maintenir des applications fiables.
3. **AI & Agentic Engineering** : Spec-Driven Development, agents de développement, automatisation, intégration de LLM.
4. **Cloud & DevOps** : déployer, exploiter et optimiser des applications en production.

**Vocabulaire IA :**
- « AI Engineering » est toujours précisé juste après : développement agentique, SDD, intégration de LLM, automatisation. Pas de ML, de fine-tuning ni de data science.
- Mots-clés retenus : Spec-Driven Development, AI coding agents, agentic workflows, LLM integration, local LLMs, AI workflow automation, code review of AI-generated code.
- Mots-clés à confirmer selon ta pratique réelle (❓1). Le critère n'est pas d'avoir construit l'outil toi-même, mais ce que tu sais mettre en place avec :

  | Si tu fais… | On écrit |
  |---|---|
  | structurer le contexte (instructions projet, skills, mémoire) | Context Engineering |
  | coordonner plusieurs agents sur des tâches distinctes | Agent Orchestration |
  | configurer outils, permissions, hooks, validations des agents | Agent Harnesses |
  | concevoir un runtime ou des mécanismes d'exécution d'agents | Harness Engineering (le plus exigeant) |
- Outils, présentés en second niveau : Claude Code, Codex, Gemini, Pi, Oh My Pi, Hermes, Ollama, OpenSpec.

---

## 2. CV (web + PDF)

### 2.1 Technique
- **Une source de données unique** pour le CV web et le PDF (la bio et les réalisations propres à `resume-print.astro` disparaissent).
- **PDF généré au build** (Playwright) en FR, EN et ES, avec un bouton « Télécharger le PDF » sur la page CV. L'instruction « imprimez la page » disparaît.
- **Vérification automatique** du texte extrait du PDF (`pdftotext`, avec et sans `-layout`) : sections, ordre de lecture, coordonnées, mots-clés.
- Mise en page ATS : une colonne, titres de sections standards, pas d'icônes porteuses d'information, pas de tableau. **1 page visée, 2 au maximum.**
- JSON-LD `Person` sur la page CV.

### 2.2 Structure
1. En-tête, entièrement en texte extractible avec les vraies URL : nom complet, titre, sous-titre, email, téléphone (optionnel), localisation et mobilité, LinkedIn, GitHub, site
2. Résumé
3. Compétences (taxonomie 2.4)
4. Expérience professionnelle : Advercity, Nateev
5. Parcours antérieur : Fondateur El Viaje, Team Manager Ong Conseil, 1 ligne chacun ; Globe-trotter retiré
6. Projets : Voyalib, ImgNote
7. Formation et certifications
8. Langues

### 2.3 Résumé (brouillon)
> **Full-Stack Software Engineer** avec près de 5 ans d'expérience dans la conception, le développement, la modernisation et l'exploitation d'applications en production.
> Profil transversal associant architecture logicielle, choix technologiques, développement full-stack, cloud et automatisation, avec une approche orientée livraison de bout en bout.
> J'intègre le Spec-Driven Development, les agents IA et les workflows agentiques à mes pratiques d'ingénierie, en conservant la maîtrise des décisions techniques et de la qualité du code.
> Mon expérience en gestion de projet et en entrepreneuriat me permet d'aligner les solutions techniques sur les besoins métier.

Les chiffres sont présentés dans l'expérience Advercity, et les certifications AWS dans leur propre section.

### 2.4 Compétences (ordre fixé)
| Catégorie | Contenu |
|---|---|
| Architecture & System Design | Software Architecture, System Design, Solution Design, API Design, Data Modeling, Technical Trade-offs, Technical Documentation |
| AI & Agentic Engineering | Spec-Driven Development (OpenSpec), AI Coding Agents, Agentic Workflows, LLM Integration (OpenAI API), Local LLMs (Ollama), AI Workflow Automation, + selon ❓1 : Context Engineering, Agent Orchestration, Agent Harnesses |
| Cloud & DevOps | AWS, CloudFront, Docker, Linux, CI/CD, Deployment, Cloudflare, VPS, Caddy, Apache, Monitoring |
| Backend | PHP, Laravel, Symfony, Node.js, Fastify, Python, REST APIs |
| Frontend | JavaScript, TypeScript, Angular, Vue, Nuxt, Astro, Tailwind |
| Data & Performance | MySQL, PostgreSQL, Supabase, SQL Optimization, Memcached, Varnish, Caching |
| Engineering Practices | Git, Software Testing, Acceptance Criteria, Code Review, Debugging, Refactoring, Legacy Modernization, Production Support, SDLC |
| Delivery | Business Requirements, Requirements Analysis, Technical Scoping, End-to-End Delivery, Project Management, Agile, Scrum |

### 2.5 Advercity (brouillon)
**Développeur Full-Stack, Advercity** · CDI · janv. 2022 – aujourd'hui · France
*(l'intitulé reste celui du contrat)*

Prise en charge autonome d'une quinzaine d'applications et de sites en production, dont certains à plus de 50 000 visites par jour, au sein d'une petite équipe technique, de l'analyse du besoin au déploiement.

**Architecture & performance**
- Optimisation de la base de données et mise en place d'un cache multi-niveaux (Memcached, Varnish, Cloudflare) : **charge de la base de données divisée par 4**.
- Participation à la transformation de sites PHP dynamiques en sites statiques distribués via AWS CloudFront, pour réduire la charge serveur.

**Développement & modernisation**
- Maintenance, évolution et modernisation (migrations de versions PHP) d'applications en PHP natif, Laravel, Symfony et Angular.
- Développement de fonctionnalités back-end et front-end : logique métier, interfaces d'administration, traitements de données.

**Cloud & exploitation**
- Dockerisation d'une **dizaine d'environnements** de développement : environnements reproductibles et intégration des développeurs facilitée.
- Monitoring, diagnostic et résolution d'incidents de production sur AWS.

**Automatisation**
- Automatisations Python et JavaScript (remplissage de formulaires, traitement de données) qui **économisent plusieurs heures de travail manuel** *(❓3 : par semaine ou par mois ?)*.
- *(❓2 : une ligne sur l'usage des agents IA et du SDD chez Advercity, si c'est le cas.)*

*Environnement : PHP, Laravel, Symfony, Doctrine, Angular, JavaScript, Python, SQL, Docker, AWS, CloudFront, Memcached, Varnish, Cloudflare.*

### 2.6 Nateev
Intitulé et contenu actuels conservés, réduits à 3 puces : gestion de projet du besoin à la livraison, coordination clients / dev / design / SEO, développement front-end et recette.

### 2.7 Certifications
- **Obtenues :** Professional Scrum Master I (PSM I) · EF SET English C2 Proficient
- **En préparation (déc. 2026 – janv. 2027) :** AWS Certified Solutions Architect – Associate · AWS Certified CloudOps Engineer – Associate
- La section « Exploring » est supprimée.

---

## 3. Page d'accueil

**Nouvel ordre des sections :**
1. **Hero** : titre, sous-titre, accroche, texte du hero, 4 tags (cf. section 1, différents des 4 domaines), boutons « Voir mon CV » / « Mes projets ». Le bandeau de frameworks (Laravel, Symfony…) est retiré.
2. **4 domaines** : remplacent les 3 blocs « strengths » actuels. Chaque carte : 1 phrase + 4 mots-clés.
3. **From specification to production** : remplace la section « Engineering & development practices ».
4. **Compétences** (`SkillsSection`) : reprend la nouvelle taxonomie.
5. **Expérience** (`ExperienceTimeline`) : inchangée, mais alimentée par les nouvelles données.
6. **Projets sélectionnés** : 2 cartes liées au portfolio, sans nouvelle étude de cas.
   - **Voyalib** · *AI & SaaS Engineering* : planificateur de voyage assisté par IA. LLM Integration · API Design · Fastify · Nuxt
   - **ImgNote** · *Product Engineering* : annotation d'images et de captures d'écran dans le navigateur. Angular · Astro · Canvas · Frontend Architecture
7. **Open to opportunities** : section discrète, absente du PDF.
   *Building systems that solve real problems.* Je recherche des postes associant conception technique, développement logiciel, IA et responsabilité de bout en bout.
   Rôles : Software Engineer · Product Engineer · Founding Engineer · Forward Deployed Engineer · Agentic Software Engineer · Cloud & DevOps Engineering
   Localisation : *(❓5)*
8. **Contact**

**Supprimés :** le bloc Services de la home, la section « practices », le bandeau de frameworks, l'intro longue redondante avec le CV.

**Section « From specification to production »**
Titre : *AI-augmented engineering, human-driven decisions.*

| Étape | 🤖 Agents | 👤 Moi |
|---|---|---|
| 01 Understand | analyse du code existant, synthèse des besoins | questions, priorités, contraintes métier |
| 02 Specify | brouillon de spec et de critères d'acceptation | valide le périmètre |
| 03 Design | propose des options d'architecture | tranche et documente le choix |
| 04 Build | implémentation sur des tâches découpées | découpe, oriente, débloque |
| 05 Validate | tests, revue automatique | relit, valide, go / no-go |
| 06 Operate | surveillance, résumés d'incidents | priorise et décide des correctifs |

Mise en page : une timeline verticale. Sur desktop, les agents d'un côté et toi de l'autre ; sur mobile, les deux lignes passent sous chaque étape.

---

## 4. Page Services

On garde le design, le terminal et le processus actuels. On change le contenu.

- **Hero :** « Software Engineering & AI Services ». *Je conçois, développe, automatise et mets en production vos solutions logicielles.*
- **5 catégories :**
  1. **Software & Web Development** : sites, applications, SaaS, API, outils internes (reprend les offres « nouveau site » et « évolution »)
  2. **Architecture & Solution Design** : cadrage, choix de stack, spécifications, audit applicatif
  3. **AI Integration & Workflow Automation** : intégration de LLM, automatisation de tâches et de processus métier
  4. **Agentic Development & Engineering Workflows** : mise en place du SDD, configuration d'agents, conventions et workflows de revue pour une équipe
  5. **Cloud, DevOps & Production Support** : Docker, déploiement, monitoring, performance, debug et maintenance (reprend les offres « debug » et « maintenance »)
- **Descriptions :** simples et accessibles, comme aujourd'hui, sans jargon (pas de « harness » côté client).
- **Processus :** les 4 étapes actuelles, renommées Discovery / Design & Spec / Build & Validate / Deploy & Operate.
- **Formulaire :** types de demande alignés sur les 5 catégories.

---

## 5. Cohérence

- Meta title et description de toutes les pages avec le nouveau titre
- JSON-LD `Person` (jobTitle, knowsAbout)
- Footer : *Full-Stack Software Engineer, from problem to production.*
- Traductions FR / EN / ES alignées
- Titre et résumé LinkedIn mis à jour (de ton côté)

---

## 6. Plan d'exécution

Sur une branche `refonte-positionnement`, un commit par étape, relu dans VS Code avant de fusionner.

1. [ ] Source de données unique + nouvelle taxonomie de compétences + certifications
2. [ ] Contenu du CV : résumé, Advercity, Nateev, parcours antérieur, projets
3. [ ] Page CV web et template PDF depuis la même source
4. [ ] Génération du PDF au build, vérification du texte, bouton de téléchargement
5. [ ] Home : hero, 4 domaines, section méthode, projets sélectionnés, Open to opportunities, suppressions
6. [ ] Services
7. [ ] Meta, JSON-LD, footer, relecture des 3 langues

**Reporté :** Lab / Engineering Journal, études de cas détaillées, repo public de harness, variantes de CV, projet AWS.

---

## 7. Points ouverts

1. ❓ **Pratique agentique :** coche ce que tu fais réellement (cf. le tableau de la section 1) :
   - [x] instructions projet, skills, mémoire → Context Engineering
   - [x] plusieurs agents en parallèle sur des tâches distinctes → Agent Orchestration
   - [x] configuration d'outils, permissions, hooks, validations → Agent Harnesses
   - [ ] runtime ou mécanismes d'exécution d'agents conçus par toi → Harness Engineering
2. ❓ **IA chez Advercity :** utilises-tu les agents ou le SDD dans ton travail chez Advercity ? (Ça décide d'ajouter ou non une puce dans l'expérience.) Les 2
3. ❓ **Automatisations :** les heures économisées, c'est par semaine ou par mois ?
4. ❓ **Espagnol :** on traduit tout comme FR/EN, ou on le garde pour la fin ?
on traduit tout
5. ❓ **Coordonnées et mobilité :** l'email à afficher sur le CV (le champ est vide aujourd'hui), le téléphone (oui / non), l'URL GitHub (`github.com/Elie-E` ?), et ta mobilité (ex. « France · Mexique · Remote · International »).
