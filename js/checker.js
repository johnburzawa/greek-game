/* Answer checking for «Το χάος του Γιάννη».
   Strict by design: no typo tolerance, accents count, final -ν counts.
   Ignored: case, extra spaces, punctuation (except the apostrophe of σ' / κι').
   Free word order (EG, REPLY): phrases may move, but each article / clitic /
   preposition / particle must stay attached to the word after it. */
(function () {
  "use strict";

  var PUNCT = /[.,!;?;··:…«»"“”„()\[\]—–\-\/]/g;

  function normalize(s) {
    return String(s == null ? "" : s)
      .normalize("NFC")
      .replace(/[’‘ʼ`´]/g, "'")
      .replace(/'(?=\S)/g, "' ")          // σ'ένα → σ' ένα
      .replace(PUNCT, " ")
      .toLocaleLowerCase("el")
      .replace(/\s+/g, " ")
      .trim();
  }

  function tokens(s) { var n = normalize(s); return n ? n.split(" ") : []; }

  function stripAccents(s) {
    return s.normalize("NFD").replace(/[́̈̈́]/g, "").normalize("NFC");
  }

  // Words whose final -ν follows a rule; used only to diagnose «check the -ν».
  var NU = { "την": "τη", "τον": "το", "δεν": "δε", "μην": "μη", "έναν": "ένα", "αυτήν": "αυτή", "κανέναν": "κανένα", "καμιάν": "καμιά" };
  function dropNu(tok) { return NU[tok] || tok; }

  // Function words that stick to the next word for free-order comparison.
  var GLUE = new Set(("ο η το οι τα τον την τη του της των τους τις ένας μια μία ένα έναν ενός " +
    "με σε μου σου μας σας τον στο στη στην στον στα στους στις σ' από για με χωρίς " +
    "θα να δεν δε μην μη και κι κι' ή πολύ").split(" "));

  function chunks(toks) {
    var out = [], cur = [];
    toks.forEach(function (t, i) {
      cur.push(t);
      if (!GLUE.has(t) || i === toks.length - 1) { out.push(cur.join(" ")); cur = []; }
    });
    if (cur.length) out.push(cur.join(" "));
    return out.sort().join("|");
  }

  function sameTokens(a, b, map) {
    if (a.length !== b.length) return false;
    for (var i = 0; i < a.length; i++) if (map(a[i]) !== map(b[i])) return false;
    return true;
  }

  function id(x) { return x; }

  // Longest-common-subsequence alignment → which input tokens are wrong.
  function wrongIndices(inp, ans) {
    var n = inp.length, m = ans.length, d = [];
    for (var i = 0; i <= n; i++) { d.push(new Array(m + 1).fill(0)); }
    for (i = n - 1; i >= 0; i--) for (var j = m - 1; j >= 0; j--)
      d[i][j] = inp[i] === ans[j] ? d[i + 1][j + 1] + 1 : Math.max(d[i + 1][j], d[i][j + 1]);
    var bad = [], k = 0, l = 0;
    while (k < n && l < m) {
      if (inp[k] === ans[l]) { k++; l++; }
      else if (d[k + 1][l] >= d[k][l + 1]) { bad.push(k); k++; }
      else l++;
    }
    while (k < n) bad.push(k++);
    return { bad: bad, missing: Math.max(0, m - (n - bad.length)), score: d[0][0] };
  }

  /* check(input, answers, opts) →
       { ok, kind: "ok" | "accent" | "nu" | "wrong" | "empty", best, inputTokens, bad: [i…], missing } */
  function check(input, answers, opts) {
    opts = opts || {};
    var inp = tokens(input);
    if (!inp.length) return { ok: false, kind: "empty", best: answers[0], inputTokens: inp, bad: [], missing: 0 };
    var parsed = answers.map(function (a) { return { raw: a, t: tokens(a) }; });

    for (var i = 0; i < parsed.length; i++) {
      var a = parsed[i].t;
      if (sameTokens(inp, a, id)) return { ok: true, kind: "ok", best: parsed[i].raw, inputTokens: inp, bad: [], missing: 0 };
      if (opts.freeOrder && inp.length === a.length && chunks(inp) === chunks(a))
        return { ok: true, kind: "ok", best: parsed[i].raw, inputTokens: inp, bad: [], missing: 0 };
    }

    // Diagnose: accents only? -ν only?
    var accentMap = function (t) { return stripAccents(t); };
    var nuMap = function (t) { return dropNu(t); };
    var bothMap = function (t) { return stripAccents(dropNu(t)); };
    var free = function (x, y, map) {
      return opts.freeOrder && x.length === y.length && chunks(x.map(map)) === chunks(y.map(map));
    };
    for (i = 0; i < parsed.length; i++) {
      a = parsed[i].t;
      var acc = sameTokens(inp, a, accentMap) || free(inp, a, accentMap);
      var nu = sameTokens(inp, a, nuMap) || free(inp, a, nuMap);
      var both = sameTokens(inp, a, bothMap) || free(inp, a, bothMap);
      if (acc || nu || both) {
        var badIdx = [];
        if (inp.length === a.length) inp.forEach(function (t, k) { if (t !== a[k]) badIdx.push(k); });
        else badIdx = wrongIndices(inp.map(bothMap), a.map(bothMap)).bad;
        return { ok: false, kind: acc ? "accent" : nu ? "nu" : "accent", best: parsed[i].raw,
                 inputTokens: inp, bad: badIdx, missing: 0 };
      }
    }

    // Plain wrong: align with the closest answer.
    var bestI = 0, bestR = null;
    parsed.forEach(function (p, k) {
      var r = wrongIndices(inp, p.t);
      if (!bestR || r.score - r.bad.length > bestR.score - bestR.bad.length) { bestR = r; bestI = k; }
    });
    return { ok: false, kind: "wrong", best: parsed[bestI].raw, inputTokens: inp, bad: bestR.bad, missing: bestR.missing };
  }

  var api = { check: check, normalize: normalize, tokens: tokens, stripAccents: stripAccents };
  if (typeof window !== "undefined") window.Checker = api;
  if (typeof module !== "undefined") module.exports = api;
})();
