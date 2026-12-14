# Logo animé : idées d'amélioration

Point de départ (`src/components/AnimatedLogo.astro`) : un visage ASCII `( °_°)`, un bras `-` qui bouge, un laptop `_/`. Un cycle de 8 états (repos, tape, bug, concentration, solution, juge, échec, dort) change le visage et anime le bras ou le visage.

Aujourd'hui, **l'écran du laptop ne montre jamais rien** : tout se passe sur le visage. La plupart des idées viennent de là.

---

## A. Faire vivre l'écran (gros gain, peu d'effort)

Le laptop `_/` devient un vrai écran. À côté ou au-dessus, de petits glyphes montent et disparaissent, comme le « z » du sommeil :

| État | Ce que l'écran montre |
|---|---|
| tape | `{ }` `;` `//` `=>` qui apparaissent un par un |
| bug | `!` rouge ou `ERR`, le laptop clignote |
| concentration | spinner de compilation `⠋⠙⠹⠸` |
| solution | `✓` vert |
| échec | `✗` |
| dort | curseur `▌` qui clignote lentement |

C'est la même mécanique que le « z » qui existe déjà (`::after` + keyframes), sans nouveau composant.

## B. Raconter « from problem to production »

Aujourd'hui le cycle est une suite d'humeurs. On peut en faire une petite histoire qui colle au positionnement :

1. **bug** (`!`) → 2. **concentration** → 3. **solution** (`✓`) → 4. **ship** : une fusée `🚀` ou `↑ prod` qui part du laptop → 5. **repos** → **dort**.

On remplace « il juge » et « ça marche pas » (peu lisibles pour un visiteur) par « ship ». Le logo raconte alors le slogan du hero.

## C. Un agent qui propose, un humain qui décide

L'idée du site, c'est « l'IA propose, je décide ». Un mini-scénario de 3 à 4 secondes :

- un petit `[•_•]` (ou `🤖`) apparaît à droite du laptop et « souffle » une ligne de code ;
- le visage passe en `( ¬_¬)` (il relit) ;
- puis `✓` (accepté) ou `✗` (refusé, l'agent s'éclipse).

Le visage reste le personnage principal. C'est ce qui rend le logo spécifique à ton profil plutôt qu'un simple développeur qui code.

## D. Un bras plus crédible

- Le bras cycle entre `-`, `~`, `=`, `~` pendant la frappe, au lieu de seulement monter et descendre.
- Le laptop alterne `_/` et `_|` au rythme des touches.
- Des clignements d'yeux occasionnels : `°` → `-` pendant 150 ms, à intervalle irrégulier.

## E. Réactions à l'interaction

- **Survol** : le visage fait un clin d'œil `( ^_~)` et la frappe s'accélère, au lieu de seulement agrandir le logo.
- **Les yeux suivent la souris** : la pupille `°` se décale à gauche ou à droite (3 variantes de texte suffisent).
- **Clic sur le logo** : petit easter egg (café `☕`, ou le visage salue `( ^_^)ノ`).
- **Événements du site** : téléchargement du CV → visage content ; message de contact envoyé → état « solution ». Un événement DOM suffit.

## F. Couleur selon l'état

Aujourd'hui le dégradé reste émeraude tout le temps. On peut changer une variable CSS par état : rouge doux sur bug, ambre sur concentration, vert sur solution, violet sur agent (même violet que la section « AI agents » de la home). Un léger halo (`text-shadow`) sur « solution » et « ship ».

## G. Robustesse (à faire de toute façon)

- Mettre l'animation en pause quand l'onglet est caché (`visibilitychange`) ou que le logo est hors écran.
- Le `aria-label` est « Accueil » en dur : le traduire (Home / Accueil / Inicio).
- La règle `prefers-reduced-motion` vise `.laptop::after` qui n'existe pas encore : à aligner quand on ajoutera les glyphes de l'écran.
- Sur mobile, garder le logo compact : visage + laptop, glyphes plus petits.

---

## Recommandation

Dans cet ordre, du meilleur rapport effet / effort au plus ambitieux :

1. **A** (écran qui vit) + **F** (couleurs par état) : le logo devient lisible sans changer son idée.
2. **B** (histoire jusqu'à la prod) : remplace deux états peu clairs.
3. **E** (clin d'œil au survol, yeux qui suivent la souris) : le détail qui donne envie de jouer avec.
4. **C** (agent qui propose) : le plus original, mais à faire une fois que A est en place.
5. **G** en même temps que le reste.

Tout reste en texte et en CSS, sans image ni bibliothèque.

---

## Implémenté

Les deux versions coexistent : `AnimatedLogoClassic.astro` (l'ancienne, inchangée) et `AnimatedLogoV2.astro` (toutes les idées A à G). `AnimatedLogo.astro` choisit laquelle afficher.

Pour basculer : modifier la constante `LOGO_VARIANT` (`'classic'` ou `'v2'`) en haut de `src/components/AnimatedLogo.astro`.

Pour figer la v2 sur un état (captures, tests) : `?logo-state=bug` dans l'URL (idle, typing, bug, focus, solution, suggest, review, accept, reject, rewrite, ship, sleep, happy, coffee).
