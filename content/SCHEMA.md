# Content format for «Το χάος του Γιάννη»

Each chapter is one file, `content/chN.js`, that assigns a plain JS array of scene objects:

```js
window.CONTENT = window.CONTENT || {};
window.CONTENT["ch1"] = [ /* scene objects */ ];
```

It must be valid JSON inside the brackets (double quotes, no trailing commas, no comments) so a script can check it.

## Player-facing rules (decided with the product owner — these drive every rewrite)

1. **Grading is strict and offline.** No typo tolerance. Case, extra spaces and punctuation are ignored (all punctuation except the apostrophe in σ' / κι). Accents are strict. Final -ν must be right.
2. **Final -ν convention** (use it in every answer you write):
   - `τον`, `έναν`, `αυτόν`, `κανέναν` (masc. acc.) always keep -ν.
   - `την`, `δεν`, `μην`, `αυτήν` keep -ν before a vowel and before κ π τ ξ ψ γκ μπ ντ τσ τζ; drop it before every other consonant (τη βαλίτσα, την Αθήνα, την Πλάκα, δε θέλω, δεν έχω, δεν το…).
   - Neuter `το`, `ένα` never take -ν.
3. **The player must recall every Greek word.** A prompt NEVER shows a Greek dictionary form or Greek word as a hint (no `[ψάχνω]`, no `[η βαλίτσα + her]`, no `(use λένε)`). Cues are English only. Put in the cue only the grammar the English cannot carry by itself, e.g. `[is looking for]`, `[you pl. stay]`, `(polite)`, `(future)`, `(fem.)`, `(with article)`, `(word, not digits)`, `(informal)`. Names of people and places in the story may appear in Greek (Ελένη, Πλάκα) because they are names, not vocabulary.
   - Exceptions where Greek is shown by design: the NPC's Greek line in G→E / REPLY / CHOICE bubbles, the wrong text in FIX, the tiles in ORDER, the rest of the sentence around FILL gaps.
4. **Unambiguous, but not giving it away.** Every typed item must have a small, complete set of correct answers. If the English could reasonably produce several Greek sentences, either (a) narrow the cue (add "(polite)", "(use the word for 'we')", "(no subject pronoun)", "(start with: Συγγνώμη)") or (b) list every reasonable correct variant in `answers`. Prefer (b) for small differences (εφτά/επτά, εννιά/εννέα, μια/μία, κι/και, word-level synonyms the textbook teaches), (a) for structural choices. Never accept a wrong form.
5. **Hard, mostly typed.** Keep CHOICE items rare: convert a CHOICE into a typed item (FILL with an English cue) whenever the typed version still tests the same point. Keep a CHOICE only when the point is form discrimination that a cue can't ask for without giving it away (aim for ≤ 1 CHOICE per scene).
6. **Two tries per item**, half points on the second. Don't design around this; just know a first wrong try shows only "not quite / «Accent!» / check -ν" plus which words are wrong, not the answer.

## Scene object

```json
{
  "id": "1.1",                     // "1.1" … "4.4", "R1.1" … "R4.1", or "5" for the postcard finale
  "chapter": 1,                     // 1–4; finale is 5
  "title": "Η βαλίτσα",            // Greek scene title as in the spec heading
  "subtitle": "airport baggage office", // English part in brackets in the spec heading
  "recovery": false,                // true for R scenes
  "from": "1.1",                    // R scenes only: the main scene whose C sends here
  "bg": "1.1",                      // key in assets/manifest.json backgrounds (same as id; finale "5")
  "situation": "English situation text from the spec (player-facing intro paragraph).",
  "narration": [                    // 2–6 lines shown before the exercises
    { "text": "Plain English narration line." },
    { "who": "eleni", "text": "“Where is my suitcase?! Everything is in there!”" },
    { "who": "katerina", "greek": "«Καλησπέρα. Πώς μπορώ να βοηθήσω;»", "gloss": "Good evening. How can I help?" },
    { "text": "It's the 12:00 bus and the station is packed.", "when": { "scene": "1.4", "outcome": "B" } }
  ],
  "cast": { "left": "katerina", "right": "giannis" },   // default portraits for the scene (character keys below)
  "onStart": [ /* effects applied when the scene starts, optional, e.g. 3.1 village loves the sweets */ ],
  "items": [ /* item objects, in spec order */ ],
  "outcomes": { "A": {…}, "B": {…}, "C": {…} },          // main scenes
  "results": { "pass": {…}, "fail": {…} }                 // recovery scenes instead of outcomes
}
```

Character keys (from assets/manifest.json): giannis, dad, eleni, pappous, azor, mom, stelios, maria, nikos, lefteris, eftychia, kostas, voula, sofia, michalis, rene, aris, dafni, kate, mark, olena, mehmet, katerina (baggage-office employee), petros (κύριος Πέτρος, airport), officer, ticket_seller, zoi, priest, shopkeeper, pharmacist (Κατερίνα η φαρμακοποιός), tourist (German tourist), kid, sailor.
Expressions: neutral, happy, worried, shocked, annoyed (azor: happy, alert, sneaky). The engine picks expressions; you only give keys.

### Outcome / result object

```json
{
  "text": "Κατερίνα finds it in ten minutes; it was going round on the wrong belt.",
  "caption": "Short comic caption (≤ 10 words), optional",
  "say": { "who": "katerina", "greek": "«Αύριο… ή μεθαύριο.»", "gloss": "Tomorrow… or the day after." },  // optional, only if the spec has a Greek line
  "effects": [ /* effect objects */ ],
  "next": "R1.1"                    // only when it detours to a recovery scene; omit for → next
}
```

### Effects

```json
{ "add": "mood", "by": 1 }                      // numeric vars: euros, mood (0–10, clamped), battery (0–100, clamped), village_rep (0–10, clamped)
{ "set": "suitcase", "to": "delayed" }          // suitcase: with_family|delayed|in_rhodes|lost; passport: ok|at_police|lost; azor_found, rumor_engaged: true|false
{ "set": "friends", "to": ["Κέιτ & Μαρκ", "Ολένα", "Μεχμέτ"] }
{ "flag": "later_bus" }                         // free-form story flag other scenes can test
```
Any effect may carry `"when": <condition>`.

### Conditions

```json
{ "var": "suitcase", "eq": "in_rhodes" }
{ "var": "passport", "in": ["lost", "at_police"] }
{ "scene": "1.4", "outcome": "B" }              // outcome letter, or "pass"/"fail" for an R scene
{ "flag": "later_bus" }
{ "any": [ cond, cond ] }   { "all": [ cond, cond ] }   { "not": cond }
```

## Item object

Common fields:

```json
{
  "id": "1.1-03",
  "key": true,                     // ★ key line (3 points); false = 1 point
  "type": "EG",                    // FILL | CHOICE | EG | GE | REPLY | FIX | RECALL | ORDER
  "speaker": "katerina",           // optional: character key whose portrait/bubble is shown on the left
  "tests": "indefinite acc.; polite -ετε",   // the spec's Tests column; shown after answering
  "when": { … },                   // optional: item only appears if the condition holds
  "change": ""                     // "" if unchanged from the spec; else one short sentence: what you changed and why
}
```

`answers` arrays: full strings, correctly accented, written with the -ν convention, each variant spelled out separately (no "/", no "(ν)", no "…" ellipsis — write the whole sentence). Final punctuation doesn't matter. Put the most standard answer first; it's the one shown as "correct answer".

### FILL
```json
{ "type": "FILL",
  "prompt": "Ελένη's suitcase is missing. Fill in the gap.",
  "sentence": "Η Ελένη {1} {2}.",
  "gaps": [ { "cue": "is looking for", "answers": ["ψάχνει"] },
            { "cue": "her suitcase (article + noun + her)", "answers": ["τη βαλίτσα της"] } ] }
```
Placeholders `{1}`, `{2}`… are numbered in order. Each gap is graded separately on screen but the item scores only if every gap is right.

### CHOICE
```json
{ "type": "CHOICE", "prompt": "«Από πού είστε;» — Είμαστε από ____", "options": ["την Αμερική", "η Αμερική", "στην Αμερική", "τον Αμερική"] }
```
`options[0]` is correct; the engine shuffles. Optional `say`/`sayGloss` for an NPC bubble.

### EG (Say it in Greek)
```json
{ "type": "EG", "prompt": "Excuse me, we are looking for a suitcase. Do you know where it is?", "hint": "(polite)", "answers": ["Συγγνώμη, ψάχνουμε μια βαλίτσα. Ξέρετε πού είναι;", "Συγγνώμη, ψάχνουμε μία βαλίτσα. Ξέρετε πού είναι;"] }
```

### REPLY
```json
{ "type": "REPLY", "speaker": "katerina", "say": "«Πώς τη λένε την κοπέλα;»", "sayGloss": "What's the girl's name?",
  "prompt": "Tell her the girl's name is Ελένη Παπαδοπούλου.", "hint": "(say: they call her …)", "answers": ["Τη λένε Ελένη Παπαδοπούλου."] }
```

### GE (Understand it) — pick the meaning, then recall one key word
```json
{ "type": "GE", "speaker": "katerina", "say": "«Ποια βαλίτσα; Πώς τη λένε την κοπέλα;»",
  "options": ["Which suitcase? What's the girl's name?", "Whose suitcase? Where is the girl?", "Which suitcase? How old is the girl?"],
  "keyword": { "cue": "the girl (as she said it, with article)", "answers": ["την κοπέλα"] } }
```
`options[0]` is the meaning (from the spec's answer). Write 2–3 distractors that are CLOSE (differ in one or two content words or the grammar, e.g. who/whose, behind/next to, will be/was), so the player must really read the Greek. Then the bubble is hidden and the player types `keyword` from memory: choose a content word (noun with article, or a verb form) whose understanding the item tests; the answers must be the exact form in the line (plus the form without article only if the cue says "no article").

### FIX
```json
{ "type": "FIX", "frame": "phone", "from": "Dad → Mom", "text": "Βρίσκω το διαβατήριο! Ήταν κάτω το τραπέζι.", "errors": 1,
  "prompt": "Fix Dad's message before Mom reads it.", "answers": ["Βρίσκω το διαβατήριο! Ήταν κάτω από το τραπέζι."] }
```
`frame`: "phone" (text message), "note" (handwritten note/form), "sign" (shop sign/menu). The answer is the whole corrected text (if the spec abbreviates with "…", write it in full).

### RECALL
```json
{ "type": "RECALL", "prompt": "Name it in Greek, with its article.", "parts": [ { "cue": "suitcase", "answers": ["η βαλίτσα"] } ] }
```
One part per word (a 5-word spec item becomes 5 parts). Always nominative singular with article unless the cue says otherwise; if a noun has two common textbook forms list both.

### ORDER
```json
{ "type": "ORDER", "prompt": "Στέλιος tells you where your room is. Put the words in order.", "hint": "(two words are extra)",
  "tiles": ["είναι", "όροφο", "Το", "τον", "στον", "δωμάτιό", "ο", "έκτο", "μας"],
  "answers": ["Το δωμάτιό μας είναι στον έκτο όροφο."] }
```
Tiles = every word of the answer + decoys. List all correct orders in `answers`.

## Scoring (engine, for reference)
1 point normal, 3 points ★; second-try correct = half. A: ≥ 80 % and every ★ correct (on either try); B: 50–79 %, or ≥ 80 % with a ★ wrong; C: < 50 %. Recovery pass ≥ 60 %. Items whose `when` fails are not counted.
