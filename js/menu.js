/*
 * Menu commun - Compagnie d'archers de Pontoise
 * GENERATED FILE: edit menu.yaml, recherche.yaml or src/, then run scripts/build_menu.py
 */
(() => {
"use strict";
const ARC_MENU = {"libelle":"Sites de la compagnie","entrees":[{"id":"accueil","libelle":"Accueil","lien":"https://arcpontoise.fr/"},{"id":"compagnie","libelle":"La compagnie","liens":[{"libelle":"Histoire","lien":"https://arcpontoise.fr/histoire/","description":"Les origines et les traditions de la compagnie"},{"libelle":"Les Roy et le bureau","lien":"https://arcpontoise.fr/les-roy-et-le-bureau/","description":"Celles et ceux qui font vivre la compagnie"},{"libelle":"Les encadrants","lien":"https://arcpontoise.fr/team/","description":"L'équipe qui anime les séances"},{"libelle":"Actualités","lien":"https://arcpontoise.fr/articles/","description":"Concours, événements et vie de la compagnie"},{"libelle":"Galeries photo","lien":"https://arcpontoise.fr/galeries/","description":"Les photos de nos concours et événements"}],"origine":"arcpontoise.fr"},{"id":"pratiquer","libelle":"Pratiquer","liens":[{"libelle":"Toutes les pratiques","lien":"https://arcpontoise.fr/pratiquer/","description":"Les disciplines de la compagnie en un coup d'œil"},{"libelle":"Tir en salle","lien":"https://arcpontoise.fr/pratiquer/tir-en-salle/","description":"Gymnase Marie Laurencin et salle d'armes"},{"libelle":"Tir extérieur","lien":"https://arcpontoise.fr/pratiquer/tir-exterieur/","description":"Le terrain extérieur"},{"libelle":"Tir Beursault","lien":"https://arcpontoise.fr/pratiquer/tir-beursault/","description":"Le tir traditionnel au jeu d'arc"},{"libelle":"Parcours","lien":"https://arcpontoise.fr/pratiquer/parcours/","description":"Le tir en pleine nature"},{"libelle":"Plan d'accès","lien":"https://arcpontoise.fr/plan-dacces/","description":"Rejoindre nos lieux de pratique"},{"libelle":"Questions fréquentes","lien":"https://arcpontoise.fr/foire-aux-questions/","description":"Les réponses aux questions courantes"}],"origine":"arcpontoise.fr"},{"id":"inscrire","libelle":"S'inscrire","liens":[{"libelle":"Planning des cours","lien":"https://infos.arcpontoise.fr/planning/","description":"Les créneaux de la saison"},{"libelle":"Tarifs","lien":"https://infos.arcpontoise.fr/tarifs/","description":"Licence et cotisation"},{"libelle":"Calculer sa cotisation","lien":"https://infos.arcpontoise.fr/calculateur/","description":"Le montant selon votre situation"},{"libelle":"Plaquette","lien":"https://infos.arcpontoise.fr/plaquette/","description":"La présentation de la compagnie à télécharger"}],"origine":"infos.arcpontoise.fr"},{"id":"competitions","libelle":"Compétitions","liens":[{"libelle":"Palmarès","lien":"https://arcpontoise.fr/palmares/","description":"Les résultats des archers de la compagnie"},{"libelle":"Palmarès national","lien":"https://arcpontoise.fr/palmares/national.html","description":"Podiums et classements aux championnats de France"},{"libelle":"Records","lien":"https://arcpontoise.fr/palmares/records.html","description":"Les meilleurs scores par discipline"},{"libelle":"Distinctions","lien":"https://arcpontoise.fr/palmares/distinctions.html","description":"Badges et écussons obtenus"}],"origine":"Palmarès de la compagnie"},{"id":"archers","libelle":"Espace archers","lien":"https://drop.arcpontoise.fr/"},{"id":"contact","libelle":"Contact","lien":"https://contact.arcpontoise.fr/","style":"bouton"}]};

// Shared navigation menu of the club's sites, rendered from ARC_MENU (menu.yaml).
//
// Usage: <arc-menu actuel="competitions">fallback links</arc-menu>
// Optional site="https://arcpontoise.github.io": links to the main site
// (MAIN_SITE) point to that address instead, keeping their path. A copy of
// the main site published elsewhere (preview before the DNS switch) thus
// keeps its visitors on it.
// The markup is the same as the server-side rendering done by drop (see the
// README): dropdowns are native <details> elements sharing a name, so they
// open, close and stay exclusive without JavaScript. This script only adds
// the mobile "Menu" toggle and closes menus on outside click or Escape.
// It also places the shared search button before Contact (see
// src/arc-recherche.js, bundled in the same js/menu.js).
// Built with DOM APIs and textContent only: no HTML string is ever parsed.

const MOBILE_QUERY = "(max-width: 1200px)";
const MAIN_SITE = "https://arcpontoise.fr";
let navCount = 0;

function el(tag, attributes = {}, children = []) {
  const node = document.createElement(tag);
  for (const [name, value] of Object.entries(attributes)) {
    if (value !== null && value !== undefined) {
      node.setAttribute(name, value);
    }
  }
  node.append(...children);
  return node;
}

// Plain http is accepted only for a preview on the local network
// (python -m http.server): this machine, a private IPv4 address, or a LAN
// host name (single label, .local, .lan, .home.arpa, .internal).
const PRIVATE_IPV4 = /^(127|10)\.|^192\.168\.|^172\.(1[6-9]|2\d|3[01])\./;
const LAN_NAME = /^[a-z0-9-]+$|\.(local|lan|home\.arpa|internal)$/;

function isLocalHost(hostname) {
  if (/^\d+\.\d+\.\d+\.\d+$/.test(hostname)) {
    return PRIVATE_IPV4.test(hostname);
  }
  return hostname === "localhost" || LAN_NAME.test(hostname);
}

// Base address given by the site attribute, or null when absent or invalid
function siteBase(value) {
  if (!value) {
    return null;
  }
  try {
    const url = new URL(value);
    const local = url.protocol === "http:" && isLocalHost(url.hostname);
    return url.protocol === "https:" || local ? url.origin + url.pathname.replace(/\/$/, "") : null;
  } catch {
    return null;
  }
}

function localLink(href, base) {
  const onMainSite = href === MAIN_SITE || href.startsWith(`${MAIN_SITE}/`);
  if (!base || !onMainSite) {
    return href;
  }
  return base + (href.slice(MAIN_SITE.length) || "/");
}

function buildEntry(entry, current, groupName, base) {
  const isCurrent = entry.id === current;
  const item = el("li", { class: isCurrent ? "menu-entree menu-actuel" : "menu-entree" });
  const currentAttr = isCurrent ? "true" : null;

  if (!entry.liens) {
    const linkClass = entry.style === "bouton" ? "menu-contact" : "menu-lien";
    item.append(el("a", { class: linkClass, href: localLink(entry.lien, base), "aria-current": currentAttr }, [entry.libelle]));
    return item;
  }

  const links = entry.liens.map((link) => {
    const parts = [el("span", { class: "menu-titre" }, [link.libelle])];
    if (link.description) {
      parts.push(el("span", { class: "menu-desc" }, [link.description]));
    }
    return el("li", {}, [el("a", { class: "menu-item", href: localLink(link.lien, base) }, parts)]);
  });
  const panel = el("div", { class: "menu-panneau" });
  if (entry.origine) {
    panel.append(el("p", { class: "menu-origine" }, [entry.origine]));
  }
  panel.append(el("ul", {}, links));
  item.append(
    el("details", { class: "menu-groupe", name: groupName }, [
      el("summary", { class: "menu-lien", "aria-current": currentAttr }, [entry.libelle]),
      panel,
    ]),
  );
  return item;
}

function setMobileOpen(nav, open) {
  const button = nav.querySelector(".menu-bouton");
  button.setAttribute("aria-expanded", String(open));
  button.textContent = open ? "Fermer" : "Menu";
  nav.toggleAttribute("data-ouvert", open);
}

function closeGroups(nav) {
  for (const group of nav.querySelectorAll("details[open]")) {
    group.open = false;
  }
}

// The shared search (<arc-recherche>, src/arc-recherche.js), placed just
// before the Contact button
function searchEntry(base) {
  return el("li", { class: "menu-entree menu-entree-recherche" }, [
    el("arc-recherche", { site: base }),
  ]);
}

function buildNav(menu, current, base) {
  navCount += 1;
  const listId = `menu-global-${navCount}`;
  const groupName = `menu-global-${navCount}`;
  const entries = menu.entrees.map((entry) => buildEntry(entry, current, groupName, base));
  const contact = menu.entrees.findIndex((entry) => entry.style === "bouton");
  entries.splice(contact === -1 ? entries.length : contact, 0, searchEntry(base));
  const list = el("ul", { class: "menu-liste", id: listId }, entries);
  const button = el(
    "button",
    { type: "button", class: "menu-bouton", "aria-expanded": "false", "aria-controls": listId },
    ["Menu"],
  );
  const nav = el("nav", { class: "menu-global", "aria-label": menu.libelle, "data-js": "" }, [
    button,
    list,
  ]);

  button.addEventListener("click", () => {
    setMobileOpen(nav, button.getAttribute("aria-expanded") !== "true");
  });
  nav.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") {
      return;
    }
    const group = event.target.closest("details[open]");
    if (group) {
      group.open = false;
      group.querySelector("summary").focus();
    } else if (nav.hasAttribute("data-ouvert")) {
      setMobileOpen(nav, false);
      button.focus();
    }
  });
  return nav;
}

