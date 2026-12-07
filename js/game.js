/* Το χάος του Γιάννη — game engine.
   Content: window.CONTENT.ch1..ch4 (see content/SCHEMA.md).
   Art + UI: assets/ (from game-assets/), markup copied from screens.html. */
(function () {
  "use strict";

  var ASSET = "assets/";
  var SAVE_KEY = "xaos-giannis-save-v1";
  var MAIN = ["1.1", "1.2", "1.3", "1.4", "2.1", "2.2", "2.3", "2.4",
              "3.1", "3.2", "3.3", "3.4", "4.1", "4.2", "4.3", "4.4", "5"];
  var CHAPTERS = {
    1: { name: "Αθήνα", sky: "ch1", card: "card_ch1", line: "«Μια βαλίτσα λείπει.»", gloss: "One suitcase is missing." },
    2: { name: "Σπάρτη", sky: "ch2", card: "card_ch2", line: "«Λεωφορείο, κλειδιά, βουνό.»", gloss: "Bus, keys, mountain." },
    3: { name: "Βασαράς", sky: "ch3", card: "card_ch3", line: "«Το χωριό σε περιμένει.»", gloss: "The village is waiting for you." },
    4: { name: "Ρόδος", sky: "ch4", card: "card_ch4", line: "«Δεκαπέντε ώρες στη θάλασσα.»", gloss: "Fifteen hours at sea." },
    5: { name: "Ρόδος", sky: "ch4" }
  };
  var TRAVEL = {
    2: { title: "Αθήνα → Σπάρτη", text: "Three hours by intercity bus from the ΚΤΕΛ." },
    3: { title: "Σπάρτη → Βασαράς", text: "20 minutes by car. No internet in the village." },
    4: { title: "Βασαράς → Πειραιάς → Ρόδος", text: "Back to Athens, then fifteen hours by ship." }
  };
  var PINS = { 1: [600, 236, "Αθήνα", 28, -16], 2: [392, 450, "Σπάρτη", -116, 8], 3: [456, 392, "Βασαράς", 28, 6], 4: [1136, 530, "Ρόδος", -30, -30] };
  var TYPE_LABEL = {
    FILL: "FILL · Συμπλήρωσε", CHOICE: "CHOICE · Διάλεξε", EG: "E→G · Πες το στα ελληνικά",
    GE: "G→E · Κατάλαβε", REPLY: "REPLY · Απάντησε", FIX: "FIX · Διόρθωσε",
    RECALL: "RECALL · Πες το όνομα", ORDER: "ORDER · Βάλε σε σειρά"
  };
  var GRADE = {
    A: { name: "Τέλεια!", en: "Smooth", family: "«Μπράβο, Γιάννη!»" },
    B: { name: "Μπέρδεμα", en: "Complication", family: "«Εντάξει… περίπου.»" },
    C: { name: "Χάος", en: "Disaster", family: "«Γιάννη!!!»" },
    pass: { name: "Σώθηκες!", en: "Recovered", family: "«Πάλι καλά!»" },
    fail: { name: "Δεν πέτυχε", en: "The damage stands", family: "«Τι να κάνουμε…»" }
  };
  var START_VARS = { suitcase: "with_family", passport: "ok", euros: 600, mood: 6, battery: 80,
                     village_rep: 5, azor_found: true, rumor_engaged: false, friends: [] };
  var VAR_LABEL = { euros: "€", mood: "Mood", battery: "Battery", village_rep: "Village", suitcase: "Suitcase",
                    passport: "Passport", azor_found: "Αζόρ", rumor_engaged: "Engagement rumour", friends: "Friends" };
  var VAR_ICON = { euros: "euro", mood: "mood", battery: "battery", village_rep: "village", suitcase: "suitcase",
                   passport: "passport", azor_found: "azor", rumor_engaged: "rumor", friends: "friends" };
  var VALUE_LABEL = { with_family: "with us", delayed: "delayed", in_rhodes: "in Rhodes", lost: "lost",
                      ok: "✓", at_police: "at police" };

  var SCENES = {};
  var S = null;          // persisted state
  var app = null;        // #app element
  var awaitingNext = null;

  /* ---------------- helpers ---------------- */
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }
  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  function fmt(n) { return (Math.round(n * 10) / 10).toString(); }
  function pct(e, m) { return m ? Math.round((e / m) * 100) : 0; }
  function shuffle(a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  function chapterOf(id) { return id === "5" ? 5 : parseInt(String(id).replace("R", ""), 10); }
  function charName(key) {
    var c = window.MANIFEST.characters[key];
    return c ? c.name.replace(/\s*\(.*\)/, "") : key;
  }
  function portrait(key, expr) {
    var c = window.MANIFEST.characters[key];
    if (!c) return "";
    var ex = c.expressions[expr] ? expr : (c.expressions.neutral ? "neutral" : Object.keys(c.expressions)[0]);
    return ASSET + c.expressions[ex];
  }
  function moodExpr(key, fallback) {
    if (key === "dad" || key === "eleni") {
      if (S.vars.mood <= 3) return "annoyed";
      if (S.vars.mood >= 7) return "happy";
    }
    return fallback;
  }
  function bgFor(id) {
    var b = window.MANIFEST.backgrounds[id];
    return b ? ASSET + (b.file || b) : "";
  }
  function img(cls, src, alt) {
    return src ? '<img class="' + cls + '" src="' + esc(src) + '" alt="' + esc(alt || "") + '" onerror="this.hidden=true">' : "";
  }

  /* ---------------- save / load ---------------- */
  function save() { try { localStorage.setItem(SAVE_KEY, JSON.stringify(S)); } catch (e) { /* private mode */ } }
  function loadSave() {
    try { var s = JSON.parse(localStorage.getItem(SAVE_KEY) || "null"); return s && s.v === 1 ? s : null; }
    catch (e) { return null; }
  }
  function newState() {
    return { v: 1, vars: clone(START_VARS), flags: {}, outcomes: {}, scores: {}, missed: {}, overrides: [],
             main: 0, scene: null, phase: "chapter", cur: null, hideGloss: false, ended: false };
  }

  /* ---------------- conditions + effects ---------------- */
  function cond(c) {
    if (!c) return true;
    if (c.all) return c.all.every(cond);
    if (c.any) return c.any.some(cond);
    if (c.not) return !cond(c.not);
    if (c.flag) return !!S.flags[c.flag];
    if (c.scene) return S.outcomes[c.scene] === c.outcome;
    if (c["var"]) {
      var v = S.vars[c["var"]];
      if ("eq" in c) return JSON.stringify(v) === JSON.stringify(c.eq);
      if (c["in"]) return c["in"].indexOf(v) >= 0;
      if ("gte" in c) return v >= c.gte;
      if ("lte" in c) return v <= c.lte;
    }
    return true;
  }
  function clampVar(k, v) {
    if (k === "mood" || k === "village_rep") return Math.max(0, Math.min(10, v));
    if (k === "battery") return Math.max(0, Math.min(100, v));
    return v;
  }
  function setVar(k, v) {
    S.vars[k] = clampVar(k, v);
    if (k === "suitcase" && S.vars.suitcase !== "with_family") S.flags.suitcase_ever_lost = true;
    if (k === "passport" && S.vars.passport !== "ok") S.flags.passport_ever_lost = true;
    if (k === "friends" && S.vars.friends.length) S.flags.has_friends = true;
    if (S.vars.battery === 0 && S.scene && chapterOf(S.scene) === 3) S.flags.battery_zero_ch3 = true;
  }
  // Applies effects and returns display deltas.
  function applyEffects(list) {
    var out = [];
    (list || []).forEach(function (e) {
      if (!cond(e.when)) return;
      if (e.add) {
        var before = S.vars[e.add];
        setVar(e.add, before + e.by);
        var real = S.vars[e.add] - before;
        out.push({ v: e.add, dir: (e.add === "euros" ? real >= 0 : real >= 0) ? "up" : "down",
                   text: e.add === "euros" ? "€ " + (real >= 0 ? "+" : "−") + Math.abs(real)
                       : VAR_LABEL[e.add] + " " + (real >= 0 ? "+" : "−") + Math.abs(real) + (e.add === "battery" ? "%" : "") });
      } else if (e.set) {
        setVar(e.set, e.to);
        var good = e.to === "with_family" || e.to === "ok" || (e.set === "azor_found" && e.to) ||
                   (e.set === "rumor_engaged" && !e.to) || (e.set === "friends" && e.to.length);
        var val = e.set === "friends" ? (e.to.length ? e.to.join(", ") : "none")
                : typeof e.to === "boolean" ? (e.set === "azor_found" ? (e.to ? "found" : "missing") : (e.to ? "yes" : "no"))
                : (VALUE_LABEL[e.to] || e.to);
        out.push({ v: e.set, dir: good ? "up" : "down", text: VAR_LABEL[e.set] + ": " + val });
      } else if (e.flag) {
        S.flags[e.flag] = true;
      }
    });
    return out;
  }

  /* ---------------- scene flow ---------------- */
  function startScene(id) {
    var sc = SCENES[id];
    S.scene = id;
    var items = [];
    // `when` on items and narration is judged against the state BEFORE onStart runs.
    sc.items.forEach(function (it, i) { if (cond(it.when)) items.push(i); });
    var narr = [];
    (sc.narration || []).forEach(function (l, i) { if (cond(l.when)) narr.push(i); });
    S.cur = { items: items, narr: narr, i: 0, res: {}, ist: null, startDeltas: applyEffects(sc.onStart) };
    if (S.vars.battery === 0 && chapterOf(id) === 3) S.flags.battery_zero_ch3 = true;
    S.phase = sc.recovery ? "recovery" : "narration";
    save(); render();
  }
  function goMain(idx) {
    S.main = idx;
    var id = MAIN[idx];
    var ch = chapterOf(id);
    var prevCh = idx > 0 ? chapterOf(MAIN[idx - 1]) : 0;
    if (ch !== prevCh && ch <= 4) {
      S.scene = id; S.cur = null;
      S.phase = ch > 1 ? "map" : "chapter";
      save(); render();
    } else startScene(id);
  }
  function afterOutcome() {
    var sc = SCENES[S.scene];
    var o = S.cur.outcome;
    if (!sc.recovery && o && o.next && SCENES[o.next]) { startScene(o.next); return; }
    goMain(S.main + 1);
  }

  function itemMax(it) { return it.key ? 3 : 1; }
  function finishScene() {
    var sc = SCENES[S.scene], earned = 0, max = 0, keyOk = true;
    S.cur.items.forEach(function (ix) {
      var it = sc.items[ix], r = S.cur.res[ix] || { earned: 0 };
      earned += r.earned; max += itemMax(it);
      if (it.key && !(r.earned > 0)) keyOk = false;
    });
    S.scores[S.scene] = { earned: earned, max: max };
    var p = max ? earned / max : 0, grade, o;
    if (S.scene === "5") { S.phase = "ending"; save(); render(); return; }
    if (sc.recovery) {
      grade = p >= 0.6 ? "pass" : "fail";
      o = sc.results[grade];
    } else {
      grade = p >= 0.8 && keyOk ? "A" : p >= 0.5 ? "B" : "C";
      o = sc.outcomes[grade];
    }
    S.outcomes[S.scene] = grade;
    S.cur.grade = grade; S.cur.outcome = o; S.cur.earned = earned; S.cur.max = max;
    S.cur.deltas = applyEffects(o && o.effects);
    S.phase = "outcome";
    save(); render();
  }

  /* ---------------- HUD ---------------- */
  function pips(n) {
    var h = '<span class="pips">';
    for (var i = 1; i <= 10; i++) h += '<i' + (i <= n ? ' class="on"' : "") + "></i>";
    return h + "</span>";
  }
  function hud(id) {
    var sc = SCENES[id], ch = chapterOf(id), v = S.vars;
    var place = ch === 5 ? "Η τελευταία βραδιά" : "Κεφάλαιο " + ch + " · " + CHAPTERS[ch].name;
    var stats = [
      '<span class="stat' + (v.euros < 0 ? " stat--warn" : "") + '" title="Family budget"><img src="' + ASSET + 'icons/euro.svg" alt="">' + v.euros + " €</span>",
      '<span class="stat" title="Family mood"><img src="' + ASSET + 'icons/mood.svg" alt="">' + pips(v.mood) + "</span>",
      '<span class="stat' + (v.battery <= 15 ? " stat--warn" : "") + '" title="Ελένη\'s phone"><img src="' + ASSET + 'icons/battery.svg" alt="">' + v.battery + "%</span>",
      '<span class="stat' + (v.suitcase !== "with_family" ? " stat--warn" : "") + '" title="Ελένη\'s suitcase"><img src="' + ASSET + 'icons/suitcase.svg" alt=""><span class="stat__label">' + esc(VALUE_LABEL[v.suitcase]) + "</span></span>",
      '<span class="stat' + (v.passport !== "ok" ? " stat--warn" : "") + '" title="Dad\'s passport"><img src="' + ASSET + 'icons/passport.svg" alt="">' + (v.passport === "ok" ? "✓" : '<span class="stat__label">' + esc(VALUE_LABEL[v.passport]) + "</span>") + "</span>"
    ];
    if (ch >= 3) stats.push('<span class="stat" title="Village reputation"><img src="' + ASSET + 'icons/village.svg" alt="">' + pips(v.village_rep) + "</span>");
    if (!v.azor_found) stats.push('<span class="stat stat--warn" title="Αζόρ is missing"><img src="' + ASSET + 'icons/azor.svg" alt=""><span class="stat__label">missing</span></span>');
    if (v.rumor_engaged) stats.push('<span class="stat stat--warn" title="The village thinks you are engaged"><img src="' + ASSET + 'icons/rumor.svg" alt=""><span class="stat__label">engaged?!</span></span>');
    if (ch >= 4) stats.push('<span class="stat" title="Friends from the ship"><img src="' + ASSET + 'icons/friends.svg" alt="">' + v.friends.length + "</span>");
    return '<div class="hud"><div class="hud__place"><span class="hud__chapter" lang="el">' + esc(place) +
      '</span><span class="hud__scene">' + esc((id === "5" ? "" : id + " ") + sc.title) + '</span></div>' +
      '<div class="hud__stats">' + stats.join("") + '<button class="stat stat--menu" type="button" data-act="nav" title="Menu: jump to a scene or go to the title screen">☰</button></div></div>';
  }

  function stageOpen(sky, bg, extra) {
    return '<div class="stage stage--' + sky + (S && S.hideGloss ? " hide-gloss" : "") + (extra ? " " + extra : "") + '">' +
      (bg ? img("stage__bg", bg, "") : "");
  }

  /* ---------------- screens ---------------- */
  function renderTitle() {
    var saved = loadSave();
    var canContinue = saved && !saved.ended && saved.scene;
    var where = canContinue ? (saved.scene === "5" ? "finale" : saved.scene) : "";
    var h = '<div class="stage stage--ch4">' + img("stage__bg", bgFor("5"), "") +
      '<div class="title-screen"><div class="title-screen__left">' +
      '<h1 class="logo"><span class="logo__small">Το</span><span class="logo__chaos"><span>χ</span><span>ά</span><span>ο</span><span>ς</span></span><span class="logo__name">του Γιάννη</span></h1>' +
      '<span class="title-screen__sub">A Greek A1 trip in 4 chapters · Steps 1–9</span>' +
      '<div class="menu"><button class="btn btn--primary btn--big" type="button" data-act="new">Παίξε<small>NEW TRIP</small></button>' +
      (canContinue ? '<button class="btn btn--big" type="button" data-act="continue">Συνέχεια<small>CONTINUE · ' + esc(where) + "</small></button>" : "") +
      '<button class="btn btn--big" type="button" data-act="nav">Κεφάλαια<small>JUMP TO A SCENE</small></button>' +
      "</div>" +
      '<p class="title-screen__note">Type with a Greek keyboard. Accents and the final -ν count. Two tries per exercise.</p>' +
      (saved && saved.overrides && saved.overrides.length ? '<button class="gloss-toggle" type="button" data-act="overrides">Overrides list (' + saved.overrides.length + ")</button>" : "") +
      "</div></div>" +
      '<div class="lineup">' + img("", portrait("mom", "happy"), "Mom") + img("", portrait("dad", "happy"), "Dad") +
      img("lead", portrait("giannis", "happy"), "Γιάννης") + img("", portrait("eleni", "annoyed"), "Ελένη") +
      img("dog", portrait("azor", "happy"), "Αζόρ") + "</div></div>";
    app.innerHTML = h;
  }

  function renderMap() {
    var ch = chapterOf(S.scene);
    var pins = "";
    [1, 2, 3, 4].forEach(function (n) {
      var p = PINS[n], fill = n < ch ? "#5E8C3A" : n === ch ? "#F2C14E" : "#FBFAF6", tc = n < ch ? "#FBFAF6" : "#22332B";
      pins += '<g transform="translate(' + p[0] + " " + p[1] + ')"><circle r="20" fill="' + fill + '" stroke="#22332B" stroke-width="4"/>' +
        '<text y="7" text-anchor="middle" font-size="20" fill="' + tc + '">' + (n < ch ? "✓" : n) + "</text>" +
        '<text x="' + p[3] + '" y="' + p[4] + '" font-size="26" fill="#22332B">' + p[2] + "</text></g>";
    });
    pins += '<g transform="translate(588 262)"><circle r="9" fill="#FBFAF6" stroke="#22332B" stroke-width="3"/><text x="16" y="28" font-size="20" fill="#22332B">Πειραιάς</text></g>';
    var you = PINS[ch];
    var marker = '<g transform="translate(' + you[0] + " " + (you[1] - 76) + ')"><path d="M 0 60 L -16 30 A 34 34 0 1 1 16 30 Z" fill="#1F6FA8" stroke="#22332B" stroke-width="4" stroke-linejoin="round"/>' +
      '<circle r="27" cy="2" fill="#FBFAF6"/><image href="' + ASSET + 'characters/giannis_happy.svg" x="-27" y="-28" width="54" height="64"/></g>';
    var svg = window.MAP_BASE.replace("</svg>", '<g font-family="Commissioner, sans-serif" font-weight="800">' + pins + "</g>" + marker + "</svg>");
    var t = TRAVEL[ch];
    app.innerHTML = '<div class="stage stage--ch' + ch + '">' + svg +
      '<div class="hud" style="right:auto"><div class="hud__place"><span class="hud__chapter" lang="el">Το ταξίδι</span><span class="hud__scene">Next: Κεφάλαιο ' + ch + " · " + CHAPTERS[ch].name + "</span></div></div>" +
      '<div class="map-legend"><b>' + esc(t.title) + "</b><span>" + esc(t.text) + "</span>" +
      '<span class="map-legend__row"><i style="background: var(--olive); color: var(--whitewash)">✓</i>Chapters done</span>' +
      '<span class="map-legend__row"><i style="background: var(--gold)">' + ch + "</i>Next chapter</span>" +
      '<span class="map-legend__row"><i style="background: var(--whitewash)">' + Math.min(ch + 1, 4) + "</i>Still to come</span>" +
      '<button class="btn btn--primary" type="button" data-act="go-chapter" style="margin-top:0.4em">Πάμε! ›</button></div></div>';
  }

  function renderChapter() {
    var ch = chapterOf(S.scene), c = CHAPTERS[ch];
    var names = MAIN.filter(function (id) { return chapterOf(id) === ch; }).map(function (id) {
      return "<span>" + esc(id + " " + (SCENES[id] ? SCENES[id].title : "")) + "</span>";
    }).join("");
    app.innerHTML = '<div class="stage stage--' + c.sky + '">' + img("stage__bg", bgFor(c.card), "") +
      '<div class="chapter-card"><span class="chapter-card__num" lang="el">Κεφάλαιο ' + ch + "</span>" +
      '<h2 class="chapter-card__name">' + esc(c.name) + "</h2>" +
      '<span class="chapter-card__line">' + esc(c.line) + ' <small style="font-family: var(--font-ui); color: var(--ink-soft)">' + esc(c.gloss) + "</small></span>" +
      '<div class="chapter-card__scenes">' + names + "</div></div>" +
      '<button class="btn btn--primary btn--big" type="button" data-act="start-scene" style="position:absolute; right:2em; bottom:2em">Ξεκίνα ›</button></div>';
  }

  function narrationLines(sc) {
    var h = sc.situation && !sc.recovery ? '<p class="narration__line">' + esc(sc.situation) + "</p>" : "";
    (sc.narration || []).forEach(function (l, i) {
      if (S.cur && S.cur.narr ? S.cur.narr.indexOf(i) < 0 : !cond(l.when)) return;
      if (!l.who) { h += '<p class="narration__line">' + esc(l.text) + "</p>"; return; }
      h += '<div class="narration__line narration__line--greek"><span class="narration__who">' + esc(charName(l.who)) + "</span>" +
        (l.greek ? '<span class="narration__greek">' + esc(l.greek) + "</span>" + (l.gloss ? '<span class="narration__gloss">' + esc(l.gloss) + "</span>" : "")
                 : "<span>" + esc(l.text) + "</span>") + "</div>";
    });
    return h;
  }
  function deltaChips(list) {
    return (list || []).map(function (d) { return '<span class="delta delta--' + d.dir + '">' + esc(d.text) + "</span>"; }).join("");
  }

  function renderNarration() {
    var sc = SCENES[S.scene], ch = chapterOf(S.scene), cast = sc.cast || {};
    var start = S.cur && S.cur.startDeltas && S.cur.startDeltas.length ? '<div class="outcome__changes">' + deltaChips(S.cur.startDeltas) + "</div>" : "";
    app.innerHTML = stageOpen(CHAPTERS[ch].sky, bgFor(sc.bg || sc.id)) + hud(S.scene) +
      (cast.left ? img("portrait portrait--left", portrait(cast.left, moodExpr(cast.left, "neutral")), charName(cast.left)) : "") +
      (cast.right ? img("portrait portrait--right", portrait(cast.right, moodExpr(cast.right, "neutral")), charName(cast.right)) : "") +
      '<div class="narration">' + narrationLines(sc) + start +
      '<div class="narration__foot"><button class="gloss-toggle" type="button" data-act="gloss">' + (S.hideGloss ? "Show English" : "Hide English") + "</button>" +
      '<button class="btn btn--primary" type="button" data-act="to-items">' + (S.scene === "5" ? "Γράψε την κάρτα ›" : "Συνέχεια ›") + "</button></div></div></div>";
    focusFirst('[data-act="to-items"]');
  }

  function firstSentence(t) { var m = String(t || "").match(/^[^.!?]*[.!?]/); return m ? m[0] : t; }
  function renderRecovery() {
    var sc = SCENES[S.scene], ch = chapterOf(S.scene), cast = sc.cast || {};
    var stars = sc.items.filter(function (it) { return it.key; }).length;
    var say = (sc.narration || []).filter(function (l) { return l.greek && cond(l.when); })[0];
    app.innerHTML = stageOpen(CHAPTERS[ch].sky, bgFor(sc.bg || sc.id)) + hud(S.scene) +
      '<div class="banner-recovery"><span class="banner-recovery__kicker" lang="el">Σκηνή διάσωσης · from ' + esc(sc.from) + " C</span>" +
      '<span class="banner-recovery__title">' + esc(sc.title) + "</span>" +
      '<span class="banner-recovery__rule">' + esc(sc.situation) + " Get 60% or more to limit the damage.</span>" +
      '<div class="banner-recovery__stakes"><span>Pass: ' + esc(firstSentence(sc.results.pass.text)) + "</span><span>Fail: " + esc(firstSentence(sc.results.fail.text)) + "</span>" +
      "<span>" + S.cur.items.length + " exercises · " + stars + " ★</span></div></div>" +
      (cast.left ? img("portrait portrait--left", portrait(cast.left, "neutral"), charName(cast.left)) : "") +
      img("portrait portrait--right", portrait("giannis", "worried"), "Γιάννης") +
      (say ? '<div class="bubble" style="top: 19em"><div class="bubble__who" lang="el">' + esc(charName(say.who)) + '</div><div class="bubble__greek">' + esc(say.greek) + '</div><div class="bubble__gloss">' + esc(say.gloss || "") + "</div></div>" : "") +
      '<button class="btn btn--primary btn--big" type="button" data-act="' + ((sc.narration || []).length ? "to-narration" : "to-items") + '" style="position:absolute; right:2em; bottom:2em">Ξεκίνα ›</button></div>';
    focusFirst('.btn--big');
  }

  /* ---------------- exercises ---------------- */
  function curItem() { var sc = SCENES[S.scene]; return sc.items[S.cur.items[S.cur.i]]; }
  function ist() {
    if (!S.cur.ist) S.cur.ist = { misses: 0, done: false, phase: "main", locked: {}, disabled: [], order: null, last: null, fb: null };
    return S.cur.ist;
  }

  function dots() {
    var h = '<span class="dots">';
    S.cur.items.forEach(function (ix, k) {
      var r = S.cur.res[ix];
      h += "<i" + (k === S.cur.i ? ' class="now"' : r ? (r.earned > 0 ? ' class="ok"' : ' class="bad"') : "") + "></i>";
    });
    return h + "</span>";
  }

  function fillSentence(it, values, statuses, lockedOnly) {
    var parts = String(it.sentence).split(/\{(\d+)\}/), h = "";
    for (var i = 0; i < parts.length; i++) {
      if (i % 2 === 0) { h += esc(parts[i]); continue; }
      var g = parseInt(parts[i], 10) - 1, gap = it.gaps[g] || { cue: "?", answers: [""] };
      if (lockedOnly) { h += "<ins>" + esc(values ? values[g] : gap.answers[0]) + "</ins>"; continue; }
      var st = statuses[g] || "", val = values[g] || "";
      h += '<span class="gap' + (st ? " is-" + st : "") + '"><input data-gap="' + g + '" value="' + esc(val) + '"' +
        (st === "ok" ? " readonly" : "") + ' autocomplete="off" autocapitalize="off" spellcheck="false" lang="el" aria-label="' + esc(gap.cue) +
        '" style="--w:' + gapWidth(val) + 'em"><span class="gap__hint">[' + esc(gap.cue) + "]</span></span>";
    }
    return h;
  }
  function gapWidth(v) { return Math.max(7, Math.min(22, (v || "").length * 0.62 + 2)).toFixed(1); }
  function solutionText(it) {
    switch (it.type) {
      case "FILL": return fillSentence(it, null, null, true);
      case "CHOICE": return "<ins>" + esc(it.options[0]) + "</ins>";
      case "GE": return esc(it.options[0]) + ' · <ins lang="el">' + esc(it.keyword.answers[0]) + "</ins>";
      case "RECALL": return it.parts.map(function (p) { return esc(p.cue) + " → <ins>" + esc(p.answers[0]) + "</ins>"; }).join(" · ");
      default: return "<ins>" + esc((it.answers || [""])[0]) + "</ins>";
    }
  }

  function inputLine(id, val, label, placeholder) {
    return '<input class="input" id="' + id + '" data-in="0" value="' + esc(val || "") + '" autocomplete="off" autocapitalize="off" spellcheck="false" lang="el" aria-label="' + esc(label) + '"' +
      (placeholder ? ' placeholder="' + esc(placeholder) + '"' : "") + ">";
  }

  // Body of the exercise panel, by type.
  function bodyHTML(it, st) {
    var hint = it.hint ? ' <span class="prompt__hint">' + esc(it.hint) + "</span>" : "";
    var prompt = '<div class="prompt">' + esc(it.prompt || "") + hint + "</div>";
    var last = st.last || {};
    var btn = '<button class="btn btn--primary" type="button" data-act="check">Έλεγχος ↵</button>';
    switch (it.type) {
      case "FILL":
        return prompt + '<p class="sentence">' + fillSentence(it, last.values || [], st.locked) + "</p>" +
          '<div class="answer" style="justify-content:flex-end">' + btn + "</div>";
      case "CHOICE":
        if (!st.order) st.order = shuffle(it.options.map(function (_, i) { return i; }));
        return prompt + '<div class="options">' + st.order.map(function (i) {
          return '<button class="btn option' + (st.disabled.indexOf(i) >= 0 ? " is-wrong" : "") + '" type="button" data-opt="' + i + '"' +
            (st.disabled.indexOf(i) >= 0 || st.done ? " disabled" : "") + ">" + esc(it.options[i]) + "</button>";
        }).join("") + "</div>";
      case "GE":
        if (st.phase === "main") {
          if (!st.order) st.order = shuffle(it.options.map(function (_, i) { return i; }));
          return '<div class="prompt">What does ' + esc(it.speaker ? charName(it.speaker) : "the speaker") + ' mean? <span class="prompt__hint">Pick the meaning.</span></div>' +
            '<div class="options options--en">' + st.order.map(function (i) {
              return '<button class="btn option" type="button" data-opt="' + i + '"' + (st.disabled.indexOf(i) >= 0 || st.done ? " disabled" : "") +
                (st.disabled.indexOf(i) >= 0 ? ' data-wrong="1"' : "") + ">" + esc(it.options[i]) + "</button>";
            }).join("") + "</div>";
        }
        return '<div class="prompt">From memory: how did ' + esc(it.speaker ? charName(it.speaker) : "they") + " say <q>" + esc(it.keyword.cue) + "</q>?" +
          ' <span class="prompt__hint">Meaning: ' + esc(it.options[0]) + "</span></div>" +
          '<div class="answer">' + inputLine("ans", last.text, "Greek word") + btn + "</div>";
      case "FIX":
        return '<div class="fix">' + (it.frame === "phone"
            ? '<div class="phone" aria-label="Message"><div class="phone__bar"><span>09:41</span><span>' + esc(it.from || "") + '</span><span>●●●</span></div><div class="phone__msg">' + esc(it.text) + '</div><div class="phone__from">' + (it.errors || "?") + " error" + (it.errors === 1 ? "" : "s") + "</div></div>"
            : '<div class="sign' + (it.frame === "note" ? " sign--note" : "") + '">' + (it.from ? '<small class="sign__from">' + esc(it.from) + "</small>" : "") + esc(it.text) + '<small class="sign__from">' + (it.errors || "?") + " error" + (it.errors === 1 ? "" : "s") + "</small></div>") +
          '<div class="fix__side">' + prompt + '<div class="answer">' + inputLine("ans", last.text != null ? last.text : it.text, "Corrected text") + btn + "</div></div></div>";
      case "RECALL":
        return prompt + '<div class="recall-list">' + it.parts.map(function (p, k) {
          var stt = st.locked[k] || "";
          return '<label class="recall-row' + (stt ? " is-" + stt : "") + '"><span class="recall__cue">' + esc(p.cue) + "</span>" +
            '<input class="input" data-gap="' + k + '" value="' + esc((last.values || [])[k] || "") + '"' + (stt === "ok" ? " readonly" : "") +
            ' autocomplete="off" autocapitalize="off" spellcheck="false" lang="el" aria-label="Greek for ' + esc(p.cue) + '"></label>';
        }).join("") + "</div>" + '<div class="answer" style="justify-content:flex-end">' + btn + "</div>";
      case "ORDER":
        if (!st.order) st.order = shuffle(it.tiles.map(function (_, i) { return i; }));
        var line = st.line || [];
        return prompt + '<div class="line" data-line aria-label="Your sentence">' + line.map(function (i) {
            return '<button class="tile" type="button" data-tile="' + i + '">' + esc(it.tiles[i]) + "</button>";
          }).join("") + "</div>" +
          '<div class="tiles" data-pool>' + st.order.filter(function (i) { return line.indexOf(i) < 0; }).map(function (i) {
            return '<button class="tile" type="button" data-tile="' + i + '">' + esc(it.tiles[i]) + "</button>";
          }).join("") + "</div>" +
          '<div class="answer" style="justify-content:flex-end"><button class="btn" type="button" data-act="reset-tiles">Ξανά</button>' + btn + "</div>";
      default: // EG, REPLY
        return prompt + '<div class="answer">' + inputLine("ans", last.text, "Your answer in Greek") + btn + "</div>";
    }
  }

  function feedbackHTML(fb) {
    if (!fb) return "";
    var cls = fb.cls, badge = cls === "ok" ? "✓" : cls === "accent" ? "!" : "✗";
    var h = '<div class="feedback feedback--' + cls + '" role="status"><span class="feedback__badge">' + badge + "</span>" +
      '<span class="feedback__title">' + fb.title + "</span>";
    if (fb.yours) h += '<span class="feedback__answer feedback__yours">' + fb.yours + "</span>";
    if (fb.answer) h += '<span class="feedback__answer">' + fb.answer + "</span>";
    if (fb.rule) h += '<span class="feedback__rule">' + esc(fb.rule) + "</span>";
    h += '<span class="feedback__actions">';
    if (fb.override) h += '<button class="btn btn--small" type="button" data-act="override">Όχι, το είχα σωστό <small>No, I got it right</small></button>';
    if (fb.next) h += '<button class="btn btn--primary" type="button" data-act="next">Επόμενο ›</button>';
    return h + "</span></div>";
  }

  function markTokens(r) {
    if (!r || !r.inputTokens) return "";
    var h = r.inputTokens.map(function (t, i) { return r.bad.indexOf(i) >= 0 ? "<mark>" + esc(t) + "</mark>" : esc(t); }).join(" ");
    if (r.missing) h += ' <span class="feedback__missing">+ ' + r.missing + " missing word" + (r.missing > 1 ? "s" : "") + "</span>";
    return h;
  }

  function renderExercise() {
    var sc = SCENES[S.scene], it = curItem(), st = ist(), ch = chapterOf(S.scene), cast = sc.cast || {};
    if (S.scene === "5") return renderPostcard();
    var left = it.speaker || cast.left;
    var reaction = st.fb ? (st.fb.cls === "ok" ? "happy" : "worried") : "neutral";
    var showBubble = it.say && !(it.type === "GE" && st.phase === "key");
    var keyChip = it.key ? '<span class="chip chip--key"><img src="' + ASSET + 'icons/star.svg" alt="">Key line · 3 points</span>' : "";
    var triesChip = !st.done ? '<span class="chip chip--tries">Try ' + Math.min(st.misses + 1, 2) + " / 2</span>" : "";
    app.innerHTML = stageOpen(CHAPTERS[ch].sky, bgFor(sc.bg || sc.id)) + hud(S.scene) +
      (left ? img("portrait portrait--left", portrait(left, moodExpr(left, "neutral")), charName(left)) : "") +
      img("portrait portrait--right", portrait("giannis", reaction), "Γιάννης") +
      '<div class="panel" data-type="' + it.type + '"><div class="panel__head"><span class="chip chip--type" lang="el">' + TYPE_LABEL[it.type] + "</span>" + keyChip + triesChip +
      '<button class="gloss-toggle" type="button" data-act="gloss">' + (S.hideGloss ? "Show English" : "Hide English") + "</button>" +
      '<div class="progress"><span>' + (S.cur.i + 1) + " / " + S.cur.items.length + "</span>" + dots() + "</div></div>" +
      bodyHTML(it, st) + feedbackHTML(st.fb) + "</div>" +
      (showBubble ? '<div class="bubble"><div class="bubble__who" lang="el">' + esc(charName(it.speaker || left)) + '</div><div class="bubble__greek">' + esc(it.say) + "</div>" +
        (it.sayGloss && it.type !== "GE" ? '<div class="bubble__gloss">' + esc(it.sayGloss) + "</div>" : "") + "</div>" : "") +
      "</div>";
    afterRenderExercise(st);
  }

  function afterRenderExercise(st) {
    awaitingNext = st.done;
    if (st.done) { focusFirst('[data-act="next"]'); return; }
    var inputs = app.querySelectorAll("input:not([readonly])");
    inputs.forEach(function (inp) {
      inp.addEventListener("input", function () { if (inp.dataset.gap != null && inp.closest(".gap")) inp.style.setProperty("--w", gapWidth(inp.value) + "em"); });
    });
    if (inputs.length) { inputs[0].focus(); var v = inputs[0].value; inputs[0].setSelectionRange(v.length, v.length); }
    else focusFirst(".option:not([disabled]), .tile, [data-act=check]");
  }
  function focusFirst(sel) { var el = app.querySelector(sel); if (el) el.focus(); }

  // Collect the player's answer and grade it. Returns null if nothing to grade.
  function grade(it, st) {
    var C = window.Checker;
    function worst(rs) {
      if (rs.some(function (r) { return r.kind === "wrong" || r.kind === "empty"; })) return "wrong";
      if (rs.some(function (r) { return r.kind === "accent"; })) return "accent";
      return "nu";
    }
    if (it.type === "FILL" || it.type === "RECALL") {
      var vals = [], rs = [], all = true, list = it.type === "FILL" ? it.gaps : it.parts;
      app.querySelectorAll("[data-gap]").forEach(function (inp) { vals[+inp.dataset.gap] = inp.value; });
      list.forEach(function (g, k) {
        var r = C.check(vals[k] || "", g.answers);
        rs.push(r); st.locked[k] = r.ok ? "ok" : "bad"; if (!r.ok) all = false;
      });
      st.last = { values: vals };
      var yours = list.map(function (g, k) { return rs[k].ok ? esc(vals[k]) : "<mark>" + esc(vals[k] || "—") + "</mark>"; }).join(" · ");
      return { ok: all, kind: all ? "ok" : worst(rs.filter(function (r) { return !r.ok; })), yours: yours, text: vals.join(" · ") };
    }
    if (it.type === "ORDER") {
      var words = (st.line || []).map(function (i) { return it.tiles[i]; }).join(" ");
      var r = C.check(words, it.answers);
      st.last = { text: words };
      return { ok: r.ok, kind: r.ok ? "ok" : r.kind, yours: markTokens(r), text: words };
    }
    var inp = app.querySelector("#ans"), val = inp ? inp.value : "";
    var answers = it.type === "GE" ? it.keyword.answers : it.answers;
    var res = C.check(val, answers, { freeOrder: it.type === "EG" || it.type === "REPLY" });
    st.last = { text: val };
    return { ok: res.ok, kind: res.ok ? "ok" : res.kind, yours: markTokens(res), text: val };
  }

  function award(it, st, misses, override) {
    var max = itemMax(it), earned = misses === 0 ? max : misses === 1 ? max / 2 : 0;
    var ix = S.cur.items[S.cur.i];
    S.cur.res[ix] = { earned: earned, misses: misses, override: !!override };
    if (misses > 0 && !override) {
      String(it.tests || "").split(";").map(function (t) { return t.trim(); }).filter(Boolean).forEach(function (t) {
        S.missed[t] = (S.missed[t] || 0) + 1;
      });
    }
    return earned;
  }

  function onCheck() {
    var it = curItem(), st = ist();
    if (st.done) return;
    var r = grade(it, st);
    if (!r) return;
    if (r.kind === "empty" || (r.text != null && !String(r.text).replace(/[\s·—]/g, ""))) { renderExercise(); flash("Type your answer first."); return; }
    resolve(it, st, r);
  }

  function resolve(it, st, r) {
    if (r.ok) {
      if (it.type === "GE" && st.phase === "main") { st.phase = "key"; st.fb = null; st.last = null; save(); renderExercise(); return; }
      var e = award(it, st, st.misses);
      st.done = true;
      st.fb = { cls: "ok", title: (st.misses ? "Σωστό τη δεύτερη φορά! +" : "Σωστό! +") + fmt(e), answer: solutionText(it), rule: it.tests, next: true };
    } else {
      st.misses++;
      var canOverride = !(it.type === "CHOICE" || (it.type === "GE" && st.phase === "main"));
      var why = r.kind === "accent" ? "«Accent!»" : r.kind === "nu" ? "Check the final -ν." : "Όχι ακριβώς.";
      if (st.misses < 2) {
        st.fb = { cls: r.kind === "wrong" ? "wrong" : "accent", title: why + " Try once more for half points.", yours: r.yours,
                  rule: r.kind === "accent" ? "A word has a wrong or missing accent." : r.kind === "nu" ? "τον / έναν keep -ν; την / δεν / μην keep it only before a vowel or κ π τ ξ ψ γκ μπ ντ τσ τζ." : "",
                  override: canOverride, attempt: r.text };
      } else {
        award(it, st, 2);
        if (r.kind === "accent") S.missed["Accents"] = (S.missed["Accents"] || 0) + 1;
        if (r.kind === "nu") S.missed["Final -ν"] = (S.missed["Final -ν"] || 0) + 1;
        st.done = true;
        st.fb = { cls: r.kind === "wrong" ? "wrong" : "accent", title: why + " +0", yours: r.yours, answer: "Correct: " + solutionText(it),
                  rule: it.tests, override: canOverride, next: true, attempt: r.text };
      }
    }
    save(); renderExercise();
  }

  function onPick(i) {
    var it = curItem(), st = ist();
    if (st.done) return;
    if (i === 0) { resolve(it, st, { ok: true, kind: "ok" }); return; }
    st.disabled.push(i);
    resolve(it, st, { ok: false, kind: "wrong", yours: "<mark>" + esc(it.options[i]) + "</mark>", text: it.options[i] });
  }

  function onOverride() {
    var it = curItem(), st = ist(), sc = SCENES[S.scene];
    var missesBefore = Math.max(0, st.misses - 1);   // the attempt the player says was right
    if (st.done) {
      // undo the 0-point result and the tags it logged
      String(it.tests || "").split(";").map(function (t) { return t.trim(); }).filter(Boolean).forEach(function (t) {
        if (S.missed[t]) S.missed[t]--;
      });
    }
    var e = award(it, st, missesBefore, true);
    S.overrides.push({ scene: S.scene, id: it.id, type: it.type, typed: st.fb && st.fb.attempt || "",
                       expected: it.type === "FILL" ? it.gaps.map(function (g) { return g.answers[0]; }).join(" · ")
                               : it.type === "RECALL" ? it.parts.map(function (p) { return p.answers[0]; }).join(" · ")
                               : it.type === "GE" ? it.keyword.answers[0] : (it.answers || it.options || [""])[0],
                       when: new Date().toISOString() });
    st.done = true;
    st.fb = { cls: "ok", title: "Counted as correct · +" + fmt(e), answer: "Listed answer: " + solutionText(it),
              rule: "Saved to the overrides list so the answer can be added later.", next: true };
    save(); render();
    void sc;
  }

  function onNext() {
    if (S.phase !== "items") return;
    S.cur.i++; S.cur.ist = null;
    if (S.cur.i >= S.cur.items.length) { finishScene(); return; }
    save(); render();
  }

  function flash(msg) {
    var f = document.createElement("div");
    f.className = "toast"; f.textContent = msg;
    (app.querySelector(".stage") || app).appendChild(f);
    setTimeout(function () { f.remove(); }, 1800);
  }

  /* ---------------- finale postcard ---------------- */
  function renderPostcard() {
    var sc = SCENES["5"], st = ist(), it = curItem();
    var lines = "";
    S.cur.items.forEach(function (ix, k) {
      var item = sc.items[ix];
      var sentence = item.type === "FILL" ? item.sentence : (item.prompt || "");
      if (k < S.cur.i) {
        lines += '<p class="sentence postcard__done">' + (item.type === "FILL" ? fillSentence(item, null, null, true) : "<ins>" + esc(item.answers[0]) + "</ins>") + "</p>";
      } else if (k === S.cur.i) {
        if (item.type === "FILL") lines += '<p class="sentence postcard__now">' + fillSentence(item, (st.last && st.last.values) || [], st.locked) + "</p>";
        else lines += '<div class="postcard__now postcard__eg"><span class="prompt">' + esc(item.prompt) + (item.hint ? ' <span class="prompt__hint">' + esc(item.hint) + "</span>" : "") + "</span>" + inputLine("ans", st.last && st.last.text, "Your sentence in Greek") + "</div>";
      } else {
        lines += '<p class="sentence postcard__todo">' + esc(item.type === "FILL" ? sentence.replace(/\{\d+\}/g, "____") : "____ ____ ____") + "</p>";
      }
    });
    app.innerHTML = '<div class="stage stage--paper' + (S.hideGloss ? " hide-gloss" : "") + '">' +
      '<div class="postcard"><div class="postcard__front">' + img("", bgFor("5"), "Rhodes at sunset") + '<span class="postcard__greeting">Χαιρετίσματα<br>από τη Ρόδο</span></div>' +
      '<div class="postcard__back"><div class="postmark" lang="el">ΡΟΔΟΣ<br>★<br>2026</div>' +
      '<p class="sentence" style="font-weight:600">«Αγαπητή γιαγιά,»</p>' + lines +
      '<div class="postcard__score"><span class="chip chip--type" lang="el">Καρτ ποστάλ · ' + (S.cur.i + 1) + " / " + S.cur.items.length + "</span>" +
      (st.done ? "" : '<span class="chip chip--tries">Try ' + Math.min(st.misses + 1, 2) + ' / 2</span><button class="btn btn--primary" type="button" data-act="check">Έλεγχος ↵</button>') + "</div></div></div>" +
      '<div class="pc-feedback">' + feedbackHTML(st.fb) + "</div></div>";
    void it;
    var now = app.querySelector(".postcard__now");
    if (now) now.scrollIntoView({ block: "center" });
    afterRenderExercise(st);
  }

  /* ---------------- outcome ---------------- */
  function renderOutcome() {
    var sc = SCENES[S.scene], ch = chapterOf(S.scene), c = S.cur, o = c.outcome || { text: "" }, g = c.grade;
    var good = g === "A" || g === "pass", mid = g === "B";
    var spk = (o.say && o.say.who) || (sc.cast && sc.cast.left) || "giannis";
    var spkExpr = good ? "happy" : mid ? "worried" : "shocked";
    var family = ch === 4 && g === "C" ? "rene" : (S.scene.indexOf("1.") >= 0 || S.scene.indexOf("2.") >= 0) ? "eleni" : "dad";
    var famExpr = good ? "happy" : mid ? "worried" : "annoyed";
    var letter = g === "pass" ? "✓" : g === "fail" ? "✗" : g;
    var stampColor = good ? "var(--olive)" : mid ? "var(--sunset)" : "var(--terracotta)";
    app.innerHTML = stageOpen(CHAPTERS[ch].sky, bgFor(sc.bg || sc.id)) +
      '<div class="outcome-tabs" aria-label="Outcome">' + (sc.recovery ? '<span class="' + (g === "pass" ? "on" : "") + '">Pass</span><span class="' + (g === "fail" ? "on" : "") + '">Fail</span>'
        : ["A", "B", "C"].map(function (x) { return '<span class="' + (x === g ? "on" : "") + '">' + x + "</span>"; }).join("")) + "</div>" +
      '<div class="comic"><div class="comic__panel">' + img("who", portrait(spk, spkExpr), charName(spk)) +
      '<span class="comic__caption">' + esc(o.caption || sc.title) + "</span>" +
      (o.say ? '<span class="comic__say">' + esc(o.say.greek) + (o.say.gloss ? '<small class="comic__gloss">' + esc(o.say.gloss) + "</small>" : "") + "</span>" : "") + "</div>" +
      '<div class="comic__panel" style="background: var(--' + CHAPTERS[ch].sky.replace("ch1", "ch1-athens").replace("ch2", "ch2-sparti").replace("ch3", "ch3-vasaras").replace("ch4", "ch4-rhodes") + ')">' +
      img("who", portrait(family, moodExpr(family, famExpr)), charName(family)) + '<span class="comic__caption">' + esc(charName(family)) + ": " + esc(GRADE[g].family) + "</span></div>" +
      '<div class="comic__panel"><div class="comic__result"><span class="grade-stamp" style="background:' + stampColor + '"><b>' + letter + "</b> " + esc(GRADE[g].name) + "</span>" +
      '<p class="outcome__text">' + esc(o.text) + "</p>" +
      '<div class="outcome__changes" style="flex-direction:column; align-items:flex-start">' + deltaChips(c.deltas) +
      '<span class="delta delta--same">Score ' + fmt(c.earned) + " / " + c.max + " · " + pct(c.earned, c.max) + "%</span></div>" +
      '<button class="btn btn--primary" type="button" data-act="after-outcome" style="align-self:flex-start">' +
      (o.next && !sc.recovery ? "Σκηνή διάσωσης ›" : "Επόμενη σκηνή ›") + "</button></div></div></div></div>";
    focusFirst('[data-act="after-outcome"]');
  }

  /* ---------------- endings + rank ---------------- */
  function chooseEnding() {
    var v = S.vars;
    if (v.rumor_engaged && v.village_rep >= 7) return { key: "engaged", kicker: "Secret ending · rumour + village 7+", title: "Ο αρραβώνας", sky: "ch3", bg: bgFor("3.4"), secret: true,
      text: "The phone rings at the airport: Βασαράς has organized an engagement party for Γιάννης, and grandpa has invited Κατερίνα the pharmacist. The family misses the flight to go.",
      group: [["pappous", "happy"], ["giannis", "shocked"], ["pharmacist", "happy"]] };
    if (v.suitcase === "with_family" && v.passport === "ok" && v.mood >= 7) return { key: "perfect", kicker: "Suitcase + passport safe · mood 7+", title: "Τέλειο ταξίδι", sky: "ch4", bg: bgFor("5"),
      text: "A smooth flight home. Mom admits Γιάννης's Greek saved the trip.", group: [["mom", "happy"], ["giannis", "happy"], ["dad", "happy"]] };
    if (v.mood <= 3) return { key: "angry", kicker: "Mood 3 or less", title: "Όλοι θυμωμένοι", sky: "ch4", bg: bgFor("4.2"),
      text: "Nobody talks on the flight home. Ελένη posts “never again”. Then she adds a photo of the sea.", group: [["dad", "annoyed"], ["eleni", "annoyed"], ["mom", "annoyed"]] };
    return { key: "default", kicker: "Default ending", title: "Χάος, αλλά με αγάπη", sky: "ch4", bg: bgFor("5"),
      text: "Lost things, wrong buses, a village that won't forget them: the best trip they've ever had.", group: [["mom", "happy"], ["dad", "happy"], ["giannis", "happy"], ["eleni", "happy"]] };
  }
  function tags() {
    var v = S.vars, t = [];
    if (!v.azor_found) t.push({ title: "Ο Αζόρ ταξιδεύει", text: "At the airport, Dad's big bag barks. Αζόρ has been with them since Βασαράς.", pic: portrait("azor", "sneaky"), bg: "var(--ch1-athens)" });
    if (v.suitcase === "lost") t.push({ title: "Η βαλίτσα στο Σικάγο", text: "Ten days after they get home, Ελένη's suitcase arrives in Chicago with a Greek sticker: «Ρόδος → Αθήνα → Σικάγο».", pic: ASSET + "icons/suitcase.svg", bg: "var(--stone)" });
    if (v.euros < 0) t.push({ title: "Πιάτα στην ταβέρνα", text: "Dad washes dishes at θείος Μιχάλης's taverna on the last night to pay for the trip.", pic: portrait("dad", "worried"), bg: "var(--ch3-vasaras)" });
    if (v.friends.length >= 3) t.push({ title: "Αποχαιρετιστήριο πάρτι", text: "Κέιτ & Μαρκ, Ολένα and Μεχμέτ throw a farewell party at the taverna.", pic: ASSET + "icons/friends.svg", bg: "var(--ch4-rhodes)" });
    if (S.flags.battery_zero_ch3) t.push({ title: "Το τεράστιο σήμα", text: "Ελένη admits the village was better without a phone.", pic: portrait("eleni", "happy"), bg: "var(--ch2-sparti)" });
    return t;
  }
  function renderEnding() {
    var e = chooseEnding(), t = tags();
    var tagsH = t.length ? '<div class="tagcards">' + t.map(function (x) {
      return '<div class="tagcard"><div class="tagcard__pic" style="background:' + x.bg + '"><img src="' + esc(x.pic) + '" alt="" onerror="this.hidden=true"></div><b>' + esc(x.title) + "</b><p>" + esc(x.text) + "</p></div>";
    }).join("") + "</div>" : "";
    app.innerHTML = '<div class="stage stage--' + e.sky + '">' + img("stage__bg", e.bg, "") +
      '<div class="ending' + (e.secret ? " ending--secret" : "") + '"><span class="ending__kicker">' + esc(e.kicker) + '</span><h2 class="ending__title">' + esc(e.title) + "</h2>" +
      '<p class="ending__text">' + esc(e.text) + "</p>" + tagsH +
      '<button class="btn btn--primary" type="button" data-act="to-rank">Final rank ›</button></div>' +
      '<div class="ending__group">' + e.group.map(function (g) { return img("", portrait(g[0], g[1]), charName(g[0])); }).join("") + "</div></div>";
    focusFirst('[data-act="to-rank"]');
  }
  function totals() {
    var e = 0, m = 0;
    Object.keys(S.scores).forEach(function (k) { e += S.scores[k].earned; m += S.scores[k].max; });
    return { earned: e, max: m, pct: pct(e, m) };
  }
  function renderRank() {
    var t = totals(), p = t.pct;
    var title = p >= 85 ? ["Σχεδόν Έλληνας", "Almost Greek"] : p >= 65 ? ["Καλός τουρίστας", "Good tourist"] : ["Τουρίστας σε κίνδυνο", "Tourist in danger"];
    var top = Object.keys(S.missed).filter(function (k) { return S.missed[k] > 0; })
      .sort(function (a, b) { return S.missed[b] - S.missed[a]; }).slice(0, 3);
    S.ended = true; save();
    app.innerHTML = '<div class="stage stage--ch4">' + img("stage__bg", bgFor("5"), "") +
      '<div class="rank"><div class="rank__medal"><img src="' + ASSET + 'icons/star.svg" alt="" style="width:100%;height:100%"></div><div class="rank__info">' +
      '<span class="rank__kicker">Final rank · ' + p + "% of all points (" + fmt(t.earned) + " / " + t.max + ")</span>" +
      '<h2 class="rank__title">' + title[0] + "<small>" + title[1] + "</small></h2>" +
      '<div class="rank__bar"><i style="width:' + p + '%"></i><s style="left:65%"></s><s style="left:85%"></s></div>' +
      '<div class="rank__scale"><span style="left:0">0%</span><span style="left:65%; transform:translateX(-50%)">65% Καλός τουρίστας</span><span style="right:0">85% Σχεδόν Έλληνας</span></div>' +
      '<div class="review"><b>' + (top.length ? "Review these " + top.length + ":" : "Nothing to review. Μπράβο!") + "</b><ul>" +
      top.map(function (k) { return "<li>" + esc(k) + "<span>" + S.missed[k] + " missed</span></li>"; }).join("") + "</ul></div>" +
      '<div class="menu"><button class="btn btn--primary" type="button" data-act="new">Ξανά από την αρχή</button>' +
      (S.overrides.length ? '<button class="btn" type="button" data-act="overrides">Overrides list (' + S.overrides.length + ")</button>" : "") +
      "</div></div></div></div>";
  }

  function showOverrides() {
    var data = (S && S.overrides && S.overrides.length ? S : loadSave() || { overrides: [] }).overrides;
    var text = data.map(function (o) { return o.id + " (" + o.type + ")\n  typed:    " + o.typed + "\n  expected: " + o.expected; }).join("\n\n");
    var d = document.createElement("div");
    d.className = "modal";
    d.innerHTML = '<div class="modal__box" role="dialog" aria-label="Overrides list"><h2>Answers marked “I got it right”</h2>' +
      "<p>Each one is an answer the checker rejected. Check them and add the good ones to the content files as accepted answers.</p>" +
      '<textarea readonly rows="14">' + esc(text) + "</textarea>" +
      '<div class="menu"><button class="btn btn--primary" type="button" data-m="copy">Copy</button><button class="btn" type="button" data-m="close">Close</button></div></div>';
    document.body.appendChild(d);
    d.addEventListener("click", function (e) {
      var b = e.target.closest("[data-m]");
      if (e.target === d || (b && b.dataset.m === "close")) d.remove();
      if (b && b.dataset.m === "copy") {
        var ta = d.querySelector("textarea"); ta.select();
        try { navigator.clipboard.writeText(ta.value).catch(function () { document.execCommand("copy"); }); } catch (err) { document.execCommand("copy"); }
        b.textContent = "Copied ✓";
      }
    });
  }

  /* ---------------- scene picker ---------------- */
  var GRADE_BADGE = { A: "A", B: "B", C: "C", pass: "✓", fail: "✗" };
  function showNav() {
    if (document.querySelector(".modal")) return;
    var st = S || loadSave();
    var outcomes = (st && st.outcomes) || {};
    var here = S && S.scene;
    function sceneBtn(id, small) {
      var sc = SCENES[id]; if (!sc) return "";
      var g = outcomes[id];
      return '<button class="nav__scene' + (small ? " nav__scene--rec" : "") + (id === here ? " is-here" : "") + '" type="button" data-m="scene" data-id="' + esc(id) + '">' +
        '<span class="nav__id">' + esc(id === "5" ? "★" : id) + "</span><span class=\"nav__name\">" + esc(sc.title) + "</span>" +
        (g ? '<span class="nav__grade nav__grade--' + esc(g) + '" title="Last result">' + GRADE_BADGE[g] + "</span>" : "") + "</button>";
    }
    var body = [1, 2, 3, 4].map(function (ch) {
      var rows = MAIN.filter(function (id) { return chapterOf(id) === ch; }).map(function (id) {
        var recs = Object.keys(SCENES).filter(function (r) { return SCENES[r].recovery && SCENES[r].from === id; });
        return sceneBtn(id) + recs.map(function (r) { return sceneBtn(r, true); }).join("");
      }).join("");
      return '<section class="nav__ch nav__ch--' + ch + '"><header><b>Κεφάλαιο ' + ch + " · " + esc(CHAPTERS[ch].name) + "</b>" +
        '<button class="btn btn--small" type="button" data-m="chapter" data-ch="' + ch + '">Start chapter ›</button></header>' + rows + "</section>";
    }).join("") + '<section class="nav__ch nav__ch--5"><header><b>Finale</b></header>' + sceneBtn("5") + "</section>";
    var d = document.createElement("div");
    d.className = "modal";
    d.innerHTML = '<div class="modal__box nav" role="dialog" aria-label="Jump to a scene"><h2>Jump to a scene</h2>' +
      "<p>Your money, mood, suitcase and the rest stay as they are now" + (st ? "" : " (a new trip starts)") + ". Recovery scenes are indented under the scene that leads to them; a letter shows your last result.</p>" +
      '<div class="nav__grid">' + body + "</div>" +
      '<div class="menu">' + (S ? '<button class="btn" type="button" data-m="title">Title screen</button>' : "") +
      '<button class="btn btn--primary" type="button" data-m="close">Close</button></div></div>';
    document.body.appendChild(d);
    var hereBtn = d.querySelector(".is-here"); if (hereBtn) hereBtn.focus(); else d.querySelector('[data-m="close"]').focus();
    function close() { d.remove(); document.removeEventListener("keydown", esc_); }
    function esc_(e) { if (e.key === "Escape") close(); }
    document.addEventListener("keydown", esc_);
    d.addEventListener("click", function (e) {
      var b = e.target.closest("[data-m]");
      if (e.target === d || (b && b.dataset.m === "close")) { close(); return; }
      if (!b) return;
      if (b.dataset.m === "title") { close(); save(); S = null; renderTitle(); return; }
      if (b.dataset.m === "scene") { close(); jumpTo(b.dataset.id); return; }
      if (b.dataset.m === "chapter") { close(); jumpChapter(+b.dataset.ch); return; }
    });
  }
  // In-page confirm (the claude.ai frame blocks window.confirm).
  function askNewTrip() {
    if (document.querySelector(".modal")) return;
    var d = document.createElement("div");
    d.className = "modal";
    d.innerHTML = '<div class="modal__box" role="alertdialog" aria-label="Start a new trip?"><h2>Start a new trip?</h2>' +
      "<p>Your saved trip will be replaced. This can't be undone.</p>" +
      '<div class="menu"><button class="btn btn--primary" type="button" data-m="yes">New trip</button><button class="btn" type="button" data-m="close">Keep my save</button></div></div>';
    document.body.appendChild(d);
    d.querySelector('[data-m="close"]').focus();
    d.addEventListener("click", function (e) {
      var b = e.target.closest("[data-m]");
      if (e.target === d || (b && b.dataset.m === "close")) { d.remove(); return; }
      if (b && b.dataset.m === "yes") { d.remove(); S = newState(); goMain(0); }
    });
  }
  function ensureState() {
    if (!S) S = loadSave() || newState();
    S.ended = false;
  }
  function jumpTo(id) {
    ensureState();
    var sc = SCENES[id];
    S.main = MAIN.indexOf(sc.recovery ? sc.from : id);
    startScene(id);
  }
  function jumpChapter(ch) {
    ensureState();
    var idx = MAIN.findIndex(function (id) { return chapterOf(id) === ch; });
    S.main = idx; S.scene = MAIN[idx]; S.cur = null; S.phase = "chapter";
    save(); render();
  }

  /* ---------------- router ---------------- */
  function render() {
    awaitingNext = null;
    if (!S || S.phase === "title") return renderTitle();
    switch (S.phase) {
      case "map": return renderMap();
      case "chapter": return renderChapter();
      case "narration": return renderNarration();
      case "recovery": return renderRecovery();
      case "items": return renderExercise();
      case "outcome": return renderOutcome();
      case "ending": return renderEnding();
      case "rank": return renderRank();
    }
    renderTitle();
  }

  function onClick(e) {
    var t = e.target.closest("[data-act],[data-opt],[data-tile]");
    if (!t || t.disabled) return;
    if (t.dataset.opt != null) { onPick(+t.dataset.opt); return; }
    if (t.dataset.tile != null) {
      var st = ist(), i = +t.dataset.tile; st.line = st.line || [];
      var at = st.line.indexOf(i);
      if (at >= 0) st.line.splice(at, 1); else st.line.push(i);
      renderExercise(); return;
    }
    switch (t.dataset.act) {
      case "new":
        if (loadSave() && S === null) { askNewTrip(); return; }
        S = newState(); goMain(0); return;
      case "continue": S = loadSave(); if (S.phase === "title") S.phase = "chapter"; render(); return;
      case "overrides": showOverrides(); return;
      case "menu": save(); S = null; renderTitle(); return;
      case "nav": showNav(); return;
      case "go-chapter": S.phase = "chapter"; save(); render(); return;
      case "start-scene": startScene(S.scene); return;
      case "gloss": S.hideGloss = !S.hideGloss; save(); var stg = app.querySelector(".stage"); if (stg) stg.classList.toggle("hide-gloss", S.hideGloss); t.textContent = S.hideGloss ? "Show English" : "Hide English"; return;
      case "to-narration": S.phase = "narration"; save(); render(); return;
      case "to-items": S.phase = "items"; S.cur.i = 0; S.cur.ist = null; save(); render(); return;
      case "check": onCheck(); return;
      case "next": onNext(); return;
      case "override": onOverride(); return;
      case "reset-tiles": ist().line = []; renderExercise(); return;
      case "after-outcome": afterOutcome(); return;
      case "to-rank": S.phase = "rank"; save(); render(); return;
    }
  }

  function onKey(e) {
    if (e.key !== "Enter" || e.shiftKey || document.querySelector(".modal")) return;
    if (!S || S.phase !== "items") return;
    var st = S.cur && S.cur.ist;
    e.preventDefault();
    if (st && st.done) { onNext(); return; }
    if (document.activeElement && document.activeElement.matches("button")) { document.activeElement.click(); return; }
    onCheck();
  }

  function init() {
    app = document.getElementById("app");
    ["ch1", "ch2", "ch3", "ch4"].forEach(function (k) {
      ((window.CONTENT || {})[k] || []).forEach(function (s) { SCENES[s.id] = s; });
    });
    var missing = MAIN.filter(function (id) { return !SCENES[id]; });
    if (missing.length) console.warn("Missing scenes:", missing.join(", "));
    S = null;
    app.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    renderTitle();
    // test hook: window.__game for automated checks
    window.__game = { get state() { return S; }, scenes: SCENES, render: render, checker: window.Checker, startScene: startScene, goMain: goMain, jumpTo: jumpTo };
  }
  document.addEventListener("DOMContentLoaded", init);
})();
