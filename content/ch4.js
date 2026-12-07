window.CONTENT = window.CONTENT || {};
window.CONTENT["ch4"] = [
 {
  "id": "4.1",
  "chapter": 4,
  "title": "Στον Πειραιά",
  "subtitle": "ship tickets",
  "recovery": false,
  "bg": "4.1",
  "situation": "The port of Πειραιάς: dozens of ships and gates. Γιάννης buys tickets and must board the right ship.",
  "narration": [
   {
    "text": "Back in Athens, rested and ready for the islands."
   },
   {
    "text": "Πειραιάς at dawn: horns, trucks, and a forest of white ships."
   },
   {
    "who": "dad",
    "text": "“All the ships look the same!”"
   },
   {
    "text": "The queue at the ticket window finally moves."
   },
   {
    "who": "ticket_seller",
    "greek": "«Επόμενος!»",
    "gloss": "Next!"
   }
  ],
  "cast": {
   "left": "ticket_seller",
   "right": "giannis"
  },
  "items": [
   {
    "id": "4.1-01",
    "key": false,
    "type": "RECALL",
    "tests": "story vocabulary",
    "prompt": "Name it in Greek, with its article.",
    "parts": [
     {
      "cue": "ship",
      "answers": [
       "το πλοίο"
      ]
     },
     {
      "cue": "cabin",
      "answers": [
       "η καμπίνα"
      ]
     },
     {
      "cue": "deck",
      "answers": [
       "το κατάστρωμα"
      ]
     },
     {
      "cue": "ID card",
      "answers": [
       "η ταυτότητα"
      ]
     },
     {
      "cue": "tickets (plural)",
      "answers": [
       "τα εισιτήρια"
      ]
     }
    ],
    "change": "Split into five parts; the tickets cue says plural."
   },
   {
    "id": "4.1-02",
    "key": false,
    "type": "GE",
    "speaker": "ticket_seller",
    "tests": "για / από + acc.",
    "say": "«Για πού; Για τη Ρόδο; Το πλοίο φεύγει από την πύλη Ε2 στις οκτώ.»",
    "options": [
     "Where to? To Rhodes? The ship leaves from gate E2 at eight.",
     "Where from? From Rhodes? The ship leaves from gate E2 at eight.",
     "Where to? To Rhodes? The ship arrives at gate E2 at eight.",
     "Where to? To Rhodes? The ship leaves from gate E2 at nine."
    ],
    "keyword": {
     "cue": "the gate (with article, as she said it)",
     "answers": [
      "την πύλη"
     ]
    },
    "change": "Dropped the «στις οκτώ» gloss; added distractors and a keyword."
   },
   {
    "id": "4.1-03",
    "key": true,
    "type": "EG",
    "tests": "τέσσερα + neuter; η Ρόδος → τη Ρόδο",
    "prompt": "I would like four tickets for Rhodes, with a cabin.",
    "hint": "(polite 'I would like')",
    "answers": [
     "Θα ήθελα τέσσερα εισιτήρια για τη Ρόδο, με καμπίνα.",
     "Θα ήθελα τέσσερα εισιτήρια για τη Ρόδο, με μια καμπίνα.",
     "Θα ήθελα τέσσερα εισιτήρια για τη Ρόδο, με μία καμπίνα."
    ],
    "change": "Added the variants «με μια/μία καμπίνα»."
   },
   {
    "id": "4.1-04",
    "key": false,
    "type": "FILL",
    "tests": "fem. noun in -ος",
    "prompt": "Ask for one more ticket. Fill in the gap.",
    "sentence": "Ένα εισιτήριο για {1}, παρακαλώ.",
    "gaps": [
     {
      "cue": "Rhodes (with article)",
      "answers": [
       "τη Ρόδο"
      ]
     }
    ],
    "change": "CHOICE turned into a typed FILL; the player must know Ρόδος is feminine."
   },
   {
    "id": "4.1-05",
    "key": false,
    "type": "FILL",
    "tests": "number gender; numbers",
    "prompt": "The ticket seller gives the cabin price. Fill in the gaps.",
    "sentence": "«Μια καμπίνα για {1} άτομα κάνει {2} ευρώ.»",
    "gaps": [
     {
      "cue": "four (word, not digits)",
      "answers": [
       "τέσσερα"
      ]
     },
     {
      "cue": "96 (words, not digits)",
      "answers": [
       "ενενήντα έξι"
      ]
     }
    ],
    "change": "Removed the '(people, neuter)' hint; the noun is in the sentence and gender is what is tested."
   },
   {
    "id": "4.1-06",
    "key": false,
    "type": "FILL",
    "tests": "plural verb",
    "prompt": "And the cheap tickets? Fill in the gaps.",
    "sentence": "«Τα εισιτήρια για το κατάστρωμα {1} {2} ευρώ το ένα.»",
    "gaps": [
     {
      "cue": "cost (they cost)",
      "answers": [
       "κάνουν",
       "κοστίζουν"
      ]
     },
     {
      "cue": "30 (word, not digits)",
      "answers": [
       "τριάντα"
      ]
     }
    ],
    "change": "Replaced «[κάνω]» with an English cue; also accept κοστίζουν."
   },
   {
    "id": "4.1-07",
    "key": false,
    "type": "GE",
    "speaker": "ticket_seller",
    "tests": "plural objects",
    "say": "«Χρειάζομαι τα διαβατήρια ή τις ταυτότητές σας.»",
    "options": [
     "I need your passports or your ID cards.",
     "I need your passport or your ID card.",
     "I need your passports and your tickets.",
     "I have your passports or your ID cards."
    ],
    "keyword": {
     "cue": "your ID cards (article + noun + 'your', as she said it)",
     "answers": [
      "τις ταυτότητές σας"
     ]
    },
    "change": "Dropped the χρειάζομαι gloss; added distractors and a keyword."
   },
   {
    "id": "4.1-08",
    "key": false,
    "type": "FILL",
    "tests": "neuter pl.",
    "prompt": "Hand them over. Fill in the gap.",
    "sentence": "«Ορίστε {1}!»",
    "gaps": [
     {
      "cue": "the passports (with article)",
      "answers": [
       "τα διαβατήρια"
      ]
     }
    ],
    "change": ""
   },
   {
    "id": "4.1-09",
    "key": false,
    "type": "FIX",
    "tests": "neuter pl. article",
    "frame": "note",
    "from": "Dad",
    "errors": 1,
    "text": "Έχω τους διαβατήρια σε μια βαλίτσα.",
    "prompt": "Fix what Dad is about to say to the ticket seller.",
    "answers": [
     "Έχω τα διαβατήρια σε μια βαλίτσα.",
     "Έχω τα διαβατήρια σε μία βαλίτσα."
    ],
    "change": "Added the μία variant."
   },
   {
    "id": "4.1-10",
    "key": false,
    "type": "GE",
    "tests": "plural subject + verb",
    "say": "«Τα πλοία για την Κρήτη φεύγουν από την πύλη Ε1. Τα πλοία για τα Δωδεκάνησα, από την πύλη Ε2.»",
    "options": [
     "Ships for Crete leave from gate E1. Ships for the Dodecanese, from gate E2.",
     "Ships for Crete leave from gate E2. Ships for the Dodecanese, from gate E1.",
     "Ships from Crete arrive at gate E1. Ships from the Dodecanese, at gate E2.",
     "The ship for Crete leaves from gate E1. The ship for the Dodecanese, from gate E2."
    ],
    "keyword": {
     "cue": "they leave (as on the sign)",
     "answers": [
      "φεύγουν"
     ]
    },
    "change": "Sign text moved to the bubble; added distractors and a keyword."
   },
   {
    "id": "4.1-11",
    "key": true,
    "type": "EG",
    "tests": "ποιο + neuter; αυτό / εκείνο",
    "prompt": "Which ship is for Rhodes, this one or that one?",
    "answers": [
     "Ποιο πλοίο είναι για τη Ρόδο, αυτό ή εκείνο;"
    ],
    "change": ""
   },
   {
    "id": "4.1-12",
    "key": false,
    "type": "GE",
    "speaker": "ticket_seller",
    "tests": "demonstratives",
    "say": "«Εκείνο είναι για την Κρήτη. Αυτό εδώ, το άσπρο, είναι για τη Ρόδο.»",
    "options": [
     "That one is for Crete. This one here, the white one, is for Rhodes.",
     "This one is for Crete. That one there, the white one, is for Rhodes.",
     "That one is for Crete. This one here, the blue one, is for Rhodes.",
     "That one is from Crete. This one here, the white one, is from Rhodes."
    ],
    "keyword": {
     "cue": "that one (as she said it)",
     "answers": [
      "εκείνο"
     ]
    },
    "change": "Dropped the άσπρο gloss; added distractors and a keyword."
   },
   {
    "id": "4.1-13",
    "key": false,
    "type": "ORDER",
    "tests": "από + masc. acc.",
    "prompt": "Say where the ship leaves from. Put the words in order.",
    "hint": "(two words are extra)",
    "tiles": [
     "πλοίο",
     "Το",
     "φεύγει",
     "Πειραιά",
     "από",
     "τον",
     "ο",
     "το"
    ],
    "answers": [
     "Το πλοίο φεύγει από τον Πειραιά.",
     "Από τον Πειραιά φεύγει το πλοίο.",
     "Φεύγει το πλοίο από τον Πειραιά."
    ],
    "change": "Added the other natural word orders."
   },
   {
    "id": "4.1-14",
    "key": false,
    "type": "GE",
    "speaker": "ticket_seller",
    "tests": "κανένα άλλο",
    "when": {
     "var": "passport",
     "in": [
      "lost",
      "at_police"
     ]
    },
    "say": "«Δεν έχετε διαβατήριο; Έχετε κανένα άλλο έγγραφο; Ταυτότητα;»",
    "options": [
     "You don't have a passport? Do you have any other document? An ID card?",
     "You don't have a ticket? Do you have any other document? An ID card?",
     "You don't have a passport? Do you have the other document? An ID card?",
     "You don't have a passport? Don't you have any document? A ticket?"
    ],
    "keyword": {
     "cue": "any other (as she said it, before 'document')",
     "answers": [
      "κανένα άλλο"
     ]
    },
    "change": "Dropped the έγγραφο gloss; condition moved to `when`; added distractors and a keyword."
   },
   {
    "id": "4.1-15",
    "key": false,
    "type": "REPLY",
    "speaker": "ticket_seller",
    "tests": "έχω + acc.; από + masc. acc.",
    "when": {
     "var": "passport",
     "in": [
      "lost",
      "at_police"
     ]
    },
    "say": "«Δεν έχετε διαβατήριο; Έχετε κανένα άλλο έγγραφο; Ταυτότητα;»",
    "sayGloss": "You don't have a passport? Do you have any other document? An ID card?",
    "prompt": "Say: My father doesn't have a passport, but he has a Greek ID card from Βασαράς.",
    "answers": [
     "Ο πατέρας μου δεν έχει διαβατήριο, αλλά έχει μια ελληνική ταυτότητα από τον Βασαρά.",
     "Ο πατέρας μου δεν έχει διαβατήριο, αλλά έχει μία ελληνική ταυτότητα από τον Βασαρά."
    ],
    "change": "Removed the «ελληνική» hint; added the μία variant."
   }
  ],
  "outcomes": {
   "A": {
    "text": "Tickets with a cabin, and they board the right ship.",
    "effects": [
     {
      "add": "euros",
      "by": -216
     }
    ]
   },
   "B": {
    "text": "Only deck tickets: a cold, windy night outdoors.",
    "effects": [
     {
      "add": "euros",
      "by": -120
     },
     {
      "add": "mood",
      "by": -1
     }
    ]
   },
   "C": {
    "text": "They board the ship to Crete.",
    "effects": [],
    "next": "R4.1"
   }
  },
  "onStart": [
   {
    "add": "mood",
    "by": 2
   }
  ],
  "rebalance": "Developer: mood +2 at the start of the chapter (family rested) — rebalance after testing."
 },
 {
  "id": "4.2",
  "chapter": 4,
  "title": "Στο πλοίο",
  "subtitle": "meeting people on the ship",
  "recovery": false,
  "bg": "4.2",
  "situation": "Fifteen hours at sea. Γιάννης meets an English couple (Κέιτ & Μαρκ), a Ukrainian medical student (Ολένα) and a Turkish fisherman (Μεχμέτ) who turns out to know θείος Μιχάλης. Nationality and language slips cost friendships. Every friend made here appears at the taverna in 4.4.",
  "narration": [
   {
    "text": "They're on the Crete–Rhodes ferry, a day late and a lot poorer.",
    "when": {
     "scene": "R4.1",
     "outcome": "fail"
    }
   },
   {
    "text": "Fifteen hours at sea. The wind is strong on deck."
   },
   {
    "text": "Ελένη is seasick; Dad is telling the bartender his life story."
   },
   {
    "text": "A friendly couple waves at Γιάννης from the next bench."
   }
  ],
  "cast": {
   "left": "kate",
   "right": "giannis"
  },
  "items": [
   {
    "id": "4.2-01",
    "key": false,
    "type": "GE",
    "speaker": "kate",
    "tests": "από + acc.",
    "say": "«Γεια σας! Είμαστε η Κέιτ και ο Μαρκ. Είμαστε από την Αγγλία, από το Λονδίνο.»",
    "options": [
     "Hello! We're Kate and Mark. We're from England, from London.",
     "Hello! We're Kate and Mark. We're going to England, to London.",
     "Hello! I'm Kate and this is Mark. We're from England, from London.",
     "Hello! We're Kate and Mark. We live in England, in London."
    ],
    "keyword": {
     "cue": "from England (as she said it)",
     "answers": [
      "από την Αγγλία"
     ]
    },
    "change": "Added distractors and a keyword."
   },
   {
    "id": "4.2-02",
    "key": false,
    "type": "REPLY",
    "speaker": "kate",
    "tests": "nationality m.",
    "say": "«Γεια σας! Είμαστε η Κέιτ και ο Μαρκ. Είμαστε από την Αγγλία, από το Λονδίνο.»",
    "sayGloss": "Hello! We're Kate and Mark. We're from England, from London.",
    "prompt": "Say: Nice to meet you! I'm Giannis. I'm American, but my father is Greek.",
    "hint": "(for 'I'm Giannis' use 'I am')",
    "answers": [
     "Χαίρω πολύ! Είμαι ο Γιάννης. Είμαι Αμερικανός, αλλά ο πατέρας μου είναι Έλληνας."
    ],
    "change": "Added a hint so «Με λένε…» is not expected."
   },
   {
    "id": "4.2-03",
    "key": false,
    "type": "FILL",
    "tests": "nationality m./f./mixed pl.",
    "prompt": "Describe the English couple. Fill in the gaps.",
    "sentence": "Η Κέιτ είναι {1} και ο Μαρκ {2}. Μαζί είναι {3}.",
    "gaps": [
     {
      "cue": "English (fem.)",
      "answers": [
       "Αγγλίδα"
      ]
     },
     {
      "cue": "English (masc.)",
      "answers": [
       "Άγγλος"
      ]
     },
     {
      "cue": "English (pl., mixed group)",
      "answers": [
       "Άγγλοι"
      ]
     }
    ],
    "change": ""
   },
   {
    "id": "4.2-04",
    "key": false,
    "type": "GE",
    "speaker": "olena",
    "tests": "γεννήθηκα σε",
    "say": "«Γεννήθηκα στο Κίεβο, αλλά σπουδάζω ιατρική στην Αθήνα.»",
    "options": [
     "I was born in Kyiv, but I study medicine in Athens.",
     "I was born in Athens, but I study medicine in Kyiv.",
     "I live in Kyiv, but I study medicine in Athens.",
     "I was born in Kyiv, but I work as a doctor in Athens."
    ],
    "keyword": {
     "cue": "I was born (as she said it)",
     "answers": [
      "γεννήθηκα"
     ]
    },
    "change": "Added distractors and a keyword."
   },
   {
    "id": "4.2-05",
    "key": true,
    "type": "EG",
    "tests": "ποιες + fem. pl.; μιλάς",
    "prompt": "Which languages do you speak, Olena?",
    "hint": "(informal)",
    "answers": [
     "Ποιες γλώσσες μιλάς, Ολένα;",
     "Τι γλώσσες μιλάς, Ολένα;",
     "Ολένα, ποιες γλώσσες μιλάς;",
     "Ολένα, τι γλώσσες μιλάς;"
    ],
    "change": "Expanded «Ποιες / Τι» into full answers, added the name-first order and the (informal) hint."
   },
   {
    "id": "4.2-06",
    "key": false,
    "type": "GE",
    "speaker": "olena",
    "tests": "languages",
    "say": "«Μιλάω ουκρανικά, ρωσικά, αγγλικά και λίγο ελληνικά.»",
    "options": [
     "I speak Ukrainian, Russian, English and a little Greek.",
     "I speak Ukrainian, Russian, German and a little Greek.",
     "I speak Ukrainian, Russian and English, but no Greek.",
     "I speak Ukrainian, Russian, English and very good Greek."
    ],
    "keyword": {
     "cue": "Russian (the language, as she said it)",
     "answers": [
      "ρωσικά"
     ]
    },
    "change": "Added distractors and a keyword."
   },
   {
    "id": "4.2-07",
    "key": false,
    "type": "FILL",
    "tests": "nationality / job fem.",
    "prompt": "Describe Ολένα. Fill in the gaps.",
    "sentence": "Η Ολένα είναι {1} και είναι {2}.",
    "gaps": [
     {
      "cue": "Ukrainian (fem.)",
      "answers": [
       "Ουκρανή"
      ]
     },
     {
      "cue": "university student (fem.)",
      "answers": [
       "φοιτήτρια"
      ]
     }
    ],
    "change": ""
   },
   {
    "id": "4.2-08",
    "key": false,
    "type": "GE",
    "speaker": "mehmet",
    "tests": "ξέρω + acc.",
    "say": "«Είμαι Τούρκος, από τη Σμύρνη. Είμαι ψαράς. Ξέρεις τον Μιχάλη στη Ρόδο; Είναι φίλος μου!»",
    "options": [
     "I'm Turkish, from Izmir. I'm a fisherman. Do you know Michalis in Rhodes? He's my friend!",
     "I'm Turkish, from Izmir. I'm a sailor. Do you know Michalis in Rhodes? He's my friend!",
     "I'm Turkish, from Izmir. I'm a fisherman. Do you know Michalis in Rhodes? He's my cousin!",
     "I'm Turkish, from Izmir. I'm a fisherman. Is Michalis in Rhodes? He's my friend!"
    ],
    "keyword": {
     "cue": "Michalis (with article, as he said it)",
     "answers": [
      "τον Μιχάλη"
     ]
    },
    "change": "Dropped the ψαράς gloss; added distractors and a keyword."
   },
   {
    "id": "4.2-09",
    "key": true,
    "type": "REPLY",
    "speaker": "mehmet",
    "tests": "clitic τον; έχω + acc.; στη Ρόδο",
    "say": "«Ξέρεις τον Μιχάλη στη Ρόδο; Είναι φίλος μου!»",
    "sayGloss": "Do you know Michalis in Rhodes? He's my friend!",
    "prompt": "Say: Yes, I know him! He's my uncle. He has a taverna and a guest house in Rhodes.",
    "answers": [
     "Ναι, τον ξέρω! Είναι ο θείος μου. Έχει μια ταβέρνα και έναν ξενώνα στη Ρόδο.",
     "Ναι, τον ξέρω! Είναι ο θείος μου. Έχει μια ταβέρνα κι έναν ξενώνα στη Ρόδο.",
     "Ναι, τον ξέρω! Είναι ο θείος μου. Έχει μία ταβέρνα και έναν ξενώνα στη Ρόδο.",
     "Ναι, τον ξέρω! Είναι ο θείος μου. Έχει μία ταβέρνα κι έναν ξενώνα στη Ρόδο."
    ],
    "change": "Added μια/μία and και/κι variants."
   },
   {
    "id": "4.2-10",
    "key": false,
    "type": "FIX",
    "tests": "nationality gender",
    "frame": "phone",
    "from": "Ελένη's post",
    "errors": 2,
    "text": "Στο πλοίο είναι δύο Άγγλοι, μια Ουκρανός και ένας Τουρκάλα.",
    "prompt": "Fix Ελένη's post before she posts it. (Ολένα is a woman; Μεχμέτ is a man.)",
    "answers": [
     "Στο πλοίο είναι δύο Άγγλοι, μια Ουκρανή και ένας Τούρκος.",
     "Στο πλοίο είναι δύο Άγγλοι, μία Ουκρανή και ένας Τούρκος."
    ],
    "change": "Wrote the full corrected text; the prompt says who is a man/woman so the fix is unique."
   },
   {
    "id": "4.2-11",
    "key": false,
    "type": "GE",
    "tests": "weather",
    "say": "«Κάνει κρύο στο κατάστρωμα και ο αέρας είναι δυνατός!»",
    "options": [
     "It's cold on deck and the wind is strong!",
     "It's hot on deck and the wind is strong!",
     "It's cold in the cabin and the wind is strong!",
     "It's cold on deck and the wind is weak!"
    ],
    "keyword": {
     "cue": "on deck (as said, preposition + article + noun)",
     "answers": [
      "στο κατάστρωμα"
     ]
    },
    "change": "Dropped the δυνατός gloss; added distractors and a keyword."
   },
   {
    "id": "4.2-12",
    "key": false,
    "type": "EG",
    "tests": "αρέσει + nom. vs λατρεύω + acc.",
    "prompt": "Do you like the sea? — I love the sea, but I don't like the wind.",
    "hint": "(informal; for 'love' use the strong verb, not 'like a lot')",
    "answers": [
     "Σου αρέσει η θάλασσα; — Λατρεύω τη θάλασσα, αλλά δε μου αρέσει ο αέρας.",
     "Σου αρέσει η θάλασσα; — Λατρεύω τη θάλασσα, αλλά δε μου αρέσει ο άνεμος."
    ],
    "change": "Added the ο άνεμος variant and a hint that fixes λατρεύω."
   },
   {
    "id": "4.2-13",
    "key": false,
    "type": "FILL",
    "tests": "future είμαι",
    "prompt": "Tell your new friends when you arrive. Fill in the gap.",
    "sentence": "«Αύριο το πρωί {1} στη Ρόδο.»",
    "gaps": [
     {
      "cue": "we will be",
      "answers": [
       "θα είμαστε"
      ]
     }
    ],
    "change": "CHOICE turned into a typed FILL (the gap now includes θα)."
   },
   {
    "id": "4.2-14",
    "key": false,
    "type": "FILL",
    "tests": "plural; number gender",
    "prompt": "Ελένη's caption for a group photo. Fill in the gaps.",
    "sentence": "«Οι {1} μου από το πλοίο {2} από {3} χώρες.»",
    "gaps": [
     {
      "cue": "friends (mixed group)",
      "answers": [
       "φίλοι"
      ]
     },
     {
      "cue": "are",
      "answers": [
       "είναι"
      ]
     },
     {
      "cue": "three (word, not digits)",
      "answers": [
       "τρεις"
      ]
     }
    ],
    "change": "Replaced «[είμαι]» with an English cue; 'mixed group' rules out φίλες."
   }
  ],
  "outcomes": {
   "A": {
    "text": "Everyone swaps numbers.",
    "effects": [
     {
      "set": "friends",
      "to": [
       "Κέιτ & Μαρκ",
       "Ολένα",
       "Μεχμέτ"
      ]
     },
     {
      "add": "mood",
      "by": 1
     },
     {
      "flag": "has_friends"
     }
    ]
   },
   "B": {
    "text": "Only Ολένα keeps talking to him.",
    "effects": [
     {
      "set": "friends",
      "to": [
       "Ολένα"
      ]
     },
     {
      "flag": "has_friends"
     }
    ]
   },
   "C": {
    "text": "Γιάννης calls Κέιτ «Τούρκος» and tells Μεχμέτ he's Russian. The deck goes quiet.",
    "effects": [
     {
      "set": "friends",
      "to": []
     }
    ]
   }
  }
 },
 {
  "id": "4.3",
  "chapter": 4,
  "title": "Ο ξενώνας του θείου Μιχάλη",
  "subtitle": "the guest house",
  "recovery": false,
  "bg": "4.3",
  "situation": "Θεία Ρενέ welcomes them in a mix of French and Greek. The twins, Άρης and Δάφνη, drag Γιάννης off to play. Rooms are on three floors.",
  "narration": [
   {
    "text": "Rhodes: white walls, a yard full of flowers, and a woman running out to meet them."
   },
   {
    "who": "rene",
    "greek": "«Μπονζούρ! Καλώς ήρθατε, mes chéris!»",
    "gloss": "Bonjour! Welcome, my darlings!"
   },
   {
    "text": "Two kids are already pulling Γιάννης by the arms: the twins, Άρης and Δάφνη."
   }
  ],
  "cast": {
   "left": "rene",
   "right": "giannis"
  },
  "items": [
   {
    "id": "4.3-01",
    "key": false,
    "type": "GE",
    "speaker": "rene",
    "tests": "σε + article",
    "say": "«Καλώς ήρθατε! Ο Μιχάλης είναι στην ταβέρνα, έρχεται.»",
    "options": [
     "Welcome! Michalis is at the taverna; he's coming.",
     "Welcome! Michalis is at the guest house; he's coming.",
     "Welcome! Michalis isn't at the taverna; he's coming.",
     "Welcome! Michalis is at the taverna; he's cooking."
    ],
    "keyword": {
     "cue": "at the taverna (as she said it)",
     "answers": [
      "στην ταβέρνα"
     ]
    },
    "change": "Dropped the έρχεται gloss; added distractors and a keyword."
   },
   {
    "id": "4.3-02",
    "key": false,
    "type": "GE",
    "speaker": "rene",
    "tests": "ordinals; τρία",
    "say": "«Έχουμε τρία δωμάτια για σας: ένα στο ισόγειο, ένα στον πρώτο και ένα στον δεύτερο όροφο.»",
    "options": [
     "We have three rooms for you: one on the ground floor, one on the first and one on the second floor.",
     "We have three rooms for you: one on the ground floor, one on the first and one on the third floor.",
     "We have three rooms for you: one on the first floor, one on the second and one on the third floor.",
     "We have two rooms for you: one on the ground floor and one on the first floor."
    ],
    "keyword": {
     "cue": "on the ground floor (as she said it)",
     "answers": [
      "στο ισόγειο"
     ]
    },
    "change": "Added distractors and a keyword."
   },
   {
    "id": "4.3-03",
    "key": true,
    "type": "EG",
    "tests": "οι γονείς + plural future; σε + ordinal",
    "prompt": "My parents will be on the first floor, and Eleni and I on the second. Is that OK?",
    "answers": [
     "Οι γονείς μου θα είναι στον πρώτο όροφο και η Ελένη κι εγώ στον δεύτερο. Είναι εντάξει;",
     "Οι γονείς μου θα είναι στον πρώτο όροφο και η Ελένη και εγώ στον δεύτερο. Είναι εντάξει;"
    ],
    "change": "Added the «και εγώ» variant."
   },
   {
    "id": "4.3-04",
    "key": false,
    "type": "FILL",
    "tests": "plural verb; acc.; accent before τους",
    "prompt": "Ρενέ talks about the twins. Fill in the gaps.",
    "sentence": "«Ο Άρης και η Δάφνη {1} {2} χρονών και {3} {4} τους από την Αμερική.»",
    "gaps": [
     {
      "cue": "are",
      "answers": [
       "είναι"
      ]
     },
     {
      "cue": "ten (word, not digits)",
      "answers": [
       "δέκα"
      ]
     },
     {
      "cue": "adore (the strong 'love' verb)",
      "answers": [
       "λατρεύουν"
      ]
     },
     {
      "cue": "the cousin (masc., with article)",
      "answers": [
       "τον ξάδερφό",
       "τον ξάδελφό"
      ]
     }
    ],
    "change": "Replaced «[είμαι]», «[λατρεύω]» with English cues; also accept the spelling ξάδελφό."
   },
   {
    "id": "4.3-05",
    "key": false,
    "type": "GE",
    "speaker": "dafni",
    "tests": "plurals",
    "say": "«Γιάννη, θα παίξεις μαζί μας; Έχουμε μια μπάλα και δύο ποδήλατα!»",
    "options": [
     "Giannis, will you play with us? We have a ball and two bikes!",
     "Giannis, will you play with us? We have two balls and a bike!",
     "Giannis, will you come with us? We have a ball and two bikes!",
     "Giannis, are you playing with them? They have a ball and two bikes!"
    ],
    "keyword": {
     "cue": "bikes (as she said it, no article)",
     "answers": [
      "ποδήλατα"
     ]
    },
    "change": "Added distractors and a keyword."
   },
   {
    "id": "4.3-06",
    "key": false,
    "type": "FILL",
    "tests": "demonstratives neuter",
    "prompt": "Pick a room. Fill in the gaps.",
    "sentence": "«Θέλω {1} το δωμάτιο, όχι {2}.»",
    "gaps": [
     {
      "cue": "this",
      "answers": [
       "αυτό"
      ]
     },
     {
      "cue": "that one (over there)",
      "answers": [
       "εκείνο"
      ]
     }
    ],
    "change": ""
   },
   {
    "id": "4.3-07",
    "key": false,
    "type": "CHOICE",
    "tests": "which adverbs take σε",
    "prompt": "Ρενέ shows the room. Which word fits? «Το κρεβάτι είναι ____ στο παράθυρο.»",
    "options": [
     "δίπλα",
     "έξω",
     "πίσω"
    ],
    "change": "Dropped the '(window)' gloss; kept as the scene's one CHOICE (σε vs από after adverbs)."
   },
   {
    "id": "4.3-08",
    "key": false,
    "type": "GE",
    "speaker": "michalis",
    "tests": "από / για + acc.",
    "when": {
     "var": "suitcase",
     "eq": "in_rhodes"
    },
    "say": "«Γιάννη! Από το αεροδρόμιο: έχουν μια βαλίτσα από την Αθήνα για την Ελένη!»",
    "options": [
     "Giannis! It's the airport: they have a suitcase from Athens for Eleni!",
     "Giannis! It's the police: they have a suitcase from Athens for Eleni!",
     "Giannis! It's the airport: they're sending a suitcase to Athens for Eleni!",
     "Giannis! It's the airport: they have Eleni's suitcase in Athens!"
    ],
    "keyword": {
     "cue": "from Athens (as he said it)",
     "answers": [
      "από την Αθήνα"
     ]
    },
    "change": "Condition moved to `when`; added distractors and a keyword."
   },
   {
    "id": "4.3-09",
    "key": true,
    "type": "EG",
    "tests": "indefinite acc. by gender (callback to 1.1)",
    "when": {
     "var": "suitcase",
     "eq": "in_rhodes"
    },
    "prompt": "Describe it: Yes! It's a suitcase with a sticker. It has a book, a dictionary and a charger.",
    "answers": [
     "Ναι! Είναι μια βαλίτσα με ένα αυτοκόλλητο. Έχει ένα βιβλίο, ένα λεξικό κι έναν φορτιστή.",
     "Ναι! Είναι μια βαλίτσα με ένα αυτοκόλλητο. Έχει ένα βιβλίο, ένα λεξικό και έναν φορτιστή.",
     "Ναι! Είναι μία βαλίτσα με ένα αυτοκόλλητο. Έχει ένα βιβλίο, ένα λεξικό κι έναν φορτιστή.",
     "Ναι! Είναι μία βαλίτσα με ένα αυτοκόλλητο. Έχει ένα βιβλίο, ένα λεξικό και έναν φορτιστή."
    ],
    "change": "Condition moved to `when`; added μια/μία and κι/και variants."
   },
   {
    "id": "4.3-10",
    "key": false,
    "type": "FIX",
    "tests": "δίπλα σε; κάθε + singular",
    "frame": "note",
    "from": "Ρενέ",
    "errors": 2,
    "text": "Το πρωινό είναι στην αυλή, δίπλα το ταβέρνα, κάθε μέρες.",
    "prompt": "Fix Ρενέ's breakfast note.",
    "answers": [
     "Το πρωινό είναι στην αυλή, δίπλα στην ταβέρνα, κάθε μέρα."
    ],
    "change": "Wrote the full corrected text; dropped the πρωινό gloss (prompt says 'breakfast note')."
   },
   {
    "id": "4.3-11",
    "key": false,
    "type": "EG",
    "tests": "nationality fem.; στη Ρόδο",
    "prompt": "Aunt René, are you French? — Yes, I'm from Λυών, but I live in Rhodes.",
    "hint": "(informal; Λυών is feminine)",
    "answers": [
     "Θεία Ρενέ, είσαι Γαλλίδα; — Ναι, είμαι από τη Λυών, αλλά μένω στη Ρόδο."
    ],
    "change": "Gave the city's Greek name and gender (it's a name, and its gender is not guessable)."
   },
   {
    "id": "4.3-12",
    "key": false,
    "type": "RECALL",
    "tests": "vocabulary",
    "prompt": "Name it in Greek, with its article.",
    "parts": [
     {
      "cue": "bed",
      "answers": [
       "το κρεβάτι"
      ]
     },
     {
      "cue": "window",
      "answers": [
       "το παράθυρο"
      ]
     },
     {
      "cue": "room",
      "answers": [
       "το δωμάτιο"
      ]
     },
     {
      "cue": "yard",
      "answers": [
       "η αυλή"
      ]
     },
     {
      "cue": "guest house",
      "answers": [
       "ο ξενώνας"
      ]
     }
    ],
    "change": "Split into five parts."
   },
   {
    "id": "4.3-13",
    "key": false,
    "type": "GE",
    "speaker": "rene",
    "tests": "future περιμένω; clitic σας",
    "say": "«Η παλιά πόλη είναι κοντά. Θα σας περιμένουμε στην ταβέρνα το βράδυ!»",
    "options": [
     "The old town is near. We'll wait for you at the taverna in the evening!",
     "The old town is far. We'll wait for you at the taverna in the evening!",
     "The old town is near. We'll wait for you at the taverna in the morning!",
     "The old town is near. You'll wait for us at the taverna in the evening!"
    ],
    "keyword": {
     "cue": "we'll wait for you (as she said it, three words)",
     "answers": [
      "θα σας περιμένουμε"
     ]
    },
    "change": "Added distractors and a keyword."
   }
  ],
  "outcomes": {
   "A": {
    "text": "The best rooms, with a sea view. If the suitcase was in Rhodes, it's waiting on Ελένη's bed.",
    "effects": [
     {
      "set": "suitcase",
      "to": "with_family",
      "when": {
       "var": "suitcase",
       "eq": "in_rhodes"
      }
     },
     {
      "add": "mood",
      "by": 2
     }
    ]
   },
   "B": {
    "text": "Rooms fine, but Ελένη has to go to the airport herself to collect her suitcase.",
    "effects": [
     {
      "set": "suitcase",
      "to": "with_family",
      "when": {
       "var": "suitcase",
       "in": [
        "delayed",
        "in_rhodes"
       ]
      }
     },
     {
      "add": "mood",
      "by": -1
     }
    ]
   },
   "C": {
    "text": "The rooms get mixed up with other guests, and the family sleeps on benches in the taverna. If the suitcase was in Rhodes, nobody claims it and it is sent back to Athens.",
    "effects": [
     {
      "set": "suitcase",
      "to": "lost",
      "when": {
       "var": "suitcase",
       "eq": "in_rhodes"
      }
     },
     {
      "add": "mood",
      "by": -2
     }
    ]
   }
  }
 },
 {
  "id": "4.4",
  "chapter": 4,
  "title": "Η ταβέρνα",
  "subtitle": "waiter for one night",
  "recovery": false,
  "bg": "4.4",
  "situation": "Μιχάλης's waiter is sick, so Γιάννης serves tables on the busiest night of the year. The twins write the orders. Any friends from the ship sit at table 3.",
  "narration": [
   {
    "text": "The taverna is full: every table, every chair, and a queue at the door."
   },
   {
    "who": "michalis",
    "greek": "«Γιάννη, απόψε είσαι ο σερβιτόρος!»",
    "gloss": "Giannis, tonight you're the waiter!"
   },
   {
    "text": "Άρης and Δάφνη grab a notepad each. They will write the orders."
   },
   {
    "text": "At table 3, waving: Γιάννης's friends from the ship!",
    "when": {
     "flag": "has_friends"
    }
   }
  ],
  "cast": {
   "left": "michalis",
   "right": "giannis"
  },
  "items": [
   {
    "id": "4.4-01",
    "key": false,
    "type": "RECALL",
    "tests": "vocabulary",
    "prompt": "Name it in Greek, with its article.",
    "parts": [
     {
      "cue": "menu",
      "answers": [
       "το μενού"
      ]
     },
     {
      "cue": "fish",
      "answers": [
       "το ψάρι"
      ]
     },
     {
      "cue": "salad",
      "answers": [
       "η σαλάτα"
      ]
     },
     {
      "cue": "water",
      "answers": [
       "το νερό"
      ]
     },
     {
      "cue": "bill",
      "answers": [
       "ο λογαριασμός"
      ]
     },
     {
      "cue": "waiter",
      "answers": [
       "ο σερβιτόρος"
      ]
     }
    ],
    "change": "Split into six parts."
   },
   {
    "id": "4.4-02",
    "key": false,
    "type": "GE",
    "speaker": "dafni",
    "tests": "plurals",
    "say": "«Το τραπέζι πέντε θέλει δύο ψάρια, τρεις σαλάτες και τέσσερα νερά.»",
    "options": [
     "Table five wants two fish, three salads and four waters.",
     "Table five wants three fish, two salads and four waters.",
     "Table four wants two fish, three salads and five waters.",
     "Table five wants two fish, three salads and four wines."
    ],
    "keyword": {
     "cue": "salads (as she said it, no article)",
     "answers": [
      "σαλάτες"
     ]
    },
    "change": "Added distractors and a keyword."
   },
   {
    "id": "4.4-03",
    "key": true,
    "type": "FILL",
    "tests": "plural forms; number gender",
    "prompt": "Shout table five's order to the kitchen. Fill in the gaps.",
    "sentence": "«Για το πέντε: {1} {2}, {3} {4} και {5} {6}!»",
    "gaps": [
     {
      "cue": "two (word)",
      "answers": [
       "δύο",
       "δυο"
      ]
     },
     {
      "cue": "fish (pl.)",
      "answers": [
       "ψάρια"
      ]
     },
     {
      "cue": "three (word)",
      "answers": [
       "τρεις"
      ]
     },
     {
      "cue": "salads",
      "answers": [
       "σαλάτες"
      ]
     },
     {
      "cue": "four (word)",
      "answers": [
       "τέσσερα"
      ]
     },
     {
      "cue": "waters (bottles)",
      "answers": [
       "νερά"
      ]
     }
    ],
    "change": "Replaced Greek dictionary forms with English cues; one gap per word; accept δυο."
   },
   {
    "id": "4.4-04",
    "key": false,
    "type": "GE",
    "speaker": "tourist",
    "tests": "ποιος",
    "say": "«Συγγνώμη! Ποιος είναι ο σερβιτόρος μας;»",
    "options": [
     "Excuse me! Who is our waiter?",
     "Excuse me! Where is our waiter?",
     "Excuse me! Who is your waiter?",
     "Excuse me! Is he our waiter?"
    ],
    "keyword": {
     "cue": "our waiter (with article, as he said it)",
     "answers": [
      "ο σερβιτόρος μας"
     ]
    },
    "change": "Added distractors and a keyword."
   },
   {
    "id": "4.4-05",
    "key": false,
    "type": "REPLY",
    "speaker": "tourist",
    "tests": "είμαι + nom.; θα θέλατε",
    "say": "«Συγγνώμη! Ποιος είναι ο σερβιτόρος μας;»",
    "sayGloss": "Excuse me! Who is our waiter?",
    "prompt": "Say: I'm your waiter. What would you like?",
    "hint": "(polite)",
    "answers": [
     "Εγώ είμαι ο σερβιτόρος σας. Τι θα θέλατε;",
     "Είμαι ο σερβιτόρος σας. Τι θα θέλατε;"
    ],
    "change": "Added (polite) and the variant without εγώ."
   },
   {
    "id": "4.4-06",
    "key": false,
    "type": "FILL",
    "tests": "clitic τα; subject after verb",
    "prompt": "Table 5 asks about their fish. Fill in the gaps.",
    "sentence": "«Τα ψάρια; {1} {2} ο θείος μου τώρα.»",
    "gaps": [
     {
      "cue": "them",
      "answers": [
       "Τα"
      ]
     },
     {
      "cue": "is preparing",
      "answers": [
       "ετοιμάζει"
      ]
     }
    ],
    "change": "Replaced «[ετοιμάζω]» with an English cue."
   },
   {
    "id": "4.4-07",
    "key": false,
    "type": "FILL",
    "tests": "clitic τις",
    "prompt": "And the salads? Fill in the gaps.",
    "sentence": "«Οι σαλάτες; {1} {2} αμέσως!»",
    "gaps": [
     {
      "cue": "them",
      "answers": [
       "Τις"
      ]
     },
     {
      "cue": "I'm bringing",
      "answers": [
       "φέρνω"
      ]
     }
    ],
    "change": "CHOICE turned into a typed FILL; the player must pick the clitic from the noun's gender."
   },
   {
    "id": "4.4-08",
    "key": false,
    "type": "GE",
    "tests": "ποιους; acc. pl.",
    "say": "«Ποιους περιμένετε;» — «Περιμένουμε τους φίλους μας από το πλοίο.»",
    "options": [
     "Who are you waiting for? — We're waiting for our friends from the ship.",
     "Who is waiting for you? — Our friends from the ship are waiting for us.",
     "Who are you waiting for? — We're waiting for our friends from the hotel.",
     "Who are you waiting for? — We're waiting for your friends from the ship."
    ],
    "keyword": {
     "cue": "our friends (with article, as they said it)",
     "answers": [
      "τους φίλους μας"
     ]
    },
    "change": "Added distractors and a keyword."
   },
   {
    "id": "4.4-09",
    "key": false,
    "type": "FIX",
    "tests": "plural; number gender; indefinite",
    "frame": "note",
    "from": "The twins' order",
    "errors": 3,
    "text": "Τραπέζι 3: δύο τυρόπιτα, τρία σαλάτες, ένας νερό.",
    "prompt": "Fix the twins' order note before it goes to the kitchen.",
    "answers": [
     "Τραπέζι 3: δύο τυρόπιτες, τρεις σαλάτες, ένα νερό."
    ],
    "change": ""
   },
   {
    "id": "4.4-10",
    "key": false,
    "type": "EG",
    "tests": "αρέσει vs αρέσουν",
    "prompt": "Table 3 says: We like the fish very much, but we don't like the salads.",
    "answers": [
     "Μας αρέσει πολύ το ψάρι, αλλά δε μας αρέσουν οι σαλάτες.",
     "Μας αρέσει πολύ το ψάρι, αλλά οι σαλάτες δε μας αρέσουν.",
     "Το ψάρι μας αρέσει πολύ, αλλά οι σαλάτες δε μας αρέσουν.",
     "Το ψάρι μας αρέσει πολύ, αλλά δε μας αρέσουν οι σαλάτες."
    ],
    "change": "Added the common word-order variants."
   },
   {
    "id": "4.4-11",
    "key": false,
    "type": "FILL",
    "tests": "arithmetic in Greek",
    "prompt": "Two fish at 24 € each, three salads at 7 € each. Say the total.",
    "sentence": "«Κάνουν {1} ευρώ.»",
    "gaps": [
     {
      "cue": "the total (words, not digits)",
      "answers": [
       "εξήντα εννιά",
       "εξήντα εννέα"
      ]
     }
    ],
    "change": "Expanded «εννιά / εννέα» into two full answers."
   },
   {
    "id": "4.4-12",
    "key": false,
    "type": "GE",
    "speaker": "tourist",
    "tests": "για + σένα",
    "say": "«Ο λογαριασμός, παρακαλώ! Και τα ρέστα είναι για σένα!»",
    "options": [
     "The bill, please! And the change is for you!",
     "The menu, please! And the change is for you!",
     "The bill, please! And the change is for me!",
     "The bill, please! And the fish is for you!"
    ],
    "keyword": {
     "cue": "for you (as he said it)",
     "answers": [
      "για σένα"
     ]
    },
    "change": "Added distractors and a keyword."
   },
   {
    "id": "4.4-13",
    "key": false,
    "type": "EG",
    "tests": "future; day acc.",
    "prompt": "Good night! Tomorrow we will be in Athens and on Monday in Chicago.",
    "answers": [
     "Καληνύχτα! Αύριο θα είμαστε στην Αθήνα και τη Δευτέρα στο Σικάγο."
    ],
    "change": ""
   },
   {
    "id": "4.4-14",
    "key": false,
    "type": "ORDER",
    "tests": "αρέσουν + nom. pl.",
    "prompt": "Say you like the tavernas in Rhodes. Put the words in order.",
    "hint": "(two words are extra)",
    "tiles": [
     "αρέσουν",
     "Μου",
     "οι",
     "ταβέρνες",
     "Ρόδο",
     "στη",
     "αρέσει",
     "τις"
    ],
    "answers": [
     "Μου αρέσουν οι ταβέρνες στη Ρόδο.",
     "Στη Ρόδο μου αρέσουν οι ταβέρνες.",
     "Οι ταβέρνες στη Ρόδο μου αρέσουν."
    ],
    "change": "Added the other natural word orders."
   }
  ],
  "outcomes": {
   "A": {
    "text": "Every table is happy.",
    "say": {
     "who": "michalis",
     "greek": "«Προσλαμβάνεσαι!»",
     "gloss": "You're hired!"
    },
    "effects": [
     {
      "add": "euros",
      "by": 50
     },
     {
      "add": "mood",
      "by": 1
     }
    ]
   },
   "B": {
    "text": "One table gets the wrong order, but it's laughed off.",
    "effects": [
     {
      "add": "euros",
      "by": 10
     }
    ]
   },
   "C": {
    "text": "Orders swapped across every table, and Ρενέ shouts in French.",
    "effects": [
     {
      "add": "euros",
      "by": -30
     },
     {
      "add": "mood",
      "by": -1
     }
    ]
   }
  }
 },
 {
  "id": "R4.1",
  "chapter": 4,
  "title": "Το λάθος πλοίο",
  "subtitle": "the wrong ship",
  "recovery": true,
  "from": "4.1",
  "bg": "R4.1",
  "situation": "On board the ship to Crete, five minutes before it leaves.",
  "narration": [
   {
    "text": "The family is on board, bags and all. Something feels wrong."
   },
   {
    "who": "eleni",
    "text": "“Why does everyone here have a map of Crete?”"
   },
   {
    "text": "The ramp creaks. Five minutes to departure."
   }
  ],
  "cast": {
   "left": "sailor",
   "right": "giannis"
  },
  "items": [
   {
    "id": "R4.1-01",
    "key": false,
    "type": "GE",
    "tests": "για + acc.",
    "say": "«Το πλοίο για το Ηράκλειο φεύγει σε πέντε λεπτά.»",
    "options": [
     "The ship for Heraklion leaves in five minutes.",
     "The ship from Heraklion arrives in five minutes.",
     "The ship for Heraklion leaves in fifteen minutes.",
     "The ship for Rhodes leaves in five minutes."
    ],
    "keyword": {
     "cue": "for Heraklion (as announced)",
     "answers": [
      "για το Ηράκλειο"
     ]
    },
    "change": "Announcement moved to the bubble; added distractors and a keyword."
   },
   {
    "id": "R4.1-02",
    "key": true,
    "type": "EG",
    "speaker": "sailor",
    "tests": "demonstrative + article; για + acc.",
    "prompt": "Ask a sailor: Excuse me! Is this ship for Rhodes or for Crete?",
    "answers": [
     "Συγγνώμη! Αυτό το πλοίο είναι για τη Ρόδο ή για την Κρήτη;"
    ],
    "change": ""
   },
   {
    "id": "R4.1-03",
    "key": false,
    "type": "GE",
    "speaker": "sailor",
    "tests": "εκείνο",
    "say": "«Για την Κρήτη! Το πλοίο για τη Ρόδο είναι εκείνο, δίπλα.»",
    "options": [
     "For Crete! The ship for Rhodes is that one, next door.",
     "For Rhodes! The ship for Crete is that one, next door.",
     "For Crete! The ship for Rhodes is this one, next door.",
     "For Crete! The ship for Rhodes is that one, behind us."
    ],
    "keyword": {
     "cue": "that one (as he said it)",
     "answers": [
      "εκείνο"
     ]
    },
    "change": "Added distractors and a keyword."
   },
   {
    "id": "R4.1-04",
    "key": false,
    "type": "FILL",
    "tests": "acc. plurals",
    "prompt": "Tell the family to grab everything. Fill in the gaps.",
    "sentence": "«Γρήγορα! {1} και {2}!»",
    "gaps": [
     {
      "cue": "the suitcases (object: grab ___)",
      "answers": [
       "Τις βαλίτσες"
      ]
     },
     {
      "cue": "the tickets (object: grab ___)",
      "answers": [
       "τα εισιτήρια"
      ]
     }
    ],
    "change": "Cues say 'object' so the accusative is the only answer."
   },
   {
    "id": "R4.1-05",
    "key": false,
    "type": "FILL",
    "tests": "plural subject",
    "prompt": "Γιάννης is on the right ship. His parents are not. Fill in the gap.",
    "sentence": "«Οι γονείς μου {1} ακόμα στο λάθος πλοίο!»",
    "gaps": [
     {
      "cue": "are",
      "answers": [
       "είναι"
      ]
     }
    ],
    "change": "CHOICE turned into a typed FILL."
   },
   {
    "id": "R4.1-06",
    "key": false,
    "type": "EG",
    "tests": "vocatives; άλλος",
    "prompt": "Mom! Dad! The other ship! Quickly!",
    "answers": [
     "Μαμά! Μπαμπά! Το άλλο πλοίο! Γρήγορα!"
    ],
    "change": ""
   }
  ],
  "results": {
   "pass": {
    "text": "They run down one ramp and up the other just in time.",
    "effects": [
     {
      "add": "mood",
      "by": -1
     }
    ]
   },
   "fail": {
    "text": "They arrive in Crete and take the next day's ferry to Rhodes.",
    "effects": [
     {
      "add": "euros",
      "by": -150
     },
     {
      "add": "mood",
      "by": -2
     }
    ]
   }
  }
 },
 {
  "id": "5",
  "chapter": 5,
  "title": "Η τελευταία βραδιά",
  "subtitle": "the postcard",
  "recovery": false,
  "bg": "5",
  "situation": "The last night in Rhodes. Γιάννης writes a postcard to his grandmother in Chicago, summing up the trip.",
  "narration": [
   {
    "text": "The last night in Rhodes. The taverna is quiet; the sea is black and silver."
   },
   {
    "text": "Γιάννης buys a postcard for his grandmother in Chicago."
   },
   {
    "who": "giannis",
    "greek": "«Αγαπητή γιαγιά,»",
    "gloss": "Dear Grandma,"
   }
  ],
  "cast": {
   "left": "giannis",
   "right": "eleni"
  },
  "items": [
   {
    "id": "5-01",
    "key": false,
    "type": "FILL",
    "tests": "fem. in -ος",
    "prompt": "Write the postcard. Fill in the gap.",
    "sentence": "Είμαστε {1}.",
    "gaps": [
     {
      "cue": "in Rhodes",
      "answers": [
       "στη Ρόδο"
      ]
     }
    ],
    "change": ""
   },
   {
    "id": "5-02",
    "key": false,
    "type": "FILL",
    "tests": "κοντά + σε",
    "prompt": "Fill in the gap.",
    "sentence": "Μένουμε σε έναν ξενώνα κοντά {1}.",
    "gaps": [
     {
      "cue": "to the sea (preposition + article + noun)",
      "answers": [
       "στη θάλασσα"
      ]
     }
    ],
    "change": "Cue now asks for the preposition the gap needs."
   },
   {
    "id": "5-03",
    "key": false,
    "type": "FILL",
    "tests": "αρέσουν + nom. pl.",
    "prompt": "Fill in the gaps.",
    "sentence": "{1} πολύ {2}.",
    "gaps": [
     {
      "cue": "I like",
      "answers": [
       "Μου αρέσουν"
      ]
     },
     {
      "cue": "the islands",
      "answers": [
       "τα νησιά"
      ]
     }
    ],
    "change": ""
   },
   {
    "id": "5-04",
    "key": false,
    "type": "FILL",
    "prompt": "Fill in the gaps.",
    "tests": "acc. + possessives",
    "when": {
     "all": [
      {
       "flag": "suitcase_ever_lost"
      },
      {
       "flag": "passport_ever_lost"
      }
     ]
    },
    "sentence": "Στην Αθήνα ο μπαμπάς {1} {2} και η Ελένη {3}!",
    "gaps": [
     {
      "cue": "loses (present)",
      "answers": [
       "χάνει"
      ]
     },
     {
      "cue": "his passport",
      "answers": [
       "το διαβατήριό του"
      ]
     },
     {
      "cue": "her suitcase",
      "answers": [
       "τη βαλίτσα της"
      ]
     }
    ],
    "change": "Replaced «[χάνω]» with an English cue. Version for when both the passport and the suitcase went missing."
   },
   {
    "id": "5-04",
    "key": false,
    "type": "FILL",
    "prompt": "Fill in the gaps.",
    "tests": "acc. + possessives; έναν",
    "when": {
     "all": [
      {
       "flag": "passport_ever_lost"
      },
      {
       "not": {
        "flag": "suitcase_ever_lost"
       }
      }
     ]
    },
    "sentence": "Στην Αθήνα ο μπαμπάς {1} {2} και η Ελένη {3} {4}!",
    "gaps": [
     {
      "cue": "loses (present)",
      "answers": [
       "χάνει"
      ]
     },
     {
      "cue": "his passport",
      "answers": [
       "το διαβατήριό του"
      ]
     },
     {
      "cue": "finds",
      "answers": [
       "βρίσκει"
      ]
     },
     {
      "cue": "a charger",
      "answers": [
       "έναν φορτιστή"
      ]
     }
    ],
    "change": "Developer split 5-04 per the spec note: passport went missing, suitcase never did."
   },
   {
    "id": "5-04",
    "key": false,
    "type": "FILL",
    "prompt": "Fill in the gaps.",
    "tests": "acc. + possessives",
    "when": {
     "all": [
      {
       "flag": "suitcase_ever_lost"
      },
      {
       "not": {
        "flag": "passport_ever_lost"
       }
      }
     ]
    },
    "sentence": "Στην Αθήνα ο μπαμπάς {1} ακόμα {2}, αλλά η Ελένη {3} {4}!",
    "gaps": [
     {
      "cue": "has",
      "answers": [
       "έχει"
      ]
     },
     {
      "cue": "his passport",
      "answers": [
       "το διαβατήριό του"
      ]
     },
     {
      "cue": "loses (present)",
      "answers": [
       "χάνει"
      ]
     },
     {
      "cue": "her suitcase",
      "answers": [
       "τη βαλίτσα της"
      ]
     }
    ],
    "change": "Developer split 5-04 per the spec note: suitcase went missing, passport never did."
   },
   {
    "id": "5-04",
    "key": false,
    "type": "FILL",
    "tests": "acc. + possessives; έναν",
    "when": {
     "all": [
      {
       "not": {
        "flag": "suitcase_ever_lost"
       }
      },
      {
       "not": {
        "flag": "passport_ever_lost"
       }
      }
     ]
    },
    "prompt": "Fill in the gaps.",
    "sentence": "Στην Αθήνα ο μπαμπάς {1} ακόμα {2} και η Ελένη {3} {4}!",
    "gaps": [
     {
      "cue": "has",
      "answers": [
       "έχει"
      ]
     },
     {
      "cue": "his passport",
      "answers": [
       "το διαβατήριό του"
      ]
     },
     {
      "cue": "finds",
      "answers": [
       "βρίσκει"
      ]
     },
     {
      "cue": "a charger",
      "answers": [
       "έναν φορτιστή"
      ]
     }
    ],
    "change": "Nothing-went-missing version: spec's «η Ελένη βρίσκει έναν φορτιστή», plus Dad 'still has his passport' so the sentence is true."
   },
   {
    "id": "5-05",
    "key": false,
    "type": "FILL",
    "tests": "clitic position",
    "prompt": "Fill in the gap.",
    "sentence": "Στη Σπάρτη ο Νίκος {1} στο ΚΤΕΛ.",
    "gaps": [
     {
      "cue": "waits for us",
      "answers": [
       "μας περιμένει"
      ]
     }
    ],
    "change": "Two gaps merged into one so the gap order doesn't give away the clitic position; «[περιμένω]» replaced by English."
   },
   {
    "id": "5-06",
    "key": false,
    "type": "FILL",
    "tests": "έχω + acc.; λένε",
    "prompt": "Fill in the gaps.",
    "sentence": "Στον Βασαρά ο παππούς {1} {2}· {3} λένε Αζόρ.",
    "gaps": [
     {
      "cue": "has",
      "answers": [
       "έχει"
      ]
     },
     {
      "cue": "a dog",
      "answers": [
       "έναν σκύλο",
       "ένα σκυλί"
      ]
     },
     {
      "cue": "him (they call him)",
      "answers": [
       "Τον"
      ]
     }
    ],
    "change": "Also accept ένα σκυλί."
   },
   {
    "id": "5-07",
    "key": false,
    "type": "FILL",
    "tests": "verb; numbers",
    "prompt": "Fill in the gaps.",
    "sentence": "Η θεία Βούλα {1} για {2} ανθρώπους!",
    "gaps": [
     {
      "cue": "cooks",
      "answers": [
       "μαγειρεύει"
      ]
     },
     {
      "cue": "20 (word, not digits)",
      "answers": [
       "είκοσι"
      ]
     }
    ],
    "change": "Replaced «[μαγειρεύω]» with an English cue."
   },
   {
    "id": "5-08",
    "key": false,
    "type": "FILL",
    "tests": "neuter pl.",
    "prompt": "Fill in the gaps.",
    "sentence": "{1} μου {2} πολύ καλά παιδιά.",
    "gaps": [
     {
      "cue": "the cousins (mixed group, with article)",
      "answers": [
       "Τα ξαδέρφια",
       "Τα ξαδέλφια"
      ]
     },
     {
      "cue": "are",
      "answers": [
       "είναι"
      ]
     }
    ],
    "change": "Replaced «[είμαι]» with an English cue; also accept the spelling ξαδέλφια."
   },
   {
    "id": "5-09",
    "key": false,
    "type": "FILL",
    "tests": "future; day acc.",
    "prompt": "Fill in the gaps.",
    "sentence": "{1} {2} στην Αθήνα και {3} στο Σικάγο.",
    "gaps": [
     {
      "cue": "tomorrow",
      "answers": [
       "Αύριο"
      ]
     },
     {
      "cue": "we will be",
      "answers": [
       "θα είμαστε"
      ]
     },
     {
      "cue": "on Monday",
      "answers": [
       "τη Δευτέρα"
      ]
     }
    ],
    "change": ""
   },
   {
    "id": "5-10",
    "key": false,
    "type": "EG",
    "tests": "λατρεύω + acc.; future",
    "prompt": "I love Greece and I will be here again next summer!",
    "hint": "(for 'love' use the strong verb; 'next summer' = 'the next summer')",
    "answers": [
     "Λατρεύω την Ελλάδα και θα είμαι πάλι εδώ το επόμενο καλοκαίρι!",
     "Λατρεύω την Ελλάδα και θα είμαι ξανά εδώ το επόμενο καλοκαίρι!"
    ],
    "change": "Removed the Greek gloss for 'next summer' (English cue instead); also accept ξανά."
   }
  ]
 }
];
