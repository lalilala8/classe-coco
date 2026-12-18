/* Classe Coco — Français › Lecture : « Adapter un texte » (D-151).
   Analyse un texte en français pour les élèves dys : syllabes orales (ponts), lettres muettes, sons complexes, mots-outils.
   Tout se fait dans le navigateur : aucun texte n'est envoyé nulle part.
   Le découpage suit des règles (graphèmes, puis syllabes orales) : il peut se tromper. L'enseignante corrige un mot en le touchant ;
   la correction est gardée sur l'appareil et s'applique à chaque nouvelle apparition du mot.
   Notation d'un mot (exceptions et corrections) : « | » coupe les syllabes, (x) = lettre muette, [x] = son complexe en gras ;
   [x:cle] précise la famille du son (ex. « [ou:ou] ») ; sans clé, le son est toujours en gras quand l'aide est active. */
(function () {
"use strict";

/* ---------- mots-outils : les 16 listes CP-CE1 des affiches de la classe (D8), reprises de mots.js ---------- */
var OUTILS_SECOURS = ["un", "une", "des", "le", "la", "les", "mon", "ma", "mes", "ton", "ta", "tes", "j’ai", "du", "au", "il", "est", "elle", "c’est", "et", "puis",
  "y", "a", "dans", "avec", "ne", "pas", "plus", "nous", "vous", "comme", "aussi", "toi", "moi", "après", "mais", "assez", "déjà", "chez", "qui", "que", "quoi", "quand", "même"];
var OUTILS = null;
function listeOutils() {
  if (OUTILS) return OUTILS;
  var M = window.COCO_MOTS, mots = [];
  if (M && M.GROUPS) {
    var g0 = M.GROUPS.filter(function (g) { return g.id === "g0"; })[0];
    if (g0) g0.fams.forEach(function (f) { (Array.isArray(f) ? f[1] : f.words || []).forEach(function (w) {
      String(w).replace(/[\[\]{}]/g, "").split(/\s+/).forEach(function (x) { if (x && x.indexOf("...") < 0 && x !== "…") mots.push(x); });
    }); });
  }
  if (!mots.length) mots = OUTILS_SECOURS;
  var s = {}; mots.forEach(function (w) { s[norm(w)] = true; });
  /* formes élidées : l’ (le, la), qu’ (que), n’ (ne) */
  if (s.le || s.la) s["l’"] = true; if (s.que) s["qu’"] = true; if (s.ne) s["n’"] = true;
  return (OUTILS = s);
}
function norm(w) { return String(w).toLowerCase().replace(/'/g, "’"); }

/* ---------- les familles de sons complexes, dans l'ordre où l'enseignante les coche ---------- */
var SONS = [
  ["ou", "ou"], ["oi", "oi"], ["au", "au"], ["eau", "eau"], ["ai", "ai"], ["ei", "ei"], ["eu", "eu · œu"],
  ["an", "an · am"], ["en", "en · em"], ["on", "on · om"], ["in", "in · im"], ["ain", "ain · aim"], ["ein", "ein"], ["un", "un · um"], ["oin", "oin"],
  ["ch", "ch"], ["ph", "ph"], ["gn", "gn"], ["ill", "ill · il"], ["qu", "qu"], ["gu", "gu"]
];

/* ---------- mots particuliers (notation ci-dessus) ---------- */
var EXCEPTIONS = {
  "monsieur": "mo(n)|si[eu:eu](r)", "messieurs": "me(s)|si[eu:eu](rs)", "femme": "fe(m)m(e)", "femmes": "fe(m)m(es)",
  "fils": "fi(l)s", "sept": "se(p)t", "doigt": "d[oi:oi](gt)", "doigts": "d[oi:oi](gts)", "vingt": "v[in:in](gt)", "vingts": "v[in:in](gts)",
  "temps": "t[em:en](ps)", "printemps": "pr[in:in]|t[em:en](ps)", "corps": "cor(ps)", "compter": "c[om:on](p)|te(r)", "compte": "c[om:on](p)t(e)",
  "baptême": "ba(p)|têm(e)", "automne": "[au:au]|to(m)n(e)", "août": "(a)[oû:ou]t", "oignon": "[o:oi](i)|[gn:gn][on:on]", "oignons": "[o:oi](i)|[gn:gn][on:on](s)",
  "pays": "pa|y(s)", "paysage": "pa|y|sag(e)", "paysages": "pa|y|sag(es)", "ennemi": "e|nne|mi", "ennemis": "e|nne|mi(s)",
  "ville": "vill(e)", "villes": "vill(es)", "mille": "mill(e)", "village": "vi|llag(e)", "villages": "vi|llag(es)", "tranquille": "tr[an:an]|[qu:qu]ill(e)",
  "million": "mi|llion", "millions": "mi|llion(s)", "milliard": "mi|lliar(d)", "aiguille": "[ai:ai]|gu[ill:ill](e)", "aiguilles": "[ai:ai]|gu[ill:ill](es)",
  "album": "al|bum", "maximum": "ma|xi|mum", "minimum": "mi|ni|mum", "aquarium": "a|[qu:qu]a|rium", "parfum": "par|f[um:un]",
  "huit": "(h)uit", "paon": "p(a)[on:on]", "faon": "f(a)[on:on]", "œil": "[œil:ill]", "yeux": "y[eu:eu](x)", "gentil": "g[en:en]|ti(l)", "outil": "[ou:ou]|ti(l)", "outils": "[ou:ou]|ti(ls)",
  "fusil": "fu|si(l)", "persil": "per|si(l)", "sourcil": "s[ou:ou]r|ci(l)", "nombril": "n[om:on]|bri(l)", "clef": "clé(f)", "cerf": "cer(f)", "nerf": "ner(f)",
  "œufs": "[œu:eu](fs)", "bœufs": "b[œu:eu](fs)", "tabac": "ta|ba(c)", "estomac": "es|to|ma(c)", "porc": "por(c)", "croc": "cro(c)", "escroc": "es|cro(c)",
  "oui": "[ou:ou]i", "eu": "[eu:eu]", "eue": "[eu:eu](e)", "second": "se|c[on:on](d)", "seconde": "se|c[on:on]d(e)"
};
/* lettre finale prononcée (sinon s, t, d, x, z, p sont muets en fin de mot) */
var FIN_SONORE = mots("bus autobus ours os fils mars sens as hélas maïs cactus virus tennis iris atlas jadis oasis bonus campus terminus lotus papyrus rhinocéros albatros vis lys express gratis sinus blocus obus " +
  "août ouest sept huit but net brut chut zut mat rapt scout dot granit kit toast yaourt basket foot internet déficit test compost " +
  "sud david alfred bled raid stand madrid plaid six dix index lynx silex thorax phénix félix box fax relax larynx latex " +
  "donc zinc gaz quiz fez cap stop hop top slip handicap cep ketchup jeep clip flop scalp");
/* -er prononcé [ɛʁ] dans ces mots de plusieurs syllabes */
var ER_SONORE = mots("hiver enfer amer super hamster cancer laser poster revolver mixer jupiter lucifer éther gangster reporter starter");
/* -ent prononcé (noms, adjectifs, adverbes) ; les autres mots en -ent sont des verbes : -ent muet */
var ENT_NOMS = mots("dent vent lent cent gent souvent parent content accident argent serpent président absent présent différent patient client talent torrent prudent " +
  "intelligent urgent évident excellent récent agent adolescent continent occident orient incident innocent trident équivalent violent insolent régent couvent arpent onguent " +
  "décent indécent permanent transparent apparent compétent latent impatient ingrédient récipient expédient inconvénient quotient coefficient efficient " +
  "laurent vincent clément florent");
var VERBES_MENT = mots("aiment dorment ferment fument sèment calment forment arment nomment priment impriment expriment suppriment animent estiment abîment endorment enferment referment " +
  "rendorment consument allument parfument assomment consomment gomment somment embaument alarment déforment informent transforment charment désarment réclament affirment " +
  "confirment s’aiment s’endorment s’animent");
var SUJETS_PLURIEL = mots("ils elles qui");
function mots(s) { var o = {}; s.split(/\s+/).forEach(function (w) { if (w) o[w] = true; }); return o; }

var FAM2 = { "ou": "ou", "oû": "ou", "où": "ou", "oi": "oi", "oî": "oi", "au": "au", "ai": "ai", "aî": "ai", "ei": "ei", "eu": "eu", "eû": "eu" };
var VOY = "aeiouyàâäéèêëîïôöùûüœæ";
function estV(c) { return !!c && VOY.indexOf(c) >= 0; }
var OBSTRUENTES = "bcdfgkptv", LIQUIDES = "lr";

/* ---------- 1. les graphèmes d'un mot (en minuscules) ----------
   chaque unité : { d: début, f: fin (exclue), k: "v" voyelle | "c" consonne | "g" semi-voyelle | "m" muette, son: famille du son complexe ou "" } */
function graphemes(w, prec) {
  var n = w.length, U = [], i = 0;
  /* fin muette : -e, -es, -ent des verbes (s'il reste une autre voyelle avant) */
  var finM = n;
  var aV = function (a, b) { for (var j = a; j < b; j++) if (estV(w[j])) return true; return false; };
  if (verbeEnt(w, prec)) finM = n - 3;
  else if (/es$/.test(w) && aV(0, n - 2)) finM = n - 2;
  else if (/e$/.test(w) && aV(0, n - 1)) finM = n - 1;
  function pousse(d, f, k, son) { U.push({ d: d, f: f, k: k, son: son || "" }); }
  function nasal(j) { var c = w[j]; return j >= n || (!estV(c) && c !== "n" && c !== "m" && c !== "h"); }
  function voyApres(j) { return j < finM && estV(w[j]); }
  function preObstLiq() { /* les deux unités précédentes forment consonne + l/r (cri-er, ou-vri-er) */
    var a = U[U.length - 1], b = U[U.length - 2];
    return a && b && a.k === "c" && b.k === "c" && a.f - a.d === 1 && LIQUIDES.indexOf(w[a.d]) >= 0 && OBSTRUENTES.indexOf(w[b.d]) >= 0; }
  while (i < n) {
    if (i >= finM) { pousse(i, i + 1, "m"); i++; continue; }
    var r = w.slice(i), c = w[i], prevV = U.length && U[U.length - 1].k === "v";
    /* -ail, -eil, -euil, -ueil, -ouil (+ -le, -les) : la voyelle, puis « il / ill » (semi-voyelle) */
    var mAil = /^(a|e|eu|ue|ou|œ)(ill|il)(?=[^l]|$)/.exec(r);
    if (mAil && (mAil[2] === "ill" || /^s?$/.test(w.slice(i + mAil[0].length)))) {
      var lv = mAil[1].length, sv = mAil[1] === "eu" || mAil[1] === "ue" || mAil[1] === "œ" ? "eu" : mAil[1] === "ou" ? "ou" : "";
      if (mAil[1] === "ue" && !/[cg]$/.test(w.slice(0, i))) { /* pas « cueillir » : on laisse les règles ordinaires */ }
      else { pousse(i, i + lv, "v", lv > 1 ? sv : ""); pousse(i + lv, i + lv + mAil[2].length, "g", "ill"); i += lv + mAil[2].length; continue; }
    }
    if (r.indexOf("eau") === 0) { pousse(i, i + 3, "v", "eau"); i += 3; continue; }
    if (/^(œu|oeu)/.test(r)) { var l3 = r.charAt(0) === "œ" ? 2 : 3; pousse(i, i + l3, "v", "eu"); i += l3; continue; }
    var tri = /^(ain|aim|ein|eim|oin)/.exec(r);
    if (tri && nasal(i + 3)) { pousse(i, i + 3, "v", tri[1].charAt(0) === "a" ? "ain" : tri[1].charAt(0) === "e" ? "ein" : "oin"); i += 3; continue; }
    /* i + ll après une consonne : [ij] (fille, bille) */
    if (r.indexOf("ill") === 0 && i > 0 && !prevV) { pousse(i, i + 3, "v", "ill"); i += 3; continue; }
    var di = /^(ou|oû|où|oi|oî|au|ai|aî|ei|eu|eû)/.exec(r);
    if (di) { pousse(i, i + 2, "v", FAM2[di[1]]); i += 2; continue; }
    if (/^(ey|ay)/.test(r) && !voyApres(i + 2)) { pousse(i, i + 2, "v", r.charAt(0) === "e" ? "ei" : "ai"); i += 2; continue; }
    /* voyelles nasales */
    var na = /^(an|am|en|em|in|im|on|om|un|um|yn|ym)/.exec(r);
    if (na) {
      var debutDouble = i === 0 && (na[1] === "en" || na[1] === "em") && w[2] === w[1];
      var umFinal = na[1] === "um" && i + 2 >= n;
      if ((nasal(i + 2) || debutDouble) && !umFinal) {
        var v0 = na[1].charAt(0), sn = v0 === "a" ? "an" : v0 === "e" ? "en" : v0 === "o" ? "on" : v0 === "u" ? "un" : "in";
        pousse(i, i + 2, "v", sn); i += 2; continue; }
    }
    /* -er, -ez, -et, -ed en fin de mot : e, puis la consonne muette (traitée plus bas) */
    /* consonnes doubles et digrammes */
    if (/^(ch|ph|gn)/.test(r)) { pousse(i, i + 2, "c", r.slice(0, 2)); i += 2; continue; }
    if (/^(th|rh)/.test(r)) { pousse(i, i + 1, "c"); pousse(i + 1, i + 2, "m"); i += 2; continue; }
    if (/^qu/.test(r)) { pousse(i, i + 2, "c", "qu"); i += 2; continue; }
    if (/^gu[eiéèêy]/.test(r)) { pousse(i, i + 2, "c", "gu"); i += 2; continue; }
    if (/^ge[aouâô]/.test(r)) { pousse(i, i + 1, "c"); pousse(i + 1, i + 2, "m"); i += 2; continue; }
    if (/^sc[eiéèêy]/.test(r)) { pousse(i, i + 2, "c"); i += 2; continue; }
    if (/^cc[eiéèêy]/.test(r)) { pousse(i, i + 1, "c"); pousse(i + 1, i + 2, "c"); i += 2; continue; }
    if (!estV(c) && c === w[i + 1] && c !== "h" && i + 1 < finM) { pousse(i, i + 2, "c"); i += 2; continue; }
    if (c === "h") { pousse(i, i + 1, "m"); i++; continue; }
    if (!estV(c)) { pousse(i, i + 1, "c"); i++; continue; }
    /* voyelle seule : i, y, u peuvent être des semi-voyelles */
    if ((c === "i" || c === "y") && voyApres(i + 1) && (i > 0 || c === "y") && !preObstLiq()) { pousse(i, i + 1, "g"); i++; continue; }
    if (c === "y" && prevV && voyApres(i + 1)) { pousse(i, i + 1, "g"); i++; continue; }
    if (c === "u" && w[i + 1] === "i" && i > 0 && U.length && U[U.length - 1].k === "c") { pousse(i, i + 1, "g"); i++; continue; }
    pousse(i, i + 1, "v"); i++;
  }
  /* consonnes muettes en fin de mot (seulement si le mot ne finit pas déjà par -e, -es ou -ent muets) */
  var nV = U.filter(function (u) { return u.k === "v"; }).length, base = w.replace(/s$/, "");
  var sonore = FIN_SONORE[w] || FIN_SONORE[base];
  for (var j = U.length - 1; finM === n && j >= 0; j--) {
    var u = U[j], t = w.slice(u.d, u.f), muette = false;
    if (u.k !== "c" || t.length !== 1) break;
    if ("stdxzp".indexOf(t) >= 0) muette = !sonore;
    else if (t === "g") muette = j > 0 && /^(an|en|on|in|un)$/.test(U[j - 1].son) && !sonore;
    else if (t === "c") muette = j > 0 && /^(an|on)$/.test(U[j - 1].son) && !sonore;
    else if (t === "r") muette = nV >= 2 && w.slice(u.d - 1, u.f) === "er" && !ER_SONORE[w] && !ER_SONORE[base];
    if (!muette) break;
    u.k = "m"; u.son = "";
  }
  /* un mot d'une seule voyelle prononcée garde son e (le, je, me, ce, les…) */
  if (!U.some(function (u) { return u.k === "v"; })) {
    for (var q = 0; q < U.length; q++) if (U[q].k === "m" && w[U[q].d] === "e") { U[q].k = "v"; break; }
  }
  return U;
}

function verbeEnt(w, prec) {
  if (!/ent$/.test(w) || w.length <= 4) return false;
  if (/aient$/.test(w)) return true;
  if (/(v|t)ient$/.test(w)) return false;
  if (ENT_NOMS[w]) return false;
  if (/ment$/.test(w)) return !!(VERBES_MENT[w] || SUJETS_PLURIEL[prec]);
  return true;
}

/* ---------- 2. les syllabes orales ---------- */
function syllabes(w, U) {
  var noy = []; U.forEach(function (u, k) { if (u.k === "v") noy.push(k); });
  var syl = U.map(function () { return 0; });
  if (noy.length <= 1) return syl;
  var bornes = [];
  for (var a = 0; a < noy.length - 1; a++) {
    var de = noy[a], a2 = noy[a + 1], cons = [];
    for (var k = de + 1; k < a2; k++) if (U[k].k === "c" || U[k].k === "g") cons.push(k);
    var attaque = 0;
    if (cons.length) {
      attaque = 1;
      var tx = function (k) { return w.slice(U[k].d, U[k].f); };
      var ol = function (x, y) { return U[x].k === "c" && U[y].k === "c" && tx(y).length === 1 && LIQUIDES.indexOf(tx(y)) >= 0 && (OBSTRUENTES.indexOf(tx(x).charAt(0)) >= 0 || /^(ch|ph)$/.test(tx(x))); };
      var cg = function (x, y) { return U[x].k === "c" && U[y].k === "g"; };
      var L = cons.length;
      if (L >= 3 && ol(cons[L - 3], cons[L - 2]) && U[cons[L - 1]].k === "g") attaque = 3;
      else if (L >= 2 && (ol(cons[L - 2], cons[L - 1]) || cg(cons[L - 2], cons[L - 1]))) attaque = 2;
      if (U[cons[L - 1]].k === "g" && L === 1) attaque = 1;
    }
    var b = cons.length ? cons[cons.length - attaque] : de + 1;
    if (!cons.length) { b = de + 1; while (b < a2 && U[b].k === "m" && w[U[b].d] !== "h") b++; }
    while (b - 1 > de && U[b - 1].k === "m" && w[U[b - 1].d] === "h") b--;
    bornes.push(b);
  }
  var s = 0, bi = 0;
  for (var k2 = 0; k2 < U.length; k2++) { if (bi < bornes.length && k2 === bornes[bi]) { s++; bi++; } syl[k2] = s; }
  return syl;
}

/* ---------- 3. un mot → ses lettres codées ---------- */
/* lettre : { c: caractère d'origine, s: n° de syllabe, m: muette, g: famille du son en gras ("" = pas en gras, "x" = toujours) } */
function analyserMot(orig, prec, corr) {
  var w = norm(orig), motif = (corr && corr[w]) || EXCEPTIONS[w];
  if (motif) { var L = depuisMotif(motif, orig); if (L) return L; }
  var U = graphemes(w, prec ? norm(prec) : ""), S = syllabes(w, U), out = [];
  U.forEach(function (u, k) { for (var j = u.d; j < u.f; j++) out.push({ c: orig.charAt(j), s: S[k], m: u.k === "m", g: u.son }); });
  return out;
}
function depuisMotif(motif, orig) {
  var out = [], s = 0, m = false, g = "", i = 0, cle = "";
  for (var k = 0; k < motif.length; k++) {
    var c = motif.charAt(k);
    if (c === "|") { s++; continue; }
    if (c === "(") { m = true; continue; } if (c === ")") { m = false; continue; }
    if (c === "[") { var fin = motif.indexOf("]", k), corps = motif.slice(k + 1, fin), p = corps.indexOf(":");
      cle = p >= 0 ? corps.slice(p + 1) : "x"; g = cle; motif = motif.slice(0, k + 1) + (p >= 0 ? corps.slice(0, p) : corps) + motif.slice(fin); continue; }
    if (c === "]") { g = ""; continue; }
    out.push({ c: orig.charAt(i), s: s, m: m, g: m ? "" : g }); i++;
  }
  if (out.length !== orig.length) return null;
  for (var q = 0; q < out.length; q++) if (norm(out[q].c) !== norm(motif.replace(/[|()\[\]]/g, "").replace(/:[a-z]+/g, "").charAt(q))) return null;
  return out;
}
/* garde la famille du son dans le motif d'une correction */
function versMotifCle(L) {
  var s = "", prevS = 0, enM = false, enG = "";
  L.forEach(function (l, k) {
    var coupe = k && l.s !== prevS;
    if (enG && (coupe || l.g !== enG || l.m)) { s += ":" + enG + "]"; enG = ""; }
    if (enM && (coupe || !l.m)) { s += ")"; enM = false; }
    if (coupe) s += "|";
    if (l.m && !enM) { s += "("; enM = true; }
    if (!l.m && l.g && !enG) { s += "["; enG = l.g; }
    s += l.c.toLowerCase(); prevS = l.s;
  });
  if (enG) s += ":" + enG + "]"; if (enM) s += ")";
  return s;
}

/* ---------- 4. le texte → HTML ---------- */
var LETTRE = "A-Za-zÀ-ÖØ-öø-ÿœŒæÆ";
var RE_MOT = new RegExp("[" + LETTRE + "]+(?:['’\\-][" + LETTRE + "]+)*", "g");
var ELISION = /^(l|d|j|m|n|s|t|c|qu|jusqu|lorsqu|puisqu|presqu|quoiqu)(['’])(?=[A-Za-zÀ-ÖØ-öø-ÿœŒ])/i;
function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

function motHTML(orig, prec, corr, outils, boutons) {
  var low = norm(orig), k = outils[low] ? "lt-o" : "lt-w", corps = lettresHTML(analyserMot(orig, prec, corr));
  /* en mode correction, chaque mot est un bouton (on l'atteint aussi au clavier) */
  if (boutons) return '<button type="button" class="' + k + ' lt-bouton" data-action="ad-mot" data-v="' + esc(orig) + '">' + corps + "</button>";
  return '<span class="' + k + '">' + corps + "</span>";
}
function lettresHTML(L) {
  var h = "", s = -1, ouvert = false;
  for (var k = 0; k < L.length; k++) {
    var l = L[k];
    if (l.s !== s) { if (ouvert) h += "</span>"; h += '<span class="lt-s">'; ouvert = true; s = l.s; }
    var j = k, txt = "";
    while (j < L.length && L[j].s === s && L[j].m === l.m && L[j].g === l.g) { txt += L[j].c; j++; }
    h += l.m ? "<i>" + esc(txt) + "</i>" : l.g ? '<b class="lt-g-' + l.g + '">' + esc(txt) + "</b>" : esc(txt);
    k = j - 1;
  }
  return h + (ouvert ? "</span>" : "");
}
function texteHTML(texte, corr, boutons) {
  var outils = listeOutils(), prec = "";
  var paras = String(texte || "").replace(/\r/g, "").split(/\n\s*\n/);
  return paras.map(function (p) {
    if (!p.trim()) return "";
    var lignes = p.split("\n").map(function (ligne) {
      var h = "", dernier = 0;
      ligne.replace(RE_MOT, function (tok, pos) {
        h += esc(ligne.slice(dernier, pos)) + '<span class="lt-m">'; dernier = pos + tok.length;
        /* lt-m = un mot du texte (un « l’ » ou un trait d’union ne coupent pas le mot) : sert au compte des mots à l’impression */
        tok.split(/(-)/).forEach(function (part) {
          if (part === "-") { h += "-"; return; }
          var el = ELISION.exec(part);
          if (el && !outils[norm(part)]) {
            var pre = part.slice(0, el[0].length), reste = part.slice(el[0].length);
            h += outils[norm(pre)] ? '<span class="lt-o lt-o-el">' + esc(pre) + "</span>" : '<span class="lt-el">' + esc(pre) + "</span>";
            h += motHTML(reste, norm(pre).replace(/’$/, ""), corr, outils, boutons); prec = norm(reste);
          } else { h += motHTML(part, prec, corr, outils, boutons); prec = norm(part); }
        });
        h += "</span>";
        return tok;
      });
      return h + esc(ligne.slice(dernier));
    });
    return "<p>" + lignes.join("<br>") + "</p>";
  }).join("");
}
/* les familles de sons présentes dans un texte (pour montrer les cases utiles) */
function sonsDuTexte(texte, corr) {
  var vus = {}, prec = "";
  String(texte || "").replace(RE_MOT, function (tok) {
    tok.split("-").forEach(function (part) { var el = ELISION.exec(part); if (el) part = part.slice(el[0].length);
      analyserMot(part, prec, corr).forEach(function (l) { if (l.g && l.g !== "x") vus[l.g] = (vus[l.g] || 0) + 1; }); prec = norm(part); });
    return tok;
  });
  return vus;
}

/* une règle par famille : le son n'est en gras que si sa case est cochée */
if (typeof document !== "undefined" && document.head && !document.getElementById("lt-sons-css")) {
  var st = document.createElement("style"); st.id = "lt-sons-css";
  st.textContent = SONS.map(function (x) { return ".lt-on-c.lt-son-" + x[0] + " b.lt-g-" + x[0]; }).concat([".lt-on-c b.lt-g-x"]).join(",\n") + " { font-weight: 700; }";
  document.head.appendChild(st);
}

window.COCO_LECTURE = { SONS: SONS, analyserMot: analyserMot, lettresHTML: lettresHTML, texteHTML: texteHTML, sonsDuTexte: sonsDuTexte,
  versMotif: versMotifCle, depuisMotif: depuisMotif, norm: norm, listeOutils: listeOutils, _graphemes: graphemes, _syllabes: syllabes };
})();