// Clicking anywhere outside a menu closes its dropdowns and its mobile panel
document.addEventListener("click", (event) => {
  for (const nav of document.querySelectorAll(".menu-global[data-js]")) {
    if (!nav.contains(event.target)) {
      closeGroups(nav);
      if (nav.hasAttribute("data-ouvert")) {
        setMobileOpen(nav, false);
      }
    }
  }
});

// Back to the desktop layout: never leave the mobile panel open behind it
window.matchMedia(MOBILE_QUERY).addEventListener("change", (event) => {
  if (!event.matches) {
    for (const nav of document.querySelectorAll(".menu-global[data-ouvert]")) {
      setMobileOpen(nav, false);
    }
  }
});

class ArcMenu extends HTMLElement {
  connectedCallback() {
    if (this.querySelector(":scope > .menu-global")) {
      return;
    }
    const base = siteBase(this.getAttribute("site"));
    this.replaceChildren(buildNav(ARC_MENU, this.getAttribute("actuel") || "", base));
  }
}

if (!customElements.get("arc-menu")) {
  customElements.define("arc-menu", ArcMenu);
}
})();
(() => {
"use strict";
const ARC_RECHERCHE = {"index":["https://arcpontoise.fr/recherche.json","https://infos.arcpontoise.fr/recherche.json","https://arcpontoise.fr/palmares/recherche.json"],"synonymes":[["tarif","prix","cotisation","licence","cout","montant","inscription"],["planning","horaire","creneau","calendrier","seance"],["entraineur","encadrant","moniteur","coach","entrainement"],["palmares","resultat","podium","medaille","classement"],["contact","courriel","mail","email","telephone"],["acces","adresse","plan","itineraire","venir"],["photo","galerie","album"],["actualite","article","nouvelle"],["parcours","nature","3d","campagne"],["salle","gymnase","interieur"],["exterieur","terrain","fita","tae"],["debutant","decouverte","initiation","essai"],["jeune","enfant","poussin","benjamin","minime","cadet"]]};

// Shared search of the club's sites, configured by ARC_RECHERCHE (recherche.yaml).
//
// <arc-menu> places an <arc-recherche> element among its entries: a button
// that opens a dialog. On first use, the dialog loads the recherche.json
// file published by each site, then searches them in the browser while the
// visitor types: accents and case are ignored, singular and plural match,
// the start of a word is enough, one or two wrong letters are tolerated
// (depending on the length of the word) and the synonyms of recherche.yaml
// widen the query. The search itself runs in the page.
// Where the audience measurement of the site runs (stats.js of
// arcpontoise/stats, which defines window._paq on the published sites
// only), a search is recorded as a Matomo site search once it is over: when
// a result is opened or the dialog is closed, never letter by letter. Long
// runs of digits (licence or phone numbers) are masked and a query holding
// an e-mail address is not sent; Matomo itself honours the visitor's
// opt-out.
// The "/" key opens the search from anywhere on the page.
// Built with DOM APIs and textContent only: no HTML string is ever parsed.

const MAIN_SITE = "https://arcpontoise.fr";
const MAX_RESULTS = 12;
const DELAY_MS = 80;
// Results far below the best one are noise (a synonym found once in a text)
const MIN_SHARE = 0.25;
// Weight of a word depending on where it is found in a page
const FIELDS = [
  ["titre", 8],
  ["rubrique", 3],
  ["resume", 3],
  ["texte", 1],
];
const STOP_WORDS = new Set([
  "au", "aux", "avec", "ce", "ces", "dans", "de", "des", "du", "en", "est", "et", "il",
  "la", "le", "les", "leur", "ou", "par", "pas", "pour", "qu", "que", "qui", "sa",
  "se", "ses", "son", "sur", "un", "une", "vos", "votre",
]);
const SVG_NS = "http://www.w3.org/2000/svg";

let dialog = null;
let loading = null;
const documents = [];
let vocabulary = [];
let failures = 0;
// Last search sent to the audience measurement
let reported = "";
const MIN_REPORTED = 3;
const MAX_REPORTED = 100;
const matchCache = new Map();

function el(tag, attributes = {}, children = []) {
  const node = document.createElement(tag);
  for (const [name, value] of Object.entries(attributes)) {
    if (value !== null && value !== undefined) {
      node.setAttribute(name, value);
    }
  }
  node.append(...children);
  return node;
}

// --- Text processing -------------------------------------------------------

// Lowercase, without accents nor punctuation: "Tir à l'arc" -> "tir a l arc"
function normalize(text) {
  return text
    .toLowerCase()
    .replace(/œ/g, "oe")
    .replace(/æ/g, "ae")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

// Plural to singular, roughly: enough for the words of these sites
function stem(word) {
  if (word.length > 4 && word.endsWith("aux")) {
    return `${word.slice(0, -3)}al`;
  }
  if (word.length > 3 && (word.endsWith("s") || word.endsWith("x"))) {
    return word.slice(0, -1);
  }
  return word;
}

function words(text) {
  return normalize(text)
    .split(" ")
    .filter((word) => (word.length > 1 || /\d/.test(word)) && !STOP_WORDS.has(word))
    .map(stem);
}

// Allowed spelling mistakes: none for short words, then one, then two
function tolerance(word) {
  if (word.length < 4) {
    return 0;
  }
  return word.length < 8 ? 1 : 2;
}

// Optimal string alignment distance (a swap of two letters counts once),
// abandoned as soon as it exceeds max
function distance(a, b, max) {
  if (Math.abs(a.length - b.length) > max) {
    return max + 1;
  }
  let before = null;
  let previous = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i += 1) {
    const current = [i];
    let best = i;
    for (let j = 1; j <= b.length; j += 1) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      let value = Math.min(previous[j] + 1, current[j - 1] + 1, previous[j - 1] + cost);
      if (before && i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        value = Math.min(value, before[j - 2] + 1);
      }
      current.push(value);
      best = Math.min(best, value);
    }
    if (best > max) {
      return max + 1;
    }
    before = previous;
    previous = current;
  }
  return previous[b.length];
}

// Words of the indexes close to a word of the query, with a quality (0 to 1)
function closeWords(word) {
  if (matchCache.has(word)) {
    return matchCache.get(word);
  }
  const max = tolerance(word);
  const found = new Map();
  for (const known of vocabulary) {
    if (known === word) {
      found.set(known, 1);
    } else if (word.length >= 3 && known.startsWith(word)) {
      found.set(known, 0.7);
    } else if (max > 0) {
      const gap = distance(word, known, max);
      if (gap <= max) {
        found.set(known, gap === 1 ? 0.6 : 0.4);
      }
    }
  }
  matchCache.set(word, found);
  return found;
}

const SYNONYMS = new Map();
for (const group of ARC_RECHERCHE.synonymes) {
  const stems = group.map(stem);
  for (const word of stems) {
    SYNONYMS.set(word, stems.filter((other) => other !== word));
  }
}

// A word of the query and its synonyms, with the quality of each
function variants(word) {
  const all = new Map([[word, 1]]);
  for (const synonym of SYNONYMS.get(word) || []) {
    all.set(synonym, 0.9);
  }
  // The start of a word, or a misspelt word, still finds the synonyms of the
  // word it stands for: "inscri" or "inscripsion" find the prices
  if (!SYNONYMS.has(word)) {
    const max = tolerance(word);
    for (const [known, others] of SYNONYMS) {
      const prefix = word.length >= 3 && known.startsWith(word);
      if (prefix || (max > 0 && distance(word, known, max) <= max)) {
        for (const synonym of [known, ...others]) {
          all.set(synonym, Math.max(all.get(synonym) || 0, prefix ? 0.7 : 0.8));
        }
      }
    }
  }
  return all;
}

// Score of a document for one word of the query, 0 when absent
function wordScore(doc, word) {
  let best = 0;
  for (const [variant, variantQuality] of variants(word)) {
    for (const [known, quality] of closeWords(variant)) {
      const weight = doc.poids.get(known);
      if (weight) {
        best = Math.max(best, weight * quality * variantQuality);
      }
    }
  }
  return best;
}

// Every word must be found; without any such page, the pages that contain
// the most words of the query are shown as approximate results
function search(query) {
  const terms = [...new Set(words(query))];
  if (!terms.length) {
    return { results: [], approximate: false };
  }
  const scored = documents.map((doc) => {
    const scores = terms.map((term) => wordScore(doc, term));
    return {
      doc,
      found: scores.filter((score) => score > 0).length,
      score: scores.reduce((sum, score) => sum + score, 0),
    };
  });
  const order = (a, b) => b.found - a.found || b.score - a.score;
  const best = (list) => {
    const sorted = list.sort(order);
    const floor = sorted.length ? sorted[0].score * MIN_SHARE : 0;
    return sorted.filter((entry) => entry.score >= floor).slice(0, MAX_RESULTS);
  };
  const complete = scored.filter((entry) => entry.found === terms.length);
  if (complete.length) {
    return { results: best(complete), approximate: false };
  }
  const partial = scored.filter((entry) => entry.found > 0);
  return { results: best(partial), approximate: partial.length > 0 };
}

// --- Indexes ---------------------------------------------------------------

function isText(value) {
  return typeof value === "string";
}

// Only https links are kept from an index: never a javascript: URL
function safeUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === "https:" ? url.href : null;
  } catch {
    return null;
  }
}

