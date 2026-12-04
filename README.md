# Charte graphique — Compagnie d'archers de Pontoise

Couleurs, typographie, logos et styles de base communs aux sites de la
compagnie : la vitrine `arcpontoise.fr`,
[infos](https://github.com/arcpontoise/infos),
[palmares](https://github.com/arcpontoise/palmares) et
[drop](https://github.com/arcpontoise/drop).

La page de démonstration est publiée sur <https://charte.arcpontoise.fr/> à
partir de `index.html`.

## Contenu

| Chemin | Rôle |
| --- | --- |
| `tokens.yaml` | Source unique des couleurs, polices et mesures |
| `css/tokens.css` | Variables CSS **générées** depuis `tokens.yaml`, ne pas modifier à la main |
| `css/charte.css` | Styles de base et composants communs (stylelint `standard`) |
| `fonts/` | Polices Inter (texte), Space Grotesk (titres) et Caveat (manuscrite), licences OFL dans `fonts/OFL-*.txt` |
| `img/` | Blason, bandeaux FFTA, label Ambition, décor |
| `index.html` | Page de démonstration (nuancier, composants, menu) |
| `scripts/build_tokens.py` | Génération et vérification de `css/tokens.css` |
| `menu.yaml` | Source unique du menu commun à tous les sites |
| `recherche.yaml` | Index lus et synonymes de la recherche commune |
| `src/arc-menu.js` | Composant `<arc-menu>` (ESLint) |
| `src/arc-recherche.js` | Composant `<arc-recherche>` (ESLint) |
| `js/menu.js`, `menu.json` | Menu et recherche **générés** depuis `menu.yaml`, `recherche.yaml` et `src/`, ne pas modifier à la main |
| `scripts/build_menu.py` | Validation de `menu.yaml` et `recherche.yaml`, génération et vérification de `js/menu.js` et `menu.json` |

## Principes

- Thème « Sport + Héritage » (2026) à l'écran : fond bleu nuit `--bg`,
  blocs `--card` aux coins arrondis, texte clair `--ink`, accent jaune
  `--accent` (liens, boutons, repères) avec un texte `--on-accent` sur fond
  jaune.
- Titres en Space Grotesk (`--font-heading`, `--heading`), texte en Inter
  (`--font-body`), accent manuscrit en Caveat (classe `.manuscrit`).
- **Impression et PDF** : la section `print` de `tokens.yaml` rend, dans
  `@media print`, la palette claire d'avant 2026 (fond blanc cassé, texte bleu
  nuit, bandeaux bleu foncé, titres en capitales). Les décors propres à
  l'écran (logo sur pastille, en-tête sans filet, blocs sans barre latérale)
  sont dans le bloc `@media screen` de `css/charte.css`. Les PDF générés
  utilisent Inter (`--font-print`), embarquée dans la charte : leur rendu est
  identique quelle que soit la machine de build.
- `--gray-soft` est réservé aux éléments non textuels : son contraste est
  insuffisant pour du texte.
- Les variables CSS et les clés de `tokens.yaml` sont en anglais, les classes
  en français.
- Point de rupture unique à **600 px** pour le contenu (les variables CSS ne
  sont pas utilisables dans les media queries). Seul le menu commun bascule en
  mode mobile sous **1200 px**, largeur sous laquelle ses entrées ne tiennent
  plus sur une ligne à côté de la marque.

## Utilisation dans un autre site

La charte est publiée sur **<https://charte.arcpontoise.fr/>** et chargée
directement par chaque site. Une modification de la charte s'applique ainsi à
tous les sites sans les reconstruire (cache GitHub Pages d'environ 10 minutes).

Charger les deux feuilles dans cet ordre, puis les styles propres au site :

```html
<link rel="stylesheet" href="https://charte.arcpontoise.fr/css/tokens.css">
<link rel="stylesheet" href="https://charte.arcpontoise.fr/css/charte.css">
```

Logos et images sont disponibles de la même façon, par exemple
`https://charte.arcpontoise.fr/img/logo.png`.

Pour un site qui définit une politique CSP, autoriser l'hôte de la charte :

```text
style-src 'self' https://charte.arcpontoise.fr;
font-src 'self' https://charte.arcpontoise.fr;
img-src 'self' https://charte.arcpontoise.fr;
script-src 'self' https://charte.arcpontoise.fr;
```

### Règles de compatibilité

Tous les sites suivant la branche `main` en direct, une modification ne doit
jamais casser un site existant :

- ne jamais renommer ni supprimer une variable ou une classe sans avoir migré
  tous les sites ;
- ajouter plutôt que modifier : nouvelle variable, nouvelle classe, nouvelle
  variante ;
- en cas de rupture inévitable, publier la nouvelle version sous un chemin
  dédié (`/v2/`) et migrer les sites un par un ;
- vérifier la page de démonstration après chaque modification.

La branche `main` est protégée : toute modification passe par une pull request
dont la CI doit être verte.

### Fichiers générés

Les PDF figent la charte au moment de leur génération. Après chaque
déploiement de la charte, le job `rebuild` du workflow relance donc le build
des dépôts qui en produisent, en leur transmettant le commit de la charte
(`charte_ref`). La liste de ces dépôts est la matrice du job `rebuild`.

Ce déclenchement utilise le secret `CHARTE_DISPATCH_TOKEN` : un jeton
*fine-grained* limité aux dépôts cibles, avec la seule permission
**Actions : Read and write**. Penser à le renouveler avant son expiration.

### Sites utilisant la charte

| Site | Dépôt |
| --- | --- |
| `arcpontoise.fr` | [arcpontoise.github.io](https://github.com/arcpontoise/arcpontoise.github.io) |
| `infos.arcpontoise.fr` | [infos](https://github.com/arcpontoise/infos) |
| `arcpontoise.fr/palmares` | [palmares](https://github.com/arcpontoise/palmares) |
| `drop.arcpontoise.fr` | [drop](https://github.com/arcpontoise/drop) |

## Composants disponibles

| Classe | Usage |
| --- | --- |
| `header.site`, `.entete-flex`, `.logo`, `.manuscrit`, `.titre`, `.sous-titre` | Bandeau d'en-tête |
| `arc-menu`, `.menu-global` | Menu commun aux sites (voir ci-dessous) |
| `nav.site` (lien actif via `aria-current`) | Barre de navigation propre au site, pleine largeur sous l'en-tête |
| `.gabarit`, `.gabarit.etroit` | Largeur de contenu (1240 px, 720 px) |
| `footer.site`, `.fil` | Pied de page, fil d'Ariane |
| `.stats-refus` | Bouton « Refuser la mesure d'audience » du pied de page (script `stats.js` du dépôt [stats](https://github.com/arcpontoise/stats)) |
| `.carte`, `.carte.accent` | Bloc de contenu |
| `.chiffres` / `.chiffre` | Indicateurs chiffrés |
| `.tuiles` | Grille de liens |
| `.liste-info` | Bloc d'informations à puces |
| `.table-wrap`, `tr.grand`, `.num` | Tableaux |
| `.formulaire` (sur le conteneur) | Champs, libellés et boutons d'un formulaire |
| `.bouton`, `.secondaire` | Bouton ou lien isolé |
| `.discret`, `.succes`, `.attention`, `.erreur` | Messages |
| `.medaille-or`, `.medaille-argent`, `.medaille-bronze` | Podiums |

## Menu commun

Tous les sites affichent le même menu, décrit une seule fois dans `menu.yaml`.
Chaque entrée a un identifiant et soit un lien direct (`lien`), soit une liste
de liens (`liens`) présentée en menu déroulant. `scripts/build_menu.py` valide
le fichier (identifiants uniques, liens en `https://` uniquement, aucune clé
inconnue) et génère :

- `js/menu.js`, le composant `<arc-menu>` pour les sites statiques ;
- `menu.json`, les mêmes données pour les sites rendus côté serveur.

Comme les feuilles de style, ces fichiers sont chargés en direct : une
modification du menu apparaît sur tous les sites sans les reconstruire.

| Identifiant | Entrée |
| --- | --- |
| `accueil` | Accueil |
| `compagnie` | La compagnie |
| `pratiquer` | Pratiquer |
| `inscrire` | S'inscrire |
| `competitions` | Compétitions |
| `archers` | Espace archers |
| `contact` | Contact (bouton) |

### Sites statiques

Placer le composant dans l'en-tête, à côté de la marque. L'attribut `actuel`
reçoit l'identifiant de l'entrée à mettre en évidence. Les liens contenus dans
l'élément servent de repli tant que le script n'est pas chargé :

```html
<script src="https://charte.arcpontoise.fr/js/menu.js" defer></script>

<header class="site">
  <div class="gabarit entete-flex">
    <div><!-- logo, titre --></div>
    <arc-menu actuel="competitions">
      <a href="https://arcpontoise.fr/">Accueil</a>
      <a href="https://contact.arcpontoise.fr/">Contact</a>
    </arc-menu>
  </div>
</header>
<nav class="site"><!-- navigation propre au site --></nav>
```

Les menus déroulants sont des éléments `<details>` natifs portant le même
attribut `name` : ils s'ouvrent, se ferment et restent exclusifs sans
JavaScript. Le script ajoute seulement le bouton « Menu » du mode mobile et la
fermeture par la touche Échap ou par un clic à l'extérieur.

L'attribut facultatif `site` reçoit l'adresse où le site vitrine est
réellement publié. Les liens du menu vers `https://arcpontoise.fr` pointent
alors vers cette adresse, chemin conservé. Ainsi, la vitrine publiée sur
`https://arcpontoise.github.io` garde ses visiteurs tant que le domaine
`arcpontoise.fr` sert encore l'ancien site :

```html
<arc-menu actuel="compagnie" site="https://arcpontoise.github.io">
```

Seules les adresses en `https://` sont acceptées, plus, pour un essai sur le
réseau local, `http://` vers cette machine (`localhost`), une adresse IPv4
privée (`10.*`, `172.16.*` à `172.31.*`, `192.168.*`) ou un nom de machine
du réseau local (nom sans point, ou en `.local`, `.lan`, `.home.arpa`,
`.internal`). Les autres sites (infos, palmarès,
drop) ne le renseignent pas : leurs liens
mènent à `arcpontoise.fr`. Une fois le domaine basculé, l'attribut devient
sans effet.

### Sites rendus côté serveur

drop et le formulaire de contact lisent `menu.json` (avec un cache et une
copie de secours) et produisent le même balisage, sans attribut `data-js`. Le
bouton du mode mobile y est remplacé par une case à cocher et son libellé, ce
qui le rend fonctionnel sans JavaScript :

```html
<nav class="menu-global" aria-label="Sites de la compagnie">
  <input type="checkbox" id="menu-global-interrupteur" class="menu-interrupteur">
  <label for="menu-global-interrupteur" class="menu-ouvrir">Menu</label>
  <ul class="menu-liste">
    <li class="menu-entree"><a class="menu-lien" href="…">Accueil</a></li>
    <li class="menu-entree menu-actuel">
      <details class="menu-groupe" name="menu-global">
        <summary class="menu-lien" aria-current="true">Compétitions</summary>
        <div class="menu-panneau">
          <p class="menu-origine">Palmarès et calendrier</p>
          <ul>
            <li>
              <a class="menu-item" href="…">
                <span class="menu-titre">Palmarès</span>
                <span class="menu-desc">Les résultats des archers</span>
              </a>
            </li>
          </ul>
        </div>
      </details>
    </li>
    <li class="menu-entree"><a class="menu-contact" href="…">Contact</a></li>
  </ul>
</nav>
```

L'administration de drop n'affiche pas ce menu, seulement un lien de retour
vers le site de la compagnie.

### Sécurité

- `menu.yaml` est la seule source : toute modification passe par une pull
  request, comme le reste de la charte.
- Le composant construit le DOM avec `createElement` et `textContent`, sans
  jamais interpréter de HTML ; le rendu serveur échappe les textes (Jinja2).
- Seuls les liens en `https://` sont acceptés à la génération.
- Une politique CSP doit autoriser le script :
  `script-src 'self' https://charte.arcpontoise.fr`.

## Recherche commune

Le composant `<arc-menu>` place une loupe juste avant le bouton Contact
(entrée « Rechercher » dans le panneau du mode mobile). La touche `/` ouvre
aussi la recherche, sauf pendant une saisie. Elle s'affiche dans une boîte de
dialogue au-dessus de la page et cherche sur tous les sites à la fois.

Au premier usage, le composant charge le fichier `recherche.json` publié par
chaque site et listé dans `recherche.yaml` (vitrine, infos, palmarès). Un
site injoignable n'empêche pas de chercher dans les autres. Chaque fichier
suit ce format :

```json
{
  "version": 1,
  "site": "Informations pratiques",
  "adresse": "https://infos.arcpontoise.fr/",
  "pages": [
    {
      "titre": "Tarifs des licences 2027",
      "adresse": "https://infos.arcpontoise.fr/tarifs/",
      "rubrique": "Tarifs",
      "resume": "Prix des licences 2027 par catégorie…",
      "texte": "Texte de la page, 6 000 caractères au plus"
    }
  ]
}
```

La recherche se fait dans le navigateur, sans serveur. Elle tolère les
fautes courantes :

- accents, majuscules et ponctuation ignorés ;
- singulier et pluriel confondus ;
- début de mot accepté (`inscri`) ;
- une lettre de travers à partir de 4 lettres, deux à partir de 8
  (`tarrif`, `beursaut`, `keerstok`) ;
- synonymes de `recherche.yaml` : un mot trouve aussi les autres mots de son
  groupe (`prix` trouve les tarifs, `horaires` le planning).

Le titre compte plus que la rubrique et le résumé, eux-mêmes plus que le
texte. Tous les mots doivent être trouvés ; sinon, les pages qui en
contiennent le plus sont proposées comme résultats approchants. Les flèches
passent du champ aux résultats, Entrée ouvre le premier, Échap ferme.

### Mesure des recherches

Sur un site où la mesure d'audience est active (`stats.js` du dépôt
[stats](https://github.com/arcpontoise/stats), qui ne s'exécute que sur les
adresses publiées), chaque recherche est enregistrée dans Matomo comme une
« recherche sur le site », avec son nombre de résultats : elle apparaît dans
le site Matomo du site et dans « Ensemble des sites ». Les résultats
approchants comptent pour zéro, pour faire ressortir les recherches sans
réponse.

- Une recherche n'est envoyée qu'une fois terminée : à l'ouverture d'un
  résultat ou à la fermeture de la fenêtre, jamais lettre par lettre, et une
  seule fois pour un même texte.
- Elle est mise en minuscules et limitée à 100 caractères. Les recherches de
  moins de 3 caractères ne sont pas envoyées.
- Les suites de 5 chiffres ou plus (numéros de licence, de téléphone) sont
  remplacées par `#` ; une recherche contenant une adresse électronique
  (`@`) n'est pas envoyée.
- Un visiteur qui a refusé la mesure d'audience n'envoie rien : Matomo
  applique son refus.

Sur un site doté d'une politique CSP, `connect-src` doit autoriser
`https://arcpontoise.fr` et `https://infos.arcpontoise.fr`. Les résultats ne
sont construits qu'avec `textContent`, et seuls les liens en `https://` des
index sont repris.

## Correspondance avec les anciens noms

Les sites existants utilisent quelques noms différents, à remplacer lors de
leur migration :

| Ancien nom | Site | Nom dans la charte |
| --- | --- | --- |
| `--fond` | infos, palmares | `--bg` |
| `--carte` | infos, palmares | `--card` |
| `--filet` | infos, palmares | `--border` |
| `--encre`, `--bleu-fonce` | infos, palmares | `--ink` |
| `--bleu`, `--bleu-moyen` | infos, palmares | `--blue`, `--blue-mid` |
| `--gris`, `--gris-doux` | infos, palmares, drop | `--gray`, `--gray-soft` |
| `--rouge` | infos | `--danger` |
| `--grand` | palmares | `--highlight` |
| `--m0` à `--m3` | palmares | `--accent`, `--gold`, `--silver`, `--bronze` |
| `--encre`, `--bleu`, `--bleu-moyen` | drop | `--ink`, `--blue`, `--blue-mid` |
| `.card`, `.muted`, `.error`, `.success`, `.subtitle` | drop | `.carte`, `.discret`, `.erreur`, `.succes`, `.sous-titre` |
| `.info-list` | drop | `.liste-info` |
| `.saisons` | palmares | `.tuiles` |
| `button.secondary` | drop | `button.secondaire` |
| `header`, `footer` (sans classe) | infos, drop | `header.site`, `footer.site` |

## Modifier la charte

```bash
python -m venv .venv
. .venv/bin/activate
pip install -r requirements.txt
npm ci
# edit tokens.yaml, then:
python scripts/build_tokens.py
# edit menu.yaml or src/arc-menu.js, then:
python scripts/build_menu.py
yamllint .
ruff check scripts && ruff format --check scripts
npm run lint:css
npm run lint:js
npm run lint:md
```

La CI refuse une modification de `tokens.yaml`, `menu.yaml` ou
`src/arc-menu.js` sans régénération des fichiers correspondants. Une fois la
pull request fusionnée, la modification est en ligne pour tous les sites en
quelques minutes.

## Licence

Code sous licence GPL-3.0 (voir `LICENSE`). Les polices Caveat et Inter sont
sous licence SIL OFL 1.1. Le blason, les bandeaux FFTA et le label Ambition
restent la propriété de leurs titulaires et ne sont pas couverts par la licence
du dépôt.
