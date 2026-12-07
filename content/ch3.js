window.CONTENT = window.CONTENT || {};
window.CONTENT["ch3"] = [
 {
  "id": "3.1",
  "chapter": 3,
  "title": "Ο παππούς και ο Αζόρ",
  "subtitle": "arrival at the family house",
  "recovery": false,
  "bg": "3.1",
  "situation": "7 p.m. Grandpa Αντώνης is sitting in the yard. He is hard of hearing and hasn't seen Γιάννης since he was five. The dog Αζόρ sniffs every bag. There is no internet.",
  "narration": [
   {
    "text": "After the drive into the mountains, the family is in a good mood again."
   },
   {
    "text": "7 p.m. in Βασαράς. Grandpa Αντώνης is sitting in the yard, and Αζόρ sniffs every bag."
   },
   {
    "text": "Grandpa squints at the strangers at his gate."
   },
   {
    "who": "pappous",
    "greek": "«Ποιοι είστε εσείς;»",
    "gloss": "Who are you?"
   },
   {
    "who": "eleni",
    "text": "“Where's the Wi-Fi?”"
   },
   {
    "text": "The whole village has already heard about the forty sweets from Sparti, and loves them.",
    "when": {
     "flag": "forty_sweets"
    }
   }
  ],
  "cast": {
   "left": "pappous",
   "right": "giannis"
  },
  "onStart": [
   {
    "add": "mood",
    "by": 2
   },
   {
    "add": "battery",
    "by": -15
   },
   {
    "add": "village_rep",
    "by": 1,
    "when": {
     "flag": "forty_sweets"
    }
   }
  ],
  "items": [
   {
    "id": "3.1-01",
    "key": false,
    "type": "EG",
    "speaker": "pappous",
    "tests": "greeting by time of day",
    "prompt": "It's 7 p.m. Greet your grandfather and call him grandpa.",
    "hint": "(the greeting for this time of day)",
    "answers": [
     "Καλησπέρα, παππού!"
    ],
    "change": "CHOICE turned into a typed greeting; the cue gives the time, not the word."
   },
   {
    "id": "3.1-02",
    "key": false,
    "type": "GE",
    "speaker": "pappous",
    "tests": "ποιος; clitic σε",
    "say": "«Ποιος είσαι εσύ; Δε σε ξέρω!»",
    "options": [
     "Who are you? I don't know you!",
     "Who are you? I don't see you!",
     "Where are you? I don't know you!",
     "Who is he? I don't know him!"
    ],
    "keyword": {
     "cue": "I know (the verb as he said it)",
     "answers": [
      "ξέρω"
     ]
    },
    "change": ""
   },
   {
    "id": "3.1-03",
    "key": true,
    "type": "REPLY",
    "speaker": "pappous",
    "tests": "είμαι + nom. with article",
    "say": "«Ποιοι είστε εσείς;»",
    "sayGloss": "Who are you?",
    "prompt": "Say: I'm Giannis. My father is Giorgos, your son.",
    "hint": "(no subject pronoun; article before the names; informal 'your')",
    "answers": [
     "Είμαι ο Γιάννης. Ο πατέρας μου είναι ο Γιώργος, ο γιος σου.",
     "Είμαι ο Γιάννης. Ο μπαμπάς μου είναι ο Γιώργος, ο γιος σου."
    ],
    "change": "Removed the Greek hint for 'son'; added a grammar hint and the μπαμπάς variant."
   },
   {
    "id": "3.1-04",
    "key": false,
    "type": "GE",
    "speaker": "pappous",
    "tests": "ποια",
    "say": "«Α! Ο Γιαννάκης! Και αυτή η κοπέλα, ποια είναι;»",
    "options": [
     "Ah! Little Giannis! And this girl, who is she?",
     "Ah! Little Giannis! And this girl, where is she?",
     "Ah! Little Giannis! And this girl, whose is she?",
     "Ah! Little Giannis! And that boy, who is he?"
    ],
    "keyword": {
     "cue": "the girl (as he said it, with article)",
     "answers": [
      "η κοπέλα"
     ]
    },
    "change": ""
   },
   {
    "id": "3.1-05",
    "key": false,
    "type": "REPLY",
    "speaker": "pappous",
    "tests": "nom. apposition; numbers",
    "say": "«Και αυτή η κοπέλα, ποια είναι;»",
    "sayGloss": "And this girl, who is she?",
    "prompt": "Say: She is my sister, Eleni. She is sixteen.",
    "hint": "(no subject pronoun; article before the name; age as a word)",
    "answers": [
     "Είναι η αδερφή μου, η Ελένη. Είναι δεκαέξι.",
     "Είναι η αδερφή μου, η Ελένη. Είναι δεκαέξι χρονών.",
     "Είναι η αδερφή μου, η Ελένη. Είναι δεκαέξι χρόνων.",
     "Είναι η αδελφή μου, η Ελένη. Είναι δεκαέξι.",
     "Είναι η αδελφή μου, η Ελένη. Είναι δεκαέξι χρονών.",
     "Είναι η αδελφή μου, η Ελένη. Είναι δεκαέξι χρόνων."
    ],
    "change": "Spelled out the optional (χρονών) as full variants; added αδελφή and χρόνων spellings."
   },
   {
    "id": "3.1-06",
    "key": false,
    "type": "FILL",
    "tests": "possessive; -άω verb",
    "prompt": "Grandpa asks about Mom. Fill in the gaps.",
    "sentence": "Παππούς: «Και {1} είναι Αμερικανίδα;» — «Ναι, η μητέρα μου {2} μόνο αγγλικά.»",
    "gaps": [
     {
      "cue": "your mother (informal 'your', with article)",
      "answers": [
       "η μητέρα σου",
       "η μαμά σου"
      ]
     },
     {
      "cue": "speaks",
      "answers": [
       "μιλάει",
       "μιλά"
      ]
     }
    ],
    "change": "Replaced the Greek hint [μιλάω] with the English cue 'speaks'; added η μαμά σου."
   },
   {
    "id": "3.1-07",
    "key": false,
    "type": "GE",
    "speaker": "pappous",
    "tests": "αρέσουν + pl.",
    "say": "«Αυτός είναι ο Αζόρ. Του αρέσουν τα γλυκά και τα παπούτσια!»",
    "options": [
     "This is Azor. He likes sweets and shoes!",
     "This is Azor. I like sweets and shoes!",
     "This is Azor. He likes sweets and cats!",
     "This is Azor. He likes cheese pies and shoes!"
    ],
    "keyword": {
     "cue": "the shoes (as he said it, with article)",
     "answers": [
      "τα παπούτσια"
     ]
    },
    "change": ""
   },
   {
    "id": "3.1-08",
    "key": false,
    "type": "CHOICE",
    "tests": "λατρεύω + acc.",
    "prompt": "«Ο Αζόρ λατρεύει ____ τυρόπιτα.»",
    "options": [
     "την",
     "η",
     "της"
    ],
    "change": ""
   },
   {
    "id": "3.1-09",
    "key": false,
    "type": "FIX",
    "frame": "phone",
    "from": "Ελένη → friends",
    "tests": "έχω + acc.",
    "text": "Ο παππούς μου έχει ένας σκύλος και δύο γάτες, αλλά δεν έχει ίντερνετ.",
    "errors": 2,
    "prompt": "Fix Ελένη's text before she sends it.",
    "answers": [
     "Ο παππούς μου έχει έναν σκύλο και δύο γάτες, αλλά δεν έχει ίντερνετ."
    ],
    "change": "Wrote the abbreviated answer out in full."
   },
   {
    "id": "3.1-10",
    "key": false,
    "type": "EG",
    "tests": "vocative; υπάρχει",
    "prompt": "Grandpa, is there internet in the house?",
    "hint": "(use the verb for 'there is / exists')",
    "answers": [
     "Παππού, υπάρχει ίντερνετ στο σπίτι;",
     "Υπάρχει ίντερνετ στο σπίτι, παππού;"
    ],
    "change": "Added a hint to rule out έχει and the word-order variant."
   },
   {
    "id": "3.1-11",
    "key": false,
    "type": "GE",
    "speaker": "pappous",
    "tests": "υπάρχει + nom. list",
    "say": "«Ίντερνετ; Εδώ υπάρχει μόνο το καφενείο, η εκκλησία και ο φούρνος του Κώστα!»",
    "options": [
     "Internet? Here there is only the coffee shop, the church and Kostas's bakery!",
     "Internet? Here there is only the coffee shop, the school and Kostas's bakery!",
     "Internet? Here there is only the coffee shop, the church and Kostas's house!",
     "Internet? There is internet only at the coffee shop, the church and Kostas's bakery!"
    ],
    "keyword": {
     "cue": "the bakery (as he said it, with article)",
     "answers": [
      "ο φούρνος"
     ]
    },
    "change": ""
   },
   {
    "id": "3.1-12",
    "key": false,
    "type": "FILL",
    "tests": "κανένας neuter",
    "prompt": "No signal in Βασαράς. Fill in the gaps (σήμα = signal).",
    "sentence": "Το κινητό της Ελένης {1} {2} σήμα.",
    "gaps": [
     {
      "cue": "doesn't have",
      "answers": [
       "δεν έχει"
      ]
     },
     {
      "cue": "any",
      "answers": [
       "κανένα"
      ]
     }
    ],
    "change": "Cues reworded as plain English ('doesn't have', 'any')."
   },
   {
    "id": "3.1-13",
    "key": false,
    "type": "RECALL",
    "tests": "family vocabulary",
    "prompt": "Name the family in Greek, with the article.",
    "parts": [
     {
      "cue": "grandfather",
      "answers": [
       "ο παππούς"
      ]
     },
     {
      "cue": "grandmother",
      "answers": [
       "η γιαγιά"
      ]
     },
     {
      "cue": "uncle",
      "answers": [
       "ο θείος"
      ]
     },
     {
      "cue": "aunt",
      "answers": [
       "η θεία"
      ]
     },
     {
      "cue": "cousin (m.)",
      "answers": [
       "ο ξάδερφος",
       "ο ξάδελφος"
      ]
     },
     {
      "cue": "cousin (f.)",
      "answers": [
       "η ξαδέρφη",
       "η ξαδέλφη"
      ]
     },
     {
      "cue": "parents (plural, with article)",
      "answers": [
       "οι γονείς"
      ]
     }
    ],
    "change": "Split into 7 parts; added the -δελφ- spellings."
   },
   {
    "id": "3.1-14",
    "key": true,
    "type": "EG",
    "speaker": "pappous",
    "tests": "για + εσένα; number + neuter",
    "prompt": "Grandpa, we have a present for you: four sweets from Sparti! (If Dad bought forty sweets in Sparti, say forty.)",
    "hint": "(informal 'you'; numbers as words)",
    "answers": [
     "Παππού, έχουμε ένα δώρο για σένα: τέσσερα γλυκά από τη Σπάρτη!",
     "Παππού, έχουμε ένα δώρο για εσένα: τέσσερα γλυκά από τη Σπάρτη!",
     "Παππού, έχουμε ένα δώρο για σένα: σαράντα γλυκά από τη Σπάρτη!",
     "Παππού, έχουμε ένα δώρο για εσένα: σαράντα γλυκά από τη Σπάρτη!"
    ],
    "change": "Removed the Greek hint for 'present'; spelled out σένα/εσένα and four/forty as full answers."
   }
  ],
  "outcomes": {
   "A": {
    "text": "Grandpa hugs everyone and walks Γιάννης to the café to show him off.",
    "caption": "The prodigal grandson returns",
    "effects": [
     {
      "add": "village_rep",
      "by": 2
     }
    ]
   },
   "B": {
    "text": "Grandpa decides Γιάννης is Dad and calls him «Γιωργάκη» all week.",
    "caption": "Close enough, Γιωργάκη",
    "effects": []
   },
   "C": {
    "text": "Grandpa thinks they're tourists renting the house and asks for 20 euros.",
    "caption": "Twenty euros, please, tourists",
    "effects": [
     {
      "add": "euros",
      "by": -20
     },
     {
      "add": "village_rep",
      "by": -2
     }
    ]
   }
  },
  "rebalance": "Developer: mood +2 at the start of the chapter (family rested) — rebalance after testing."
 },
 {
  "id": "3.2",
  "chapter": 3,
  "title": "Ο φούρνος του θείου Κώστα",
  "subtitle": "Saturday at the bakery",
  "recovery": false,
  "bg": "3.2",
  "situation": "Θείος Κώστας bakes; Γιάννης runs the counter alone. Customers: κυρία Σοφία (the gossip), the priest, a child, and a German tourist trying out his Greek.",
  "narration": [
   {
    "text": "Saturday morning at θείος Κώστας's bakery. The smell of fresh bread fills the square."
   },
   {
    "who": "kostas",
    "greek": "«Εσύ στο ταμείο, εγώ στον φούρνο! Πάμε!»",
    "gloss": "You at the till, me at the oven! Go!"
   },
   {
    "text": "Γιάννης is alone at the counter. The first customers are already at the door: κυρία Σοφία, the priest, a child and a German tourist."
   }
  ],
  "cast": {
   "left": "sofia",
   "right": "giannis"
  },
  "onStart": [
   {
    "add": "battery",
    "by": -15
   }
  ],
  "items": [
   {
    "id": "3.2-01",
    "key": false,
    "type": "RECALL",
    "tests": "story vocabulary + plural",
    "prompt": "Name what's on the counter, with the article.",
    "parts": [
     {
      "cue": "bread",
      "answers": [
       "το ψωμί"
      ]
     },
     {
      "cue": "cheese pie",
      "answers": [
       "η τυρόπιτα"
      ]
     },
     {
      "cue": "bread ring",
      "answers": [
       "το κουλούρι"
      ]
     },
     {
      "cue": "cheese pies (plural, with article)",
      "answers": [
       "οι τυρόπιτες"
      ]
     }
    ],
    "change": "Split into 4 parts."
   },
   {
    "id": "3.2-02",
    "key": false,
    "type": "GE",
    "speaker": "sofia",
    "tests": "plurals; τρεις",
    "say": "«Καλημέρα, παιδί μου! Θέλω δύο ψωμιά και τρεις τυρόπιτες.»",
    "options": [
     "Good morning, my child! I want two loaves of bread and three cheese pies.",
     "Good morning, my child! I want two loaves of bread and two cheese pies.",
     "Good morning, my child! I want two bread rings and three cheese pies.",
     "Good evening, my child! I want three loaves of bread and two cheese pies."
    ],
    "keyword": {
     "cue": "loaves of bread (as she said it)",
     "answers": [
      "ψωμιά"
     ]
    },
    "change": ""
   },
   {
    "id": "3.2-03",
    "key": true,
    "type": "FILL",
    "speaker": "sofia",
    "tests": "plural forms; number gender",
    "prompt": "Repeat Σοφία's order back to her.",
    "sentence": "«Δύο {1} και {2} {3}. Τίποτα άλλο;»",
    "gaps": [
     {
      "cue": "loaves of bread",
      "answers": [
       "ψωμιά"
      ]
     },
     {
      "cue": "three (word, not digits)",
      "answers": [
       "τρεις"
      ]
     },
     {
      "cue": "cheese pies",
      "answers": [
       "τυρόπιτες"
      ]
     }
    ],
    "change": "Replaced the Greek dictionary-form hints with English cues."
   },
   {
    "id": "3.2-04",
    "key": false,
    "type": "FILL",
    "speaker": "sofia",
    "tests": "arithmetic in Greek",
    "prompt": "Bread is 1 euro, a cheese pie 2. Σοφία takes two loaves and three cheese pies.",
    "sentence": "«Όλα μαζί κάνουν {1} ευρώ.»",
    "gaps": [
     {
      "cue": "the total (word, not digits)",
      "answers": [
       "οκτώ",
       "οχτώ"
      ]
     }
    ],
    "change": "Restated the order in the prompt so the total can be worked out; cue asks for the word."
   },
   {
    "id": "3.2-05",
    "key": false,
    "type": "GE",
    "speaker": "sofia",
    "tests": "έχω + acc.",
    "say": "«Και εσύ, Γιάννη; Έχεις κοπέλα στην Αμερική;»",
    "options": [
     "And you, Giannis? Do you have a girlfriend in America?",
     "And you, Giannis? Is your girlfriend in America?",
     "And you, Giannis? Do you have a girlfriend in Greece?",
     "And you, Giannis? Do you have a sister in America?"
    ],
    "keyword": {
     "cue": "girlfriend (as she said it)",
     "answers": [
      "κοπέλα"
     ]
    },
    "change": ""
   },
   {
    "id": "3.2-06",
    "key": false,
    "type": "REPLY",
    "speaker": "sofia",
    "tests": "marital status",
    "say": "«Έχεις κοπέλα στην Αμερική;»",
    "sayGloss": "Do you have a girlfriend in America?",
    "prompt": "Say: No, I don't have a girlfriend. I'm single.",
    "hint": "(no subject pronoun)",
    "answers": [
     "Όχι, δεν έχω κοπέλα. Είμαι ελεύθερος.",
     "Όχι, δεν έχω κοπέλα. Είμαι ανύπαντρος."
    ],
    "change": "Added the ανύπαντρος variant."
   },
   {
    "id": "3.2-07",
    "key": false,
    "type": "GE",
    "speaker": "priest",
    "tests": "θα ήθελα; plural",
    "say": "«Θα ήθελα πέντε κουλούρια για τα παιδιά της εκκλησίας.»",
    "options": [
     "I'd like five bread rings for the children of the church.",
     "I'd like five bread rings for the children of the village.",
     "I'd like five cheese pies for the children of the church.",
     "I want fifteen bread rings for the children of the church."
    ],
    "keyword": {
     "cue": "I'd like (as he said it)",
     "answers": [
      "θα ήθελα"
     ]
    },
    "change": ""
   },
   {
    "id": "3.2-08",
    "key": false,
    "type": "CHOICE",
    "speaker": "priest",
    "tests": "neuter pl. nom.",
    "prompt": "«Ορίστε, πάτερ. ____ κουλούρια είναι ζεστά.» (ζεστά = warm)",
    "options": [
     "Τα",
     "Οι",
     "Τους"
    ],
    "change": ""
   },
   {
    "id": "3.2-09",
    "key": false,
    "type": "FIX",
    "frame": "note",
    "from": "German tourist",
    "speaker": "tourist",
    "tests": "indefinite by gender",
    "text": "Θέλω μια ψωμί και ένα τυρόπιτα, παρακαλώ.",
    "errors": 2,
    "prompt": "The German tourist reads his order from a note. Fix it for him.",
    "answers": [
     "Θέλω ένα ψωμί και μια τυρόπιτα, παρακαλώ.",
     "Θέλω ένα ψωμί και μία τυρόπιτα, παρακαλώ."
    ],
    "change": "Framed as the tourist's note; added the μία variant."
   },
   {
    "id": "3.2-10",
    "key": false,
    "type": "FILL",
    "speaker": "tourist",
    "tests": "numbers",
    "prompt": "The tourist pays with a twenty. Give him his change.",
    "sentence": "«Μου δίνετε είκοσι ευρώ. Το ψωμί κάνει ένα. Τα ρέστα είναι {1} ευρώ.»",
    "gaps": [
     {
      "cue": "the change (word, not digits)",
      "answers": [
       "δεκαεννιά",
       "δεκαεννέα"
      ]
     }
    ],
    "change": "Added an English cue for the gap."
   },
   {
    "id": "3.2-11",
    "key": false,
    "type": "GE",
    "speaker": "kid",
    "tests": "καμία",
    "say": "«Έχετε σοκολάτα;» — «Όχι, δεν έχουμε καμία σοκολάτα.»",
    "options": [
     "Do you have chocolate? — No, we don't have any chocolate.",
     "Do you have chocolate? — No, we have only one chocolate.",
     "Do you want chocolate? — No, we don't want any chocolate.",
     "Do you have chocolate? — No, we don't have any cheese pie."
    ],
    "keyword": {
     "cue": "any (the word before σοκολάτα in the answer)",
     "answers": [
      "καμία"
     ]
    },
    "change": ""
   },
   {
    "id": "3.2-12",
    "key": false,
    "type": "EG",
    "speaker": "kostas",
    "tests": "vocative; place adverbs",
    "prompt": "Κώστας asks, Γιάννης answers: “Giannis, where are the cheese pies?” — “They're on the table, next to the bread.”",
    "hint": "(no subject pronoun)",
    "answers": [
     "Γιάννη, πού είναι οι τυρόπιτες; — Είναι πάνω στο τραπέζι, δίπλα στο ψωμί.",
     "Γιάννη, πού είναι οι τυρόπιτες; — Είναι επάνω στο τραπέζι, δίπλα στο ψωμί.",
     "Γιάννη, πού είναι οι τυρόπιτες; — Είναι στο τραπέζι, δίπλα στο ψωμί."
    ],
    "change": "Spelled out (ε)πάνω as variants and also accept plain στο τραπέζι, which is the most natural 'on the table'."
   },
   {
    "id": "3.2-13",
    "key": false,
    "type": "FILL",
    "tests": "jobs m./f.",
    "prompt": "Who does what in the family? Fill in the jobs.",
    "sentence": "Ο θείος Κώστας είναι {1}, η θεία Βούλα είναι {2} και ο Γιάννης σήμερα είναι {3}.",
    "gaps": [
     {
      "cue": "a baker (no article)",
      "answers": [
       "φούρναρης"
      ]
     },
     {
      "cue": "a cook (fem., no article)",
      "answers": [
       "μαγείρισσα"
      ]
     },
     {
      "cue": "a cashier (no article)",
      "answers": [
       "ταμίας"
      ]
     }
    ],
    "change": "Added '(no article)' to the cues so the answer is unique."
   },
   {
    "id": "3.2-14",
    "key": false,
    "type": "ORDER",
    "tests": "αρέσουν + nom. pl.",
    "prompt": "Γιάννης tells Κώστας what he likes. Put the words in order.",
    "hint": "(two words are extra)",
    "tiles": [
     "αρέσουν",
     "Μου",
     "οι",
     "τυρόπιτες",
     "θείου",
     "του",
     "μου",
     "αρέσει",
     "τις"
    ],
    "answers": [
     "Μου αρέσουν οι τυρόπιτες του θείου μου.",
     "Οι τυρόπιτες του θείου μου μου αρέσουν."
    ],
    "change": "Added the other correct word order."
   },
   {
    "id": "3.2-15",
    "key": true,
    "type": "EG",
    "speaker": "sofia",
    "tests": "future of έχω; polite goodbye",
    "prompt": "Thank you very much! Goodbye! Tomorrow we will have bread and cheese pies again.",
    "hint": "(speak for the bakery: 'we'; polite goodbye)",
    "answers": [
     "Ευχαριστούμε πολύ! Αντίο σας! Αύριο θα έχουμε πάλι ψωμί και τυρόπιτες.",
     "Ευχαριστούμε πολύ! Γεια σας! Αύριο θα έχουμε πάλι ψωμί και τυρόπιτες.",
     "Ευχαριστούμε πολύ! Αντίο σας! Αύριο θα έχουμε ξανά ψωμί και τυρόπιτες.",
     "Ευχαριστούμε πολύ! Γεια σας! Αύριο θα έχουμε ξανά ψωμί και τυρόπιτες."
    ],
    "change": "Added a hint for 'we'/polite and the Γεια σας and ξανά variants."
   }
  ],
  "outcomes": {
   "A": {
    "text": "The till balances to the cent. Κώστας gives Γιάννης a tip and tells everyone about it.",
    "caption": "To the cent!",
    "effects": [
     {
      "add": "euros",
      "by": 30
     },
     {
      "add": "village_rep",
      "by": 1
     }
    ]
   },
   "B": {
    "text": "Wrong change twice; Κώστας laughs and covers it.",
    "caption": "Κώστας covers the till",
    "effects": [
     {
      "add": "euros",
      "by": -10
     }
    ]
   },
   "C": {
    "text": "κυρία Σοφία leaves with thirty cheese pies instead of three, and tells the whole village the American can't count.",
    "caption": "Thirty cheese pies, coming up",
    "effects": [
     {
      "add": "euros",
      "by": -40
     },
     {
      "add": "village_rep",
      "by": -2
     }
    ]
   }
  }
 },
 {
  "id": "3.3",
  "chapter": 3,
  "title": "Το τραπέζι της Κυριακής",
  "subtitle": "Sunday lunch interrogation",
  "recovery": false,
  "bg": "3.3",
  "situation": "Twenty relatives at θεία Βούλα's table. Everyone asks Γιάννης questions at once, and κυρία Σοφία listens for gossip. One wrong word about marriage and the whole village will hear it.",
  "narration": [
   {
    "text": "Sunday lunch: twenty relatives around θεία Βούλα's table."
   },
   {
    "who": "voula",
    "greek": "«Φάτε, φάτε!»",
    "gloss": "Eat, eat!"
   },
   {
    "text": "Dad has had three glasses of wine and is making toasts."
   },
   {
    "text": "Everyone asks Γιάννης questions at once, and κυρία Σοφία listens for gossip. One wrong word about marriage and the whole village will hear it."
   }
  ],
  "cast": {
   "left": "voula",
   "right": "giannis"
  },
  "onStart": [
   {
    "add": "battery",
    "by": -15
   }
  ],
  "items": [
   {
    "id": "3.3-01",
    "key": false,
    "type": "GE",
    "speaker": "voula",
    "tests": "υπάρχουν + pl.",
    "say": "«Υπάρχουν τρεις σαλάτες, δύο πίτες και ένα αρνί!»",
    "options": [
     "There are three salads, two pies and a lamb!",
     "There are two salads, three pies and a lamb!",
     "There are three salads, two pies and a fish!",
     "There were three salads, two pies and a lamb!"
    ],
    "keyword": {
     "cue": "there are (as she said it)",
     "answers": [
      "υπάρχουν"
     ]
    },
    "change": ""
   },
   {
    "id": "3.3-02",
    "key": false,
    "type": "FILL",
    "speaker": "voula",
    "tests": "αρέσει/αρέσουν + nom.",
    "prompt": "Tell Βούλα what you like and what you don't.",
    "sentence": "Μου {1} πολύ {2}, αλλά δε μου {3} {4}.",
    "gaps": [
     {
      "cue": "like",
      "answers": [
       "αρέσουν"
      ]
     },
     {
      "cue": "the salads",
      "answers": [
       "οι σαλάτες"
      ]
     },
     {
      "cue": "like",
      "answers": [
       "αρέσει"
      ]
     },
     {
      "cue": "the lamb",
      "answers": [
       "το αρνί"
      ]
     }
    ],
    "change": "Replaced the Greek hints [αρέσει] with the English cue 'like'."
   },
   {
    "id": "3.3-03",
    "key": false,
    "type": "GE",
    "speaker": "kostas",
    "tests": "future είμαι",
    "say": "«Τι σπουδάζεις, Γιάννη; Θα είσαι γιατρός σαν τη Μαρία;»",
    "options": [
     "What do you study, Giannis? Will you be a doctor like Maria?",
     "What do you study, Giannis? Are you a doctor like Maria?",
     "What do you study, Giannis? Will you be a teacher like Maria?",
     "Where do you study, Giannis? Will you be a doctor like Maria?"
    ],
    "keyword": {
     "cue": "will you be (as he said it)",
     "answers": [
      "θα είσαι"
     ]
    },
    "change": ""
   },
   {
    "id": "3.3-04",
    "key": true,
    "type": "REPLY",
    "speaker": "kostas",
    "tests": "σπουδάζω; future",
    "say": "«Τι σπουδάζεις, Γιάννη;»",
    "sayGloss": "What do you study, Giannis?",
    "prompt": "Say: No, I study literature. I will be a teacher.",
    "hint": "(no subject pronoun)",
    "answers": [
     "Όχι, σπουδάζω φιλολογία. Θα είμαι δάσκαλος.",
     "Όχι, σπουδάζω φιλολογία. Θα είμαι καθηγητής."
    ],
    "change": "Spelled out δάσκαλος / καθηγητής as two full answers; added a hint."
   },
   {
    "id": "3.3-05",
    "key": false,
    "type": "GE",
    "speaker": "sofia",
    "tests": "adjective agreement",
    "say": "«Και η Ελένη; Είναι αρραβωνιασμένη;»",
    "options": [
     "And Eleni? Is she engaged?",
     "And Eleni? Is she married?",
     "And Eleni? Is she single?",
     "And Eleni? Is she your girlfriend?"
    ],
    "keyword": {
     "cue": "engaged (as she said it)",
     "answers": [
      "αρραβωνιασμένη"
     ]
    },
    "change": ""
   },
   {
    "id": "3.3-06",
    "key": false,
    "type": "REPLY",
    "speaker": "sofia",
    "tests": "jobs fem.",
    "say": "«Και η Ελένη; Είναι αρραβωνιασμένη;»",
    "sayGloss": "And Eleni? Is she engaged?",
    "prompt": "Say, horrified: No! She's sixteen! She's a pupil.",
    "hint": "(no subject pronoun; age as a word)",
    "answers": [
     "Όχι! Είναι δεκαέξι! Είναι μαθήτρια.",
     "Όχι! Είναι δεκαέξι χρονών! Είναι μαθήτρια.",
     "Όχι! Είναι δεκαέξι χρόνων! Είναι μαθήτρια."
    ],
    "change": "Spelled out the optional (χρονών) as full variants, plus χρόνων."
   },
   {
    "id": "3.3-07",
    "key": true,
    "type": "EG",
    "speaker": "sofia",
    "tests": "negation; marital status, masc.",
    "prompt": "Σοφία asks you. Say: I'm not engaged and I'm not married. I'm single!",
    "hint": "(no subject pronoun)",
    "answers": [
     "Δεν είμαι αρραβωνιασμένος και δεν είμαι παντρεμένος. Είμαι ελεύθερος!",
     "Δεν είμαι αρραβωνιασμένος και δεν είμαι παντρεμένος. Είμαι ανύπαντρος!"
    ],
    "change": "Added a hint and the ανύπαντρος variant."
   },
   {
    "id": "3.3-08",
    "key": false,
    "type": "CHOICE",
    "tests": "mixed couple → masc. pl.",
    "prompt": "Ο Νίκος και η Άννα είναι ____.",
    "options": [
     "αρραβωνιασμένοι",
     "αρραβωνιασμένος",
     "αρραβωνιασμένες",
     "αρραβωνιασμένα"
    ],
    "change": "Added a neuter-plural distractor."
   },
   {
    "id": "3.3-09",
    "key": false,
    "type": "FILL",
    "tests": "neuter pl. + verb",
    "prompt": "Βούλα points down the table.",
    "sentence": "«{1} σου {2} εδώ: ο Νίκος και η Μαρία.»",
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
    "change": "Replaced the Greek hints with English cues; added the ξαδέλφια spelling."
   },
   {
    "id": "3.3-10",
    "key": false,
    "type": "EG",
    "speaker": "mom",
    "tests": "λέω ότι; λατρεύω + acc.",
    "prompt": "Mom speaks only English. Translate for the table: “My mother says that she loves the village and the food!”",
    "hint": "('loves' = adores; no subject pronoun)",
    "answers": [
     "Η μητέρα μου λέει ότι λατρεύει το χωριό και το φαγητό!",
     "Η μητέρα μου λέει πως λατρεύει το χωριό και το φαγητό!",
     "Η μαμά μου λέει ότι λατρεύει το χωριό και το φαγητό!",
     "Η μαμά μου λέει πως λατρεύει το χωριό και το φαγητό!"
    ],
    "change": "Clarified who translates for whom; hint narrows 'loves' to λατρεύω; added μαμά and πως variants."
   },
   {
    "id": "3.3-11",
    "key": false,
    "type": "FILL",
    "speaker": "pappous",
    "tests": "ξέρω + acc.",
    "prompt": "Grandpa has an idea.",
    "sentence": "Παππούς: «Εγώ {1} {2} στη Σπάρτη για σένα!»",
    "gaps": [
     {
      "cue": "know",
      "answers": [
       "ξέρω"
      ]
     },
     {
      "cue": "a girl",
      "answers": [
       "μια κοπέλα",
       "μία κοπέλα"
      ]
     }
    ],
    "change": "Replaced the Greek hint [ξέρω] with 'know'; added the μία variant."
   },
   {
    "id": "3.3-12",
    "key": false,
    "type": "GE",
    "speaker": "pappous",
    "tests": "λένε; common-gender job",
    "say": "«Τη λένε Κατερίνα. Είναι φαρμακοποιός και μιλάει αγγλικά!»",
    "options": [
     "Her name is Katerina. She's a pharmacist and she speaks English!",
     "Her name is Katerina. She's a doctor and she speaks English!",
     "Her name is Katerina. She's a pharmacist and she speaks German!",
     "Her name is Katerina. She's a pharmacist and she teaches English!"
    ],
    "keyword": {
     "cue": "pharmacist (as he said it)",
     "answers": [
      "φαρμακοποιός"
     ]
    },
    "change": ""
   },
   {
    "id": "3.3-13",
    "key": false,
    "type": "FIX",
    "frame": "note",
    "from": "Dad's toast",
    "speaker": "dad",
    "tests": "λατρεύω + acc.",
    "text": "Λατρεύω η θεία Βούλα και το φαγητό της!",
    "errors": 1,
    "prompt": "Dad wrote his toast on a napkin. Fix it before he stands up.",
    "answers": [
     "Λατρεύω τη θεία Βούλα και το φαγητό της!"
    ],
    "change": "Framed as a note on a napkin."
   },
   {
    "id": "3.3-14",
    "key": false,
    "type": "EG",
    "tests": "ποια + neuter pl.; στη Ρόδο",
    "prompt": "Which cousins will be in Rhodes?",
    "hint": "(cousins as a mixed group)",
    "answers": [
     "Ποια ξαδέρφια θα είναι στη Ρόδο;",
     "Ποια ξαδέλφια θα είναι στη Ρόδο;"
    ],
    "change": "Added a hint to rule out the masculine plural; added the ξαδέλφια spelling."
   },
   {
    "id": "3.3-15",
    "key": false,
    "type": "GE",
    "speaker": "kostas",
    "tests": "clitic σε",
    "say": "«Ο Άρης και η Δάφνη, τα παιδιά του θείου Μιχάλη. Σε περιμένουν!»",
    "options": [
     "Aris and Dafni, uncle Michalis's children. They're waiting for you!",
     "Aris and Dafni, uncle Michalis's children. They're waiting for us!",
     "Aris and Dafni, uncle Michalis's friends. They're waiting for you!",
     "Aris and Dafni, uncle Michalis's children. They know you!"
    ],
    "keyword": {
     "cue": "they're waiting for (as he said it)",
     "answers": [
      "περιμένουν"
     ]
    },
    "change": ""
   },
   {
    "id": "3.3-16",
    "key": false,
    "type": "RECALL",
    "tests": "story vocabulary",
    "prompt": "Name it in Greek, with its article.",
    "parts": [
     {
      "cue": "lamb",
      "answers": [
       "το αρνί"
      ]
     },
     {
      "cue": "salad",
      "answers": [
       "η σαλάτα"
      ]
     },
     {
      "cue": "pie",
      "answers": [
       "η πίτα"
      ]
     },
     {
      "cue": "wedding",
      "answers": [
       "ο γάμος"
      ]
     },
     {
      "cue": "engagement",
      "answers": [
       "ο αρραβώνας"
      ]
     }
    ],
    "change": "Split into 5 parts."
   }
  ],
  "outcomes": {
   "A": {
    "text": "The table is charmed: the American cousin speaks Greek!",
    "caption": "The American speaks Greek!",
    "effects": [
     {
      "add": "village_rep",
      "by": 2
     }
    ]
   },
   "B": {
    "text": "Grandpa and Σοφία arrange a “coffee” with Κατερίνα the pharmacist for Tuesday. Ελένη finds this hilarious.",
    "caption": "Just a coffee, Tuesday",
    "effects": [
     {
      "add": "mood",
      "by": 1
     },
     {
      "add": "village_rep",
      "by": 1
     }
    ]
   },
   "C": {
    "text": "Σοφία hears only «αρραβωνιασμένος». By evening the whole village is congratulating Γιάννης on his engagement.",
    "caption": "Congratulations… on what?",
    "effects": [
     {
      "set": "rumor_engaged",
      "to": true
     }
    ],
    "next": "R3.3"
   }
  }
 },
 {
  "id": "3.4",
  "chapter": 3,
  "title": "Πού είναι ο Αζόρ;",
  "subtitle": "the dog runs off",
  "recovery": false,
  "bg": "3.4",
  "situation": "After lunch, Αζόρ steals what's left of the lamb and runs off. Grandpa is distraught. Γιάννης searches the village asking everyone; Ελένη's phone has no battery for the flashlight.",
  "narration": [
   {
    "text": "After lunch, Αζόρ steals what's left of the lamb and runs off."
   },
   {
    "who": "pappous",
    "text": "Grandpa runs out of the kitchen, shouting about Αζόρ and the lamb."
   },
   {
    "text": "Γιάννης searches the village, asking everyone. Ελένη's phone has no battery for the flashlight."
   }
  ],
  "cast": {
   "left": "pappous",
   "right": "giannis"
  },
  "onStart": [
   {
    "add": "battery",
    "by": -15
   }
  ],
  "items": [
   {
    "id": "3.4-01",
    "key": false,
    "type": "GE",
    "speaker": "pappous",
    "tests": "με + acc.",
    "say": "«Ο Αζόρ έφυγε με το αρνί!»",
    "options": [
     "Azor ran off with the lamb!",
     "Azor ran off with the bread!",
     "Azor ran off without the lamb!",
     "Azor is sleeping with the lamb!"
    ],
    "keyword": {
     "cue": "the lamb (as he said it, with article)",
     "answers": [
      "το αρνί"
     ]
    },
    "change": "This line is no longer glossed in the narration, so the item isn't given away."
   },
   {
    "id": "3.4-02",
    "key": true,
    "type": "EG",
    "tests": "κανείς; ψάχνω + acc.; λένε",
    "prompt": "(at the café) Excuse me, is anyone here? We're looking for a dog. His name is Azor.",
    "hint": "(his name: say 'they call him …')",
    "answers": [
     "Συγγνώμη, είναι κανείς εδώ; Ψάχνουμε έναν σκύλο. Τον λένε Αζόρ.",
     "Συγγνώμη, υπάρχει κανείς εδώ; Ψάχνουμε έναν σκύλο. Τον λένε Αζόρ.",
     "Συγγνώμη, είναι κανένας εδώ; Ψάχνουμε έναν σκύλο. Τον λένε Αζόρ.",
     "Συγγνώμη, υπάρχει κανένας εδώ; Ψάχνουμε έναν σκύλο. Τον λένε Αζόρ."
    ],
    "change": "Spelled out είναι/υπάρχει as full answers; added κανένας; hint for the name structure."
   },
   {
    "id": "3.4-03",
    "key": false,
    "type": "GE",
    "tests": "ποιον; clitic τον",
    "say": "«Ποιον σκύλο; Τον Αζόρ; Τον ξέρω! Είναι πίσω από την εκκλησία.»",
    "options": [
     "Which dog? Azor? I know him! He's behind the church.",
     "Which dog? Azor? I know him! He's in front of the church.",
     "Whose dog? Azor? I know him! He's behind the church.",
     "Which dog? Azor? I don't know him! He's behind the church."
    ],
    "keyword": {
     "cue": "I know him (as he said it)",
     "answers": [
      "τον ξέρω"
     ]
    },
    "change": ""
   },
   {
    "id": "3.4-04",
    "key": false,
    "type": "FILL",
    "tests": "place adverb; nom. after είναι",
    "prompt": "Γιάννης runs to the church.",
    "sentence": "Δεν είναι κανείς {1}· είναι μόνο {2}.",
    "gaps": [
     {
      "cue": "behind the church",
      "answers": [
       "πίσω από την εκκλησία"
      ]
     },
     {
      "cue": "the priest",
      "answers": [
       "ο παπάς"
      ]
     }
    ],
    "change": ""
   },
   {
    "id": "3.4-05",
    "key": false,
    "type": "GE",
    "speaker": "priest",
    "tests": "μέσα / κοντά + σε",
    "say": "«Ήταν εδώ, μέσα στην αυλή, αλλά τώρα είναι κοντά στο χωράφι του Κώστα.»",
    "options": [
     "He was here, inside the yard, but now he's near Kostas's field.",
     "He was here, outside the yard, but now he's near Kostas's field.",
     "He was here, inside the yard, but now he's in Kostas's field.",
     "He was here, inside the church, but now he's near Kostas's bakery."
    ],
    "keyword": {
     "cue": "field (no article)",
     "answers": [
      "χωράφι"
     ]
    },
    "change": ""
   },
   {
    "id": "3.4-06",
    "key": false,
    "type": "CHOICE",
    "tests": "κοντά + σε",
    "prompt": "κοντά ____ χωράφι",
    "options": [
     "στο",
     "από το",
     "το"
    ],
    "change": ""
   },
   {
    "id": "3.4-07",
    "key": false,
    "type": "FILL",
    "speaker": "eleni",
    "tests": "negation; acc. name",
    "prompt": "Ελένη can't help.",
    "sentence": "Ελένη: «Το κινητό μου {1} μπαταρία! Δε {2} {3}!»",
    "gaps": [
     {
      "cue": "doesn't have",
      "answers": [
       "δεν έχει"
      ]
     },
     {
      "cue": "I see",
      "answers": [
       "βλέπω"
      ]
     },
     {
      "cue": "Azor (with article)",
      "answers": [
       "τον Αζόρ"
      ]
     }
    ],
    "change": "Replaced the Greek hint [βλέπω] with 'I see'."
   },
   {
    "id": "3.4-08",
    "key": false,
    "type": "EG",
    "tests": "κάτω από",
    "prompt": "Azor! Where are you? Are you under the olive tree?",
    "answers": [
     "Αζόρ! Πού είσαι; Είσαι κάτω από την ελιά;"
    ],
    "change": ""
   },
   {
    "id": "3.4-09",
    "key": false,
    "type": "GE",
    "speaker": "kid",
    "tests": "πάνω σε",
    "say": "«Ένας σκύλος είναι πάνω στο αυτοκίνητο του κυρίου Στέλιου!»",
    "options": [
     "A dog is on top of Mr Stelios's car!",
     "A dog is under Mr Stelios's car!",
     "A dog is inside Mr Stelios's car!",
     "A dog is on top of Mr Stelios's house!"
    ],
    "keyword": {
     "cue": "car (no article)",
     "answers": [
      "αυτοκίνητο"
     ]
    },
    "change": ""
   },
   {
    "id": "3.4-10",
    "key": false,
    "type": "FIX",
    "frame": "phone",
    "from": "Dad → family",
    "speaker": "dad",
    "tests": "ανάμεσα σε … και σε",
    "text": "Ο Αζόρ είναι ανάμεσα το φούρνο και η εκκλησία!",
    "errors": 3,
    "prompt": "Dad texts the family where he saw Αζόρ. Fix his message.",
    "answers": [
     "Ο Αζόρ είναι ανάμεσα στον φούρνο και στην εκκλησία!",
     "Ο Αζόρ είναι ανάμεσα στον φούρνο και την εκκλησία!"
    ],
    "change": "Framed as a text; also accept «και την εκκλησία», which is correct Greek."
   },
   {
    "id": "3.4-11",
    "key": false,
    "type": "FILL",
    "tests": "plural subject/object",
    "prompt": "Αζόρ isn't the only dog in Βασαράς.",
    "sentence": "{1} {2} {3} στην πλατεία.",
    "gaps": [
     {
      "cue": "The children (with article)",
      "answers": [
       "Τα παιδιά"
      ]
     },
     {
      "cue": "see",
      "answers": [
       "βλέπουν"
      ]
     },
     {
      "cue": "the dogs (with article)",
      "answers": [
       "τους σκύλους"
      ]
     }
    ],
    "change": "Replaced the Greek hint [βλέπω] with 'see'."
   },
   {
    "id": "3.4-12",
    "key": false,
    "type": "FILL",
    "tests": "ποιον + object",
    "prompt": "A woman in the square asks Γιάννης.",
    "sentence": "«{1} σκύλο ψάχνετε;»",
    "gaps": [
     {
      "cue": "Which",
      "answers": [
       "Ποιον"
      ]
     }
    ],
    "change": "CHOICE turned into a typed FILL (one CHOICE per scene)."
   },
   {
    "id": "3.4-13",
    "key": false,
    "type": "EG",
    "tests": "μπροστά σε/από",
    "prompt": "We can see him! He's in the square, in front of the coffee shop, with the lamb.",
    "hint": "(no subject pronoun)",
    "answers": [
     "Τον βλέπουμε! Είναι στην πλατεία, μπροστά στο καφενείο, με το αρνί.",
     "Τον βλέπουμε! Είναι στην πλατεία, μπροστά από το καφενείο, με το αρνί."
    ],
    "change": "'We found him' (τον βρήκαμε, past tense outside Steps 1–9, given only as a Greek hint) became 'We can see him' (τον βλέπουμε)."
   }
  ],
  "outcomes": {
   "A": {
    "text": "Azor is found in ten minutes, happily asleep in front of the café.",
    "caption": "Found, asleep, full of lamb",
    "effects": [
     {
      "set": "azor_found",
      "to": true
     },
     {
      "add": "village_rep",
      "by": 1
     }
    ]
   },
   "B": {
    "text": "Found at midnight in Kostas's field, lamb gone.",
    "caption": "The lamb did not survive",
    "effects": [
     {
      "add": "mood",
      "by": -1
     }
    ]
   },
   "C": {
    "text": "No Azor anywhere.",
    "caption": "Αζόρ has vanished",
    "effects": [
     {
      "set": "azor_found",
      "to": false
     }
    ],
    "next": "R3.4"
   }
  }
 },
 {
  "id": "R3.3",
  "chapter": 3,
  "title": "Η φήμη",
  "subtitle": "from 3.3 C",
  "recovery": true,
  "from": "3.3",
  "bg": "R3.3",
  "situation": "The village believes Γιάννης is engaged. He has to set the record straight with the priest, κυρία Σοφία and grandpa.",
  "narration": [
   {
    "text": "The next morning, everyone in Βασαράς is congratulating Γιάννης on his engagement."
   },
   {
    "text": "He has to set the record straight with the priest, κυρία Σοφία and grandpa, before it's too late."
   }
  ],
  "cast": {
   "left": "priest",
   "right": "giannis"
  },
  "onStart": [
   {
    "add": "battery",
    "by": -15
   }
  ],
  "items": [
   {
    "id": "R3.3-01",
    "key": false,
    "type": "GE",
    "speaker": "priest",
    "tests": "πότε",
    "say": "«Συγχαρητήρια, Γιάννη! Πότε είναι ο γάμος;»",
    "options": [
     "Congratulations, Giannis! When is the wedding?",
     "Congratulations, Giannis! Where is the wedding?",
     "Congratulations, Giannis! When is the engagement party?",
     "Congratulations, Giannis! Is the wedding today?"
    ],
    "keyword": {
     "cue": "the wedding (as he said it, with article)",
     "answers": [
      "ο γάμος"
     ]
    },
    "change": ""
   },
   {
    "id": "R3.3-02",
    "key": true,
    "type": "EG",
    "speaker": "priest",
    "tests": "υπάρχει + nom.; agreement",
    "prompt": "Father, there is no wedding! I'm not engaged; Nikos is engaged!",
    "hint": "(address the priest; no subject pronoun)",
    "answers": [
     "Πάτερ, δεν υπάρχει γάμος! Δεν είμαι αρραβωνιασμένος· ο Νίκος είναι αρραβωνιασμένος!"
    ],
    "change": "Added a hint for the address form and no pronoun."
   },
   {
    "id": "R3.3-03",
    "key": false,
    "type": "FILL",
    "tests": "agreement m. pl. / m. sg.",
    "prompt": "Γιάννης explains it again, slowly.",
    "sentence": "«Ο Νίκος και η Άννα είναι {1}· εγώ είμαι {2}.»",
    "gaps": [
     {
      "cue": "engaged",
      "answers": [
       "αρραβωνιασμένοι"
      ]
     },
     {
      "cue": "single",
      "answers": [
       "ελεύθερος",
       "ανύπαντρος"
      ]
     }
    ],
    "change": "Added the ανύπαντρος variant."
   },
   {
    "id": "R3.3-04",
    "key": false,
    "type": "CHOICE",
    "speaker": "sofia",
    "tests": "nom. answer to ποιος",
    "prompt": "«Ποιος είναι αρραβωνιασμένος;» — «____ Νίκος!»",
    "options": [
     "Ο",
     "Τον",
     "Το"
    ],
    "change": ""
   },
   {
    "id": "R3.3-05",
    "key": false,
    "type": "GE",
    "speaker": "sofia",
    "tests": "acc. list",
    "say": "«Α! Τον Νίκο! Εγώ ξέρω την Άννα, τη μητέρα της, τον πατέρα της…»",
    "options": [
     "Ah! Nikos! I know Anna, her mother, her father…",
     "Ah! Nikos! I know Anna, his mother, his father…",
     "Ah! Nikos! I know Anna, her sister, her father…",
     "Ah! Nikos! I don't know Anna, her mother, her father…"
    ],
    "keyword": {
     "cue": "her mother (as she said it, with article)",
     "answers": [
      "τη μητέρα της"
     ]
    },
    "change": ""
   },
   {
    "id": "R3.3-06",
    "key": false,
    "type": "FILL",
    "speaker": "sofia",
    "tests": "σε + acc. ×2",
    "prompt": "Ask κυρία Σοφία to spread the truth this time. (πείτε το = tell it, polite)",
    "sentence": "«Κυρία Σοφία, παρακαλώ, πείτε το {1} και {2}!»",
    "gaps": [
     {
      "cue": "to the priest",
      "answers": [
       "στον παπά"
      ]
     },
     {
      "cue": "to grandpa",
      "answers": [
       "στον παππού"
      ]
     }
    ],
    "change": "E→G became FILL: πείτε το (imperative, outside Steps 1–9) was only a Greek hint, so it stays in the sentence and the gaps test σε + acc."
   },
   {
    "id": "R3.3-07",
    "key": false,
    "type": "FIX",
    "frame": "note",
    "from": "Grandpa",
    "speaker": "pappous",
    "tests": "agreement; nationality fem.",
    "text": "Ο εγγονός μου είναι αρραβωνιασμένη με μια Αμερικανός!",
    "errors": 2,
    "prompt": "Grandpa has pinned a note at the café (εγγονός = grandson). Fix it.",
    "answers": [
     "Ο εγγονός μου είναι αρραβωνιασμένος με μια Αμερικανίδα!",
     "Ο εγγονός μου είναι αρραβωνιασμένος με μία Αμερικανίδα!"
    ],
    "change": "Framed as a note at the café; added the μία variant."
   }
  ],
  "results": {
   "pass": {
    "text": "The record is straight: Νίκος is the one who's engaged. The village laughs it off.",
    "caption": "Not engaged. Really.",
    "effects": [
     {
      "set": "rumor_engaged",
      "to": false
     },
     {
      "add": "village_rep",
      "by": 1
     }
    ]
   },
   "fail": {
    "text": "The rumor stands. Half the village still congratulates Γιάννης on his engagement.",
    "caption": "Congratulations anyway!",
    "effects": []
   }
  }
 },
 {
  "id": "R3.4",
  "chapter": 3,
  "title": "Ο Αζόρ τη νύχτα",
  "subtitle": "from 3.4 C",
  "recovery": true,
  "from": "3.4",
  "bg": "R3.4",
  "situation": "Midnight search with a flashlight, since Ελένη's phone is dead.",
  "narration": [
   {
    "text": "Midnight. Γιάννης and grandpa search the village for Αζόρ."
   },
   {
    "text": "Ελένη's phone is dead, so it's grandpa's old flashlight or nothing."
   }
  ],
  "cast": {
   "left": "pappous",
   "right": "giannis"
  },
  "onStart": [
   {
    "add": "battery",
    "by": -15
   }
  ],
  "items": [
   {
    "id": "R3.4-01",
    "key": false,
    "type": "GE",
    "speaker": "pappous",
    "tests": "negation + τίποτα",
    "say": "«Είναι νύχτα. Δε βλέπω τίποτα!»",
    "options": [
     "It's night. I can't see anything!",
     "It's night. I can't hear anything!",
     "It's night. I can see everything!",
     "It's late. I can't see anything!"
    ],
    "keyword": {
     "cue": "anything (as he said it)",
     "answers": [
      "τίποτα"
     ]
    },
    "change": ""
   },
   {
    "id": "R3.4-02",
    "key": true,
    "type": "EG",
    "tests": "κανείς; ψάχνω + acc.",
    "prompt": "Is there anyone in the field? We're looking for Azor!",
    "answers": [
     "Υπάρχει κανείς στο χωράφι; Ψάχνουμε τον Αζόρ!",
     "Υπάρχει κανένας στο χωράφι; Ψάχνουμε τον Αζόρ!",
     "Είναι κανείς στο χωράφι; Ψάχνουμε τον Αζόρ!",
     "Είναι κανένας στο χωράφι; Ψάχνουμε τον Αζόρ!"
    ],
    "change": "Added κανένας and είναι variants (as accepted in 3.4-02)."
   },
   {
    "id": "R3.4-03",
    "key": false,
    "type": "FILL",
    "tests": "σε + article",
    "prompt": "Where isn't Αζόρ? (ούτε = nor)",
    "sentence": "«Ο Αζόρ δεν είναι {1}, ούτε {2}.»",
    "gaps": [
     {
      "cue": "in the house",
      "answers": [
       "στο σπίτι"
      ]
     },
     {
      "cue": "in the church",
      "answers": [
       "στην εκκλησία"
      ]
     }
    ],
    "change": ""
   },
   {
    "id": "R3.4-04",
    "key": false,
    "type": "CHOICE",
    "tests": "indefinite acc. masc.",
    "prompt": "«Ακούω ____ σκύλο πίσω από τα δέντρα!»",
    "options": [
     "έναν",
     "ένας",
     "ένα"
    ],
    "change": ""
   },
   {
    "id": "R3.4-05",
    "key": false,
    "type": "GE",
    "speaker": "kid",
    "tests": "place adverbs",
    "prompt": "A child runs up. (κοιμάται = is sleeping)",
    "say": "«Ο Αζόρ κοιμάται κάτω από την ελιά, δίπλα στον φούρνο!»",
    "options": [
     "Azor is sleeping under the olive tree, next to the bakery!",
     "Azor is sleeping on top of the olive tree, next to the bakery!",
     "Azor is sleeping under the olive tree, behind the bakery!",
     "Azor is sleeping under the car, next to the bakery!"
    ],
    "keyword": {
     "cue": "is sleeping (as the child said it)",
     "answers": [
      "κοιμάται"
     ]
    },
    "change": ""
   },
   {
    "id": "R3.4-06",
    "key": false,
    "type": "EG",
    "speaker": "pappous",
    "tests": "vocative; κάτω από",
    "prompt": "Grandpa, Azor is here! He's sleeping under the olive tree.",
    "hint": "(no subject pronoun)",
    "answers": [
     "Παππού, ο Αζόρ είναι εδώ! Κοιμάται κάτω από την ελιά."
    ],
    "change": "Added a hint to rule out the subject pronoun."
   }
  ],
  "results": {
   "pass": {
    "text": "Αζόρ is found asleep under the olive tree. Grandpa carries him home.",
    "caption": "Αζόρ is home",
    "effects": [
     {
      "set": "azor_found",
      "to": true
     }
    ]
   },
   "fail": {
    "text": "No Αζόρ anywhere. Grandpa says he always turns up somewhere.",
    "caption": "Αζόρ is out there somewhere",
    "effects": [
     {
      "set": "azor_found",
      "to": false
     }
    ]
   }
  }
 }
];