function addIndex(data) {
  if (!data || data.version !== 1 || !Array.isArray(data.pages)) {
    throw new Error("unexpected index format");
  }
  const site = isText(data.site) ? data.site : "";
  for (const page of data.pages) {
    const adresse = page && safeUrl(page.adresse);
    if (!adresse || !isText(page.titre)) {
      continue;
    }
    const poids = new Map();
    for (const [field, weight] of FIELDS) {
      for (const word of isText(page[field]) ? words(page[field]) : []) {
        poids.set(word, Math.max(poids.get(word) || 0, weight));
      }
    }
    documents.push({
      titre: page.titre,
      adresse,
      rubrique: isText(page.rubrique) ? page.rubrique : "",
      resume: isText(page.resume) ? page.resume : "",
      site,
      poids,
    });
  }
}

function loadIndexes() {
  if (!loading) {
    loading = Promise.allSettled(
      ARC_RECHERCHE.index.map((url) =>
        fetch(url, { credentials: "omit" }).then((response) => {
          if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
          }
          return response.json();
        }),
      ),
    ).then((outcomes) => {
      for (const outcome of outcomes) {
        try {
          if (outcome.status !== "fulfilled") {
            throw outcome.reason;
          }
          addIndex(outcome.value);
        } catch {
          failures += 1;
        }
      }
      const known = new Set();
      for (const doc of documents) {
        for (const word of doc.poids.keys()) {
          known.add(word);
        }
      }
      vocabulary = [...known];
    });
  }
  return loading;
}

// --- Dialog ----------------------------------------------------------------

// Address of a result, on the copy of the main site being previewed if any
function localLink(href, base) {
  const onMainSite = href === MAIN_SITE || href.startsWith(`${MAIN_SITE}/`);
  return base && onMainSite ? base + (href.slice(MAIN_SITE.length) || "/") : href;
}

function icon() {
  const svg = document.createElementNS(SVG_NS, "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("class", "recherche-icone");
  const circle = document.createElementNS(SVG_NS, "circle");
  for (const [name, value] of [["cx", "10.5"], ["cy", "10.5"], ["r", "6.5"]]) {
    circle.setAttribute(name, value);
  }
  const line = document.createElementNS(SVG_NS, "path");
  line.setAttribute("d", "M15.5 15.5 21 21");
  svg.append(circle, line);
  return svg;
}

function resultItem(entry, base) {
  const { doc } = entry;
  const place = doc.rubrique && doc.rubrique !== doc.site ? `${doc.site} · ${doc.rubrique}` : doc.site;
  const parts = [el("span", { class: "recherche-titre" }, [doc.titre])];
  if (place) {
    parts.push(el("span", { class: "recherche-lieu" }, [place]));
  }
  if (doc.resume) {
    parts.push(el("span", { class: "recherche-resume" }, [doc.resume]));
  }
  return el("li", {}, [
    el("a", { class: "recherche-resultat", href: localLink(doc.adresse, base) }, parts),
  ]);
}

function render(query, base) {
  const status = dialog.querySelector(".recherche-etat");
  const list = dialog.querySelector(".recherche-resultats");
  const unreachable = failures ? " Un des sites n'a pas pu être consulté." : "";
  if (!words(query).length) {
    list.replaceChildren();
    status.textContent = failures ? unreachable.trim() : "";
    return;
  }
  const { results, approximate } = search(query);
  list.replaceChildren(...results.map((entry) => resultItem(entry, base)));
  if (!results.length) {
    status.textContent = `Aucun résultat pour « ${query.trim()} ».${unreachable}`;
  } else if (approximate) {
    status.textContent = `Aucune page ne contient tous ces mots ; pages les plus proches :${unreachable}`;
  } else {
    const count = results.length === 1 ? "1 résultat" : `${results.length} résultats`;
    status.textContent = `${count}.${unreachable}`;
  }
}

// --- Audience measurement (Matomo site search) -----------------------------

function keywordForStats(query) {
  const text = query.trim().replace(/\s+/g, " ").toLowerCase();
  if (text.length < MIN_REPORTED || text.includes("@")) {
    return "";
  }
  return text.replace(/\d{5,}/g, "#").slice(0, MAX_REPORTED);
}

function reportSearch(query) {
  const paq = window._paq;
  const keyword = keywordForStats(query);
  const ready = documents.length > 0;
  if (!keyword || keyword === reported || !ready || !paq || typeof paq.push !== "function") {
    return;
  }
  reported = keyword;
  // Approximate results count as none: the query was not answered
  const { results, approximate } = search(query);
  // Sent to every tracker of the page: the site and « Ensemble des sites »
  paq.push(["trackSiteSearch", keyword, false, approximate ? 0 : results.length]);
}

function focusables() {
  return [...dialog.querySelectorAll(".recherche-resultat")];
}

function buildDialog() {
  const input = el("input", {
    type: "search",
    id: "recherche-saisie",
    class: "recherche-saisie",
    autocomplete: "off",
    spellcheck: "false",
    enterkeyhint: "go",
    placeholder: "Planning, tarifs, Beursault, un encadrant…",
  });
  const close = el("button", { type: "button", class: "recherche-fermer" }, ["Fermer"]);
  const form = el("form", { class: "recherche-formulaire", role: "search" }, [
    el("label", { for: "recherche-saisie", class: "recherche-libelle" }, [
      icon(),
      el("span", { class: "recherche-masque" }, ["Rechercher sur les sites de la compagnie"]),
    ]),
    input,
    close,
  ]);
  const node = el("dialog", { class: "recherche", "aria-label": "Recherche" }, [
    form,
    el("p", { class: "recherche-etat", role: "status" }),
    el("ul", { class: "recherche-resultats" }),
  ]);

  let timer = 0;
  input.addEventListener("input", () => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      loadIndexes().then(() => render(input.value, node.dataset.base || ""));
    }, DELAY_MS);
  });
  // Enter opens the first result
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const first = focusables()[0];
    if (first) {
      first.click();
    }
  });
  close.addEventListener("click", () => node.close());
  // A search is over when a result is opened or the dialog closed
  node.addEventListener("close", () => reportSearch(input.value));
  node.addEventListener("click", (event) => {
    if (event.target instanceof Element && event.target.closest(".recherche-resultat")) {
      reportSearch(input.value);
    }
  });
  // A click on the backdrop (outside the box) closes the dialog
  node.addEventListener("click", (event) => {
    if (event.target === node) {
      node.close();
    }
  });
  // Arrow keys move between the field and the results
  node.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      // Escape first empties a search field: record the query before that
      reportSearch(input.value);
      return;
    }
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") {
      return;
    }
    const links = focusables();
    if (!links.length) {
      return;
    }
    const position = links.indexOf(document.activeElement);
    event.preventDefault();
    if (event.key === "ArrowDown") {
      links[Math.min(position + 1, links.length - 1)].focus();
    } else if (position <= 0) {
      input.focus();
    } else {
      links[position - 1].focus();
    }
  });
  document.body.append(node);
  return node;
}

function openSearch(base) {
  if (!dialog) {
    dialog = buildDialog();
  }
  dialog.dataset.base = base || "";
  const input = dialog.querySelector(".recherche-saisie");
  const status = dialog.querySelector(".recherche-etat");
  if (!dialog.open) {
    dialog.showModal();
  }
  input.focus();
  input.select();
  if (!documents.length && !failures) {
    status.textContent = "Chargement…";
  }
  loadIndexes().then(() => render(input.value, dialog.dataset.base));
}

// "/" opens the search, except while typing in a field
function isEditable(target) {
  return (
    target instanceof HTMLElement &&
    (target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName))
  );
}

document.addEventListener("keydown", (event) => {
  if (
    event.key !== "/" ||
    event.ctrlKey ||
    event.metaKey ||
    event.altKey ||
    isEditable(event.target) ||
    (dialog && dialog.open)
  ) {
    return;
  }
  const host = document.querySelector("arc-recherche");
  if (host) {
    event.preventDefault();
    openSearch(host.getAttribute("site") || "");
  }
});

class ArcRecherche extends HTMLElement {
  connectedCallback() {
    if (this.querySelector(":scope > button")) {
      return;
    }
    const button = el(
      "button",
      {
        type: "button",
        class: "menu-lien menu-loupe",
        "aria-haspopup": "dialog",
        "aria-keyshortcuts": "/",
        title: "Rechercher (touche /)",
      },
      [icon(), el("span", { class: "menu-loupe-texte" }, ["Rechercher"])],
    );
    button.addEventListener("click", () => openSearch(this.getAttribute("site") || ""));
    this.replaceChildren(button);
  }
}

if (!customElements.get("arc-recherche")) {
  customElements.define("arc-recherche", ArcRecherche);
}
})();
