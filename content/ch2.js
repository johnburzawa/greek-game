window.CONTENT = window.CONTENT || {};
window.CONTENT["ch2"] = [
 {
  "id": "2.1",
  "chapter": 2,
  "title": "Στο ΚΤΕΛ",
  "subtitle": "bus tickets",
  "recovery": false,
  "bg": "2.1",
  "situation": "The intercity bus station in Athens. The ticket seller is in a hurry. Dad wanders off to the kiosk to buy a κουλούρι just as the bus is boarding.",
  "narration": [
   {
    "text": "A good night's sleep. Everyone wakes up in a better mood."
   },
   {
    "text": "It's the 12:00 bus, and the station is packed.",
    "when": {
     "flag": "later_bus"
    }
   },
   {
    "text": "The intercity bus station in Athens. The queue moves fast, and the ticket seller moves faster."
   },
   {
    "who": "ticket_seller",
    "greek": "«Επόμενος! Πού πάτε;»",
    "gloss": "Next! Where are you going?"
   },
   {
    "text": "Just as the bus starts boarding, Dad spots the kiosk and its κουλούρια."
   },
   {
    "who": "dad",
    "text": "“I'll be right back!”"
   }
  ],
  "cast": {
   "left": "ticket_seller",
   "right": "giannis"
  },
  "items": [
   {
    "id": "2.1-01",
    "key": false,
    "type": "RECALL",
    "tests": "neuter plural",
    "prompt": "Name it in Greek, with its article.",
    "parts": [
     {
      "cue": "ticket",
      "answers": [
       "το εισιτήριο"
      ]
     },
     {
      "cue": "tickets (plural)",
      "answers": [
       "τα εισιτήρια"
      ]
     }
    ],
    "change": "Split into two parts (singular, plural)."
   },
   {
    "id": "2.1-02",
    "key": true,
    "type": "EG",
    "speaker": "ticket_seller",
    "tests": "τέσσερα + neuter; για + acc.",
    "prompt": "Good morning! I would like four tickets for Sparti, please.",
    "hint": "(polite)",
    "answers": [
     "Καλημέρα! Θα ήθελα τέσσερα εισιτήρια για τη Σπάρτη, παρακαλώ."
    ],
    "change": ""
   },
   {
    "id": "2.1-03",
    "key": false,
    "type": "FILL",
    "speaker": "ticket_seller",
    "tests": "number gender",
    "prompt": "Ask for the tickets. Fill in the gap.",
    "sentence": "Θα ήθελα {1} εισιτήρια.",
    "gaps": [
     {
      "cue": "four (word, not digits)",
      "answers": [
       "τέσσερα"
      ]
     }
    ],
    "change": "CHOICE turned into a typed FILL with an English number cue."
   },
   {
    "id": "2.1-04",
    "key": false,
    "type": "FILL",
    "speaker": "ticket_seller",
    "tests": "number gender",
    "prompt": "The seller asks about luggage. Fill in the gap.",
    "sentence": "Πόσες βαλίτσες έχετε; — {1} βαλίτσες.",
    "gaps": [
     {
      "cue": "three (word, not digits)",
      "answers": [
       "τρεις"
      ]
     }
    ],
    "change": "CHOICE turned into a typed FILL with an English number cue."
   },
   {
    "id": "2.1-05",
    "key": false,
    "type": "GE",
    "speaker": "ticket_seller",
    "tests": "για + acc.",
    "say": "«Για τη Σπάρτη ή για την Πάτρα;»",
    "options": [
     "For Sparti or for Patra?",
     "To Sparti or from Patra?",
     "For Sparti and for Patra?",
     "From Sparti or from Patra?"
    ],
    "keyword": {
     "cue": "for Patra (as she said it, with article)",
     "answers": [
      "για την Πάτρα"
     ]
    },
    "change": "Converted to GE with close distractors and a keyword."
   },
   {
    "id": "2.1-06",
    "key": false,
    "type": "FILL",
    "speaker": "ticket_seller",
    "tests": "plural subject → plural verb",
    "prompt": "The seller adds it up. Fill in the gaps.",
    "sentence": "«Κάθε εισιτήριο κάνει {1} ευρώ. Τα τέσσερα {2} {3} ευρώ.»",
    "gaps": [
     {
      "cue": "22 (word, not digits)",
      "answers": [
       "είκοσι δύο",
       "είκοσι δυο"
      ]
     },
     {
      "cue": "cost (they cost; use the verb 'make' as in prices)",
      "answers": [
       "κάνουν"
      ]
     },
     {
      "cue": "88 (word, not digits)",
      "answers": [
       "ογδόντα οκτώ",
       "ογδόντα οχτώ"
      ]
     }
    ],
    "change": "Greek verb hint replaced by an English cue; number spelling variants (δύο/δυο, οκτώ/οχτώ) listed."
   },
   {
    "id": "2.1-07",
    "key": false,
    "type": "GE",
    "speaker": "ticket_seller",
    "tests": "πίσω από; δίπλα σε + pl.",
    "say": "«Το λεωφορείο είναι εκεί, πίσω από το περίπτερο, δίπλα στα ταξί.»",
    "options": [
     "The bus is there, behind the kiosk, next to the taxis.",
     "The bus is there, in front of the kiosk, next to the taxis.",
     "The bus is there, behind the kiosk, opposite the taxis.",
     "The bus is there, next to the kiosk, behind the taxis."
    ],
    "keyword": {
     "cue": "behind the kiosk (as she said it)",
     "answers": [
      "πίσω από το περίπτερο"
     ]
    },
    "change": "Converted to GE with close distractors and a keyword."
   },
   {
    "id": "2.1-08",
    "key": false,
    "type": "FILL",
    "tests": "fem. acc. plural",
    "prompt": "The driver shouts at you (Βάλτε = put). Fill in the gap.",
    "sentence": "Οδηγός: «Βάλτε {1} κάτω!»",
    "gaps": [
     {
      "cue": "the suitcases (with article)",
      "answers": [
       "τις βαλίτσες"
      ]
     }
    ],
    "change": "Greek noun hint replaced by an English cue."
   },
   {
    "id": "2.1-09",
    "key": true,
    "type": "EG",
    "tests": "subject nom.; σε + article",
    "prompt": "(to the driver) Excuse me, wait! Our father is at the kiosk!",
    "hint": "(polite)",
    "answers": [
     "Συγγνώμη, περιμένετε! Ο πατέρας μας είναι στο περίπτερο!"
    ],
    "change": ""
   },
   {
    "id": "2.1-10",
    "key": false,
    "type": "FIX",
    "frame": "phone",
    "from": "Mom (typed by Γιάννης)",
    "tests": "μέσα + σε",
    "text": "Ο μπαμπάς δεν είναι μέσα το λεωφορείο!",
    "errors": 1,
    "prompt": "Fix Mom's message before it goes out.",
    "answers": [
     "Ο μπαμπάς δεν είναι μέσα στο λεωφορείο!"
    ],
    "change": "Answer written as the full corrected sentence."
   },
   {
    "id": "2.1-11",
    "key": false,
    "type": "GE",
    "tests": "κανέναν = nobody (object)",
    "prompt": "The driver answers.",
    "say": "«Δεν περιμένω κανέναν! Φεύγουμε τώρα!»",
    "options": [
     "I'm not waiting for anyone! We're leaving now!",
     "I'm not waiting for anyone! You're leaving now!",
     "I'm waiting for someone! We're leaving now!",
     "I'm not waiting for anyone! We're leaving tomorrow!"
    ],
    "keyword": {
     "cue": "anyone (as he said it)",
     "answers": [
      "κανέναν"
     ]
    },
    "change": "Converted to GE with close distractors and a keyword."
   },
   {
    "id": "2.1-12",
    "key": false,
    "type": "EG",
    "tests": "day in acc.; future είμαι",
    "prompt": "On Friday we will be in Vassaras.",
    "hint": "(future)",
    "answers": [
     "Την Παρασκευή θα είμαστε στον Βασαρά.",
     "Θα είμαστε στον Βασαρά την Παρασκευή."
    ],
    "change": "Added the day-at-the-end word order as a variant."
   },
   {
    "id": "2.1-13",
    "key": false,
    "type": "GE",
    "tests": "plural subject + verb",
    "prompt": "A sign at the station.",
    "say": "«Τα λεωφορεία για τη Σπάρτη φεύγουν κάθε μέρα από την πλατφόρμα 3.»",
    "options": [
     "Buses for Sparti leave every day from platform 3.",
     "The bus for Sparti leaves every day from platform 3.",
     "Buses for Sparti arrive every day at platform 3.",
     "Buses for Sparti leave every hour from platform 3."
    ],
    "keyword": {
     "cue": "they leave (as on the sign)",
     "answers": [
      "φεύγουν"
     ]
    },
    "change": "Converted to GE with close distractors and a keyword."
   },
   {
    "id": "2.1-14",
    "key": false,
    "type": "FILL",
    "tests": "number gender",
    "prompt": "Tell the driver what you're carrying. Fill in the gaps.",
    "sentence": "«Έχουμε {1} βαλίτσες και {2} κινητά.»",
    "gaps": [
     {
      "cue": "3 (word, not digits)",
      "answers": [
       "τρεις"
      ]
     },
     {
      "cue": "4 (word, not digits)",
      "answers": [
       "τέσσερα"
      ]
     }
    ],
    "change": ""
   }
  ],
  "outcomes": {
   "A": {
    "text": "Four tickets; everyone, Dad included, is on board.",
    "caption": "Four tickets, four Papadopoulos, one bus.",
    "effects": [
     {
      "add": "euros",
      "by": -88
     }
    ]
   },
   "B": {
    "text": "Only three tickets, and Dad is still at the kiosk with his κουλούρι when the bus leaves. He arrives three hours later on the next bus, very proud of himself.",
    "caption": "Dad and his κουλούρι take the scenic route.",
    "effects": [
     {
      "add": "euros",
      "by": -110
     },
     {
      "add": "mood",
      "by": -1
     }
    ]
   },
   "C": {
    "text": "The seller hears «Πάτρα». Four tickets to the wrong city, and they only notice on the motorway.",
    "caption": "Next stop: the wrong city.",
    "effects": [],
    "next": "R2.1"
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
  "id": "2.2",
  "chapter": 2,
  "title": "Το διαμέρισμα",
  "subtitle": "the apartment in Sparti",
  "recovery": false,
  "bg": "2.2",
  "situation": "Cousin Νίκος meets them with the landlady, κυρία Ευτυχία, who talks nonstop. The lift is broken; there are three similar doors on every floor.",
  "narration": [
   {
    "text": "Cousin Νίκος is waiting outside the building with the landlady, κυρία Ευτυχία."
   },
   {
    "who": "eftychia",
    "greek": "«Καλώς ήρθατε, καλώς ήρθατε! Ο Νίκος; Ο Νίκος είναι σαν παιδί μου!»",
    "gloss": "Welcome, welcome! Nikos? Nikos is like my child!"
   },
   {
    "text": "The lift is broken, and every floor has three doors that look exactly the same."
   },
   {
    "text": "Halfway up the stairs, a courier arrives with Ελένη's suitcase!",
    "when": {
     "var": "suitcase",
     "eq": "delayed"
    }
   }
  ],
  "cast": {
   "left": "eftychia",
   "right": "giannis"
  },
  "onStart": [
   {
    "set": "suitcase",
    "to": "with_family",
    "when": {
     "var": "suitcase",
     "eq": "delayed"
    }
   }
  ],
  "items": [
   {
    "id": "2.2-01",
    "key": false,
    "type": "GE",
    "speaker": "eftychia",
    "tests": "ordinal; σε + acc.",
    "say": "«Το διαμέρισμα είναι στον τέταρτο όροφο. Το ασανσέρ δε δουλεύει.»",
    "options": [
     "The apartment is on the fourth floor. The lift doesn't work.",
     "The apartment is on the fifth floor. The lift doesn't work.",
     "The apartment is on the fourth floor. The lift works now.",
     "The apartment is on the fourth floor. The stairs don't work."
    ],
    "keyword": {
     "cue": "on the fourth floor (as she said it)",
     "answers": [
      "στον τέταρτο όροφο"
     ]
    },
    "change": "Converted to GE with close distractors and a keyword."
   },
   {
    "id": "2.2-02",
    "key": false,
    "type": "FILL",
    "speaker": "eftychia",
    "tests": "σε + acc. ordinal",
    "prompt": "Ευτυχία tells you who lives where. Fill in the gaps.",
    "sentence": "Ο Νίκος μένει {1} και μια δικηγόρος {2}.",
    "gaps": [
     {
      "cue": "on the 5th floor (words, not digits)",
      "answers": [
       "στον πέμπτο όροφο",
       "στον πέμπτο"
      ]
     },
     {
      "cue": "on the 3rd (floor)",
      "answers": [
       "στον τρίτο όροφο",
       "στον τρίτο"
      ]
     }
    ],
    "change": "Listed the answers with and without όροφο as separate variants."
   },
   {
    "id": "2.2-03",
    "key": true,
    "type": "EG",
    "speaker": "eftychia",
    "tests": "ποιον after σε; nom. after είναι",
    "prompt": "Which floor is our apartment on? Is it the fourth or the fifth?",
    "answers": [
     "Σε ποιον όροφο είναι το διαμέρισμά μας; Είναι ο τέταρτος ή ο πέμπτος;",
     "Το διαμέρισμά μας σε ποιον όροφο είναι; Είναι ο τέταρτος ή ο πέμπτος;"
    ],
    "change": "Added a word-order variant."
   },
   {
    "id": "2.2-04",
    "key": false,
    "type": "FILL",
    "speaker": "eftychia",
    "tests": "είμαι + nom.",
    "prompt": "Ευτυχία points up the stairs: “It's the fourth.” Fill in the gap.",
    "sentence": "«Είναι {1} τέταρτος.»",
    "gaps": [
     {
      "cue": "the",
      "answers": [
       "ο"
      ]
     }
    ],
    "change": "CHOICE turned into a typed FILL (cue 'the')."
   },
   {
    "id": "2.2-05",
    "key": false,
    "type": "GE",
    "speaker": "eftychia",
    "tests": "αυτό / εκείνο",
    "say": "«Αυτό το κλειδί είναι για την πόρτα· εκείνο είναι για το μπαλκόνι.»",
    "options": [
     "This key is for the door; that one is for the balcony.",
     "That key is for the door; this one is for the balcony.",
     "This key is for the door; that one is for the lift.",
     "These keys are for the door; that one is for the balcony."
    ],
    "keyword": {
     "cue": "that one (as she said it)",
     "answers": [
      "εκείνο"
     ]
    },
    "change": "Converted to GE with close distractors and a keyword."
   },
   {
    "id": "2.2-06",
    "key": false,
    "type": "FILL",
    "speaker": "nikos",
    "tests": "εκείνος acc.",
    "prompt": "Νίκος hands out maps (Πάρε = take). Fill in the gap.",
    "sentence": "Νίκος: «Πάρε {1} τον χάρτη, όχι αυτόν!»",
    "gaps": [
     {
      "cue": "that (not this)",
      "answers": [
       "εκείνον"
      ]
     }
    ],
    "change": "Greek dictionary-form hint replaced by an English cue."
   },
   {
    "id": "2.2-07",
    "key": false,
    "type": "FILL",
    "speaker": "eftychia",
    "tests": "λένε; adjective agreement; με + acc.",
    "prompt": "Ευτυχία has news. Fill in the gaps.",
    "sentence": "Ευτυχία: «Ξέρετε {1}; {2} λένε Άννα και είναι {3} με {4}!»",
    "gaps": [
     {
      "cue": "my daughter (with article)",
      "answers": [
       "την κόρη μου"
      ]
     },
     {
      "cue": "her (object pronoun)",
      "answers": [
       "Τη"
      ]
     },
     {
      "cue": "engaged",
      "answers": [
       "αρραβωνιασμένη"
      ]
     },
     {
      "cue": "Νίκος (with article)",
      "answers": [
       "τον Νίκο"
      ]
     }
    ],
    "change": "Greek hint replaced by English cue; -ν convention applied (Τη λένε, τον Νίκο only)."
   },
   {
    "id": "2.2-08",
    "key": false,
    "type": "GE",
    "speaker": "eftychia",
    "tests": "mixed couple → masc. pl.",
    "say": "«Η Άννα και ο Νίκος είναι αρραβωνιασμένοι.»",
    "options": [
     "Anna and Nikos are engaged.",
     "Anna and Nikos are married.",
     "Anna and Nikos were engaged.",
     "Anna is engaged to Nikos's friend."
    ],
    "keyword": {
     "cue": "engaged (as she said it)",
     "answers": [
      "αρραβωνιασμένοι"
     ]
    },
    "change": "Converted to GE with close distractors and a keyword."
   },
   {
    "id": "2.2-09",
    "key": false,
    "type": "GE",
    "tests": "σε ποιο",
    "when": {
     "var": "suitcase",
     "eq": "delayed"
    },
    "prompt": "The courier at the door.",
    "say": "«Έχω μια βαλίτσα για την κυρία Ελένη Παπαδοπούλου. Σε ποιο διαμέρισμα μένει;»",
    "options": [
     "I have a suitcase for Ms Eleni Papadopoulou. Which apartment does she live in?",
     "I have a suitcase for Ms Eleni Papadopoulou. Which floor does she live on?",
     "I'm looking for a suitcase for Ms Eleni Papadopoulou. Which apartment does she live in?",
     "I have a suitcase from Ms Eleni Papadopoulou. Which apartment does she live in?"
    ],
    "keyword": {
     "cue": "which apartment (as he said it)",
     "answers": [
      "ποιο διαμέρισμα"
     ]
    },
    "change": "Converted to GE with close distractors and a keyword; condition moved to 'when'."
   },
   {
    "id": "2.2-10",
    "key": false,
    "type": "REPLY",
    "tests": "σε + acc. ×2; numbers",
    "when": {
     "var": "suitcase",
     "eq": "delayed"
    },
    "say": "«Σε ποιο διαμέρισμα μένει;»",
    "sayGloss": "Which apartment does she live in?",
    "prompt": "Tell the courier she lives on the fourth floor, in apartment 12.",
    "hint": "(no subject; number as a word)",
    "answers": [
     "Μένει στον τέταρτο όροφο, στο διαμέρισμα δώδεκα.",
     "Μένει στο διαμέρισμα δώδεκα, στον τέταρτο όροφο."
    ],
    "change": "Added a word-order variant; condition moved to 'when'."
   },
   {
    "id": "2.2-11",
    "key": false,
    "type": "RECALL",
    "tests": "story vocabulary",
    "prompt": "Name it in Greek, with its article.",
    "parts": [
     {
      "cue": "door",
      "answers": [
       "η πόρτα"
      ]
     },
     {
      "cue": "key",
      "answers": [
       "το κλειδί"
      ]
     },
     {
      "cue": "keys (plural)",
      "answers": [
       "τα κλειδιά"
      ]
     },
     {
      "cue": "stairs (singular in Greek)",
      "answers": [
       "η σκάλα"
      ]
     },
     {
      "cue": "lift",
      "answers": [
       "το ασανσέρ",
       "ο ανελκυστήρας"
      ]
     }
    ],
    "change": "Split into five parts; 'stairs' marked singular; formal ο ανελκυστήρας also accepted."
   },
   {
    "id": "2.2-12",
    "key": false,
    "type": "FIX",
    "frame": "phone",
    "from": "Ελένη",
    "tests": "σε + masc. acc.",
    "text": "Το διαμέρισμα είναι στο τέταρτο όροφος!",
    "errors": 2,
    "prompt": "Fix Ελένη's message before she sends it.",
    "answers": [
     "Το διαμέρισμα είναι στον τέταρτο όροφο!"
    ],
    "change": ""
   },
   {
    "id": "2.2-13",
    "key": false,
    "type": "EG",
    "tests": "άλλος; δίπλα σε; απέναντι από",
    "prompt": "The other apartment is next to the pharmacy, but this one is opposite the park.",
    "answers": [
     "Το άλλο διαμέρισμα είναι δίπλα στο φαρμακείο, αλλά αυτό είναι απέναντι από το πάρκο.",
     "Το άλλο διαμέρισμα είναι δίπλα στο φαρμακείο, αλλά αυτό είναι απέναντι στο πάρκο."
    ],
    "change": "Also accept απέναντι στο (equally correct)."
   },
   {
    "id": "2.2-14",
    "key": false,
    "type": "ORDER",
    "speaker": "eftychia",
    "tests": "clitic before verb",
    "prompt": "Ευτυχία tells you who is waiting upstairs. Put the words in order.",
    "hint": "(two words are extra)",
    "tiles": [
     "μας",
     "Νίκος",
     "Ο",
     "περιμένει",
     "στον",
     "τέταρτο",
     "όροφο",
     "τον",
     "μου"
    ],
    "answers": [
     "Ο Νίκος μας περιμένει στον τέταρτο όροφο.",
     "Μας περιμένει ο Νίκος στον τέταρτο όροφο.",
     "Στον τέταρτο όροφο μας περιμένει ο Νίκος.",
     "Μας περιμένει στον τέταρτο όροφο ο Νίκος."
    ],
    "change": "Listed the other grammatical word orders."
   }
  ],
  "outcomes": {
   "A": {
    "text": "The right apartment, and Νίκος has a spare charger for Ελένη.",
    "caption": "Right door, right key, full battery.",
    "effects": [
     {
      "add": "battery",
      "by": 40
     },
     {
      "add": "mood",
      "by": 1
     }
    ]
   },
   "B": {
    "text": "They carry everything to the fifth floor before Ευτυχία shouts that it's the fourth.",
    "caption": "One floor too many.",
    "effects": [
     {
      "add": "mood",
      "by": -1
     }
    ]
   },
   "C": {
    "text": "They open the third-floor door with the wrong key, into the lawyer's living room.",
    "caption": "Wrong key. Somehow it works.",
    "effects": [],
    "next": "R2.2"
   }
  }
 },
 {
  "id": "2.3",
  "chapter": 2,
  "title": "Αγορές στη Σπάρτη",
  "subtitle": "Mom's shopping list",
  "recovery": false,
  "bg": "2.3",
  "situation": "Mom's list is in English. Γιάννης must find each shop, ask for things, and keep Dad from buying the wrong quantity.",
  "narration": [
   {
    "text": "Mom hands you her shopping list. It's in English, so the shops are your job."
   },
   {
    "text": "The list: bread, something sweet for θεία Βούλα, peppers, a notebook and pens for Ελένη, a newspaper and a magazine for Dad."
   },
   {
    "text": "Dad is coming too. Keep an eye on the quantities."
   }
  ],
  "cast": {
   "left": "shopkeeper",
   "right": "giannis"
  },
  "items": [
   {
    "id": "2.3-01",
    "key": false,
    "type": "RECALL",
    "tests": "shop names",
    "prompt": "Name it in Greek, with its article.",
    "parts": [
     {
      "cue": "bakery (everyday word)",
      "answers": [
       "ο φούρνος"
      ]
     },
     {
      "cue": "bakery (the word on shop signs)",
      "answers": [
       "το αρτοποιείο"
      ]
     }
    ],
    "change": "The two synonyms became two parts with distinguishing cues."
   },
   {
    "id": "2.3-02",
    "key": false,
    "type": "RECALL",
    "tests": "",
    "prompt": "Name it in Greek, with its article.",
    "parts": [
     {
      "cue": "greengrocer's",
      "answers": [
       "το μανάβικο"
      ]
     }
    ],
    "change": ""
   },
   {
    "id": "2.3-03",
    "key": false,
    "type": "RECALL",
    "tests": "",
    "prompt": "Name it in Greek, with its article.",
    "parts": [
     {
      "cue": "pharmacy",
      "answers": [
       "το φαρμακείο"
      ]
     }
    ],
    "change": ""
   },
   {
    "id": "2.3-04",
    "key": false,
    "type": "RECALL",
    "tests": "",
    "prompt": "Name it in Greek, with its article.",
    "parts": [
     {
      "cue": "stationery store",
      "answers": [
       "το χαρτοπωλείο"
      ]
     }
    ],
    "change": ""
   },
   {
    "id": "2.3-05",
    "key": false,
    "type": "RECALL",
    "tests": "",
    "prompt": "Name it in Greek, with its article.",
    "parts": [
     {
      "cue": "butcher's (the word on shop signs)",
      "answers": [
       "το κρεοπωλείο"
      ]
     },
     {
      "cue": "butcher's (everyday word)",
      "answers": [
       "το χασάπικο"
      ]
     }
    ],
    "change": "The two synonyms became two parts with distinguishing cues."
   },
   {
    "id": "2.3-06",
    "key": false,
    "type": "RECALL",
    "tests": "",
    "prompt": "Name it in Greek, with its article.",
    "parts": [
     {
      "cue": "kiosk",
      "answers": [
       "το περίπτερο"
      ]
     }
    ],
    "change": ""
   },
   {
    "id": "2.3-07",
    "key": true,
    "type": "EG",
    "speaker": "shopkeeper",
    "tests": "τρία + neuter pl.",
    "prompt": "(at the bakery) I would like a bread and three sweets.",
    "answers": [
     "Θα ήθελα ένα ψωμί και τρία γλυκά."
    ],
    "change": ""
   },
   {
    "id": "2.3-08",
    "key": false,
    "type": "FILL",
    "speaker": "shopkeeper",
    "tests": "polite plural",
    "prompt": "The baker asks if there's anything else. Fill in the gap.",
    "sentence": "Φούρναρης: «Τι {1} ακόμα;»",
    "gaps": [
     {
      "cue": "do you want (polite)",
      "answers": [
       "θέλετε"
      ]
     }
    ],
    "change": "Greek verb hint replaced by an English cue."
   },
   {
    "id": "2.3-09",
    "key": false,
    "type": "GE",
    "speaker": "shopkeeper",
    "tests": "δίπλα σε + fem. pl.",
    "prompt": "At the greengrocer's.",
    "say": "«Οι πιπεριές είναι μέσα, δίπλα στις σαλάτες.»",
    "options": [
     "The peppers are inside, next to the salads.",
     "The peppers are outside, next to the salads.",
     "The peppers are inside, behind the salads.",
     "The pepper is inside, next to the salad."
    ],
    "keyword": {
     "cue": "next to the salads (as he said it)",
     "answers": [
      "δίπλα στις σαλάτες"
     ]
    },
    "change": "Converted to GE with close distractors and a keyword."
   },
   {
    "id": "2.3-10",
    "key": false,
    "type": "FILL",
    "speaker": "shopkeeper",
    "tests": "number gender; no article",
    "prompt": "Ask for three peppers. Fill in the gap.",
    "sentence": "Θέλω {1} πιπεριές.",
    "gaps": [
     {
      "cue": "three (word, not digits)",
      "answers": [
       "τρεις"
      ]
     }
    ],
    "change": "CHOICE turned into a typed FILL with an English number cue."
   },
   {
    "id": "2.3-11",
    "key": false,
    "type": "FILL",
    "speaker": "shopkeeper",
    "tests": "plural subject",
    "prompt": "Ask the price. Fill in the gap.",
    "sentence": "«Πόσο {1} οι πιπεριές;»",
    "gaps": [
     {
      "cue": "do (they) cost (use the verb 'make' as in prices)",
      "answers": [
       "κάνουν"
      ]
     }
    ],
    "change": "Greek verb hint replaced by an English cue that pins the verb."
   },
   {
    "id": "2.3-12",
    "key": false,
    "type": "GE",
    "speaker": "shopkeeper",
    "tests": "prices",
    "say": "«Δύο ευρώ το κιλό.»",
    "options": [
     "Two euros a kilo.",
     "Twelve euros a kilo.",
     "Two euros for two kilos.",
     "Two euros a piece."
    ],
    "keyword": {
     "cue": "a kilo (as he said it, with article)",
     "answers": [
      "το κιλό"
     ]
    },
    "change": "Converted to GE with close distractors and a keyword."
   },
   {
    "id": "2.3-13",
    "key": true,
    "type": "EG",
    "tests": "υπάρχει; θέλω + acc.",
    "prompt": "Excuse me, is there a stationery store near here? I want a notebook and two pens.",
    "answers": [
     "Συγγνώμη, υπάρχει χαρτοπωλείο εδώ κοντά; Θέλω ένα τετράδιο και δύο στυλό.",
     "Συγγνώμη, υπάρχει κανένα χαρτοπωλείο εδώ κοντά; Θέλω ένα τετράδιο και δύο στυλό.",
     "Συγγνώμη, υπάρχει ένα χαρτοπωλείο εδώ κοντά; Θέλω ένα τετράδιο και δύο στυλό.",
     "Συγγνώμη, υπάρχει χαρτοπωλείο εδώ κοντά; Θέλω ένα τετράδιο και δυο στυλό.",
     "Συγγνώμη, υπάρχει κανένα χαρτοπωλείο εδώ κοντά; Θέλω ένα τετράδιο και δυο στυλό.",
     "Συγγνώμη, υπάρχει ένα χαρτοπωλείο εδώ κοντά; Θέλω ένα τετράδιο και δυο στυλό."
    ],
    "change": "Expanded the optional (κανένα) into full variants; also accept ένα and δυο."
   },
   {
    "id": "2.3-14",
    "key": false,
    "type": "FIX",
    "frame": "note",
    "from": "Dad (at the kiosk)",
    "tests": "indefinite neuter",
    "text": "Θέλω μια εφημερίδα και ένας περιοδικό.",
    "errors": 1,
    "prompt": "Dad is about to say this at the kiosk. Fix it first.",
    "answers": [
     "Θέλω μια εφημερίδα και ένα περιοδικό.",
     "Θέλω μία εφημερίδα και ένα περιοδικό."
    ],
    "change": "Answer written as the full corrected sentence."
   },
   {
    "id": "2.3-15",
    "key": false,
    "type": "FILL",
    "tests": "shopkeepers m./f.",
    "prompt": "Who works where? Fill in the gaps.",
    "sentence": "Ο {1} δουλεύει στο μανάβικο και η {2} στο ανθοπωλείο.",
    "gaps": [
     {
      "cue": "greengrocer",
      "answers": [
       "μανάβης"
      ]
     },
     {
      "cue": "florist",
      "answers": [
       "ανθοπώλισσα"
      ]
     }
    ],
    "change": "Added English cues (the spec had none)."
   },
   {
    "id": "2.3-16",
    "key": false,
    "type": "EG",
    "tests": "κάνει vs κάνουν; numbers",
    "prompt": "The bread costs two euros, the sweets nine and the peppers four: that makes fifteen euros.",
    "hint": "(prices: use the verb 'make'; don't repeat it for the sweets and peppers; at the end: 'they make')",
    "answers": [
     "Το ψωμί κάνει δύο ευρώ, τα γλυκά εννιά και οι πιπεριές τέσσερα: κάνουν δεκαπέντε ευρώ.",
     "Το ψωμί κάνει δύο ευρώ, τα γλυκά εννέα και οι πιπεριές τέσσερα: κάνουν δεκαπέντε ευρώ.",
     "Το ψωμί κάνει δυο ευρώ, τα γλυκά εννιά και οι πιπεριές τέσσερα: κάνουν δεκαπέντε ευρώ.",
     "Το ψωμί κάνει δυο ευρώ, τα γλυκά εννέα και οι πιπεριές τέσσερα: κάνουν δεκαπέντε ευρώ."
    ],
    "change": "Hint narrows the verb and ellipsis; εννιά/εννέα and δύο/δυο spelled out as variants."
   }
  ],
  "outcomes": {
   "A": {
    "text": "Everything on the list, on budget.",
    "caption": "Mom's list: fully ticked.",
    "effects": [
     {
      "add": "euros",
      "by": -40
     }
    ]
   },
   "B": {
    "text": "Two wrong shops and a second trip.",
    "caption": "Sparti, twice.",
    "effects": [
     {
      "add": "euros",
      "by": -60
     }
    ]
   },
   "C": {
    "text": "Dad orders «σαράντα γλυκά» instead of «τέσσερα». The family carries forty sweets to the apartment.",
    "caption": "Forty sweets. Forty.",
    "effects": [
     {
      "add": "euros",
      "by": -110
     },
     {
      "add": "mood",
      "by": -1
     },
     {
      "flag": "forty_sweets"
     }
    ]
   }
  }
 },
 {
  "id": "2.4",
  "chapter": 2,
  "title": "Στον Ταΰγετο",
  "subtitle": "the hike",
  "recovery": false,
  "bg": "2.4",
  "situation": "Νίκος takes everyone up Ταΰγετος. Ελένη refuses to come. They meet German tourists on the path, and then Dad disappears to “look at a church”.",
  "narration": [
   {
    "text": "Νίκος is taking everyone up Ταΰγετος. Ελένη refuses to come."
   },
   {
    "who": "nikos",
    "greek": "«Πάμε! Ο Ταΰγετος μας περιμένει!»",
    "gloss": "Let's go! Taygetos is waiting for us!"
   },
   {
    "text": "Further up the path, a group of German tourists waves hello."
   },
   {
    "text": "Dad says he's going to “look at a church”. Nobody sees which way he goes."
   }
  ],
  "cast": {
   "left": "nikos",
   "right": "giannis"
  },
  "items": [
   {
    "id": "2.4-01",
    "key": false,
    "type": "GE",
    "speaker": "nikos",
    "tests": "future κάνω; weather",
    "say": "«Αύριο θα κάνουμε πεζοπορία στον Ταΰγετο. Θα κάνει ζέστη το πρωί και κρύο το απόγευμα.»",
    "options": [
     "Tomorrow we'll go hiking on Taygetos. It will be hot in the morning and cold in the afternoon.",
     "Tomorrow we'll go hiking on Taygetos. It will be cold in the morning and hot in the afternoon.",
     "Today we're hiking on Taygetos. It will be hot in the morning and cold in the afternoon.",
     "Tomorrow we'll go hiking on Taygetos. It will rain in the morning and be cold in the afternoon."
    ],
    "keyword": {
     "cue": "it will be hot (as he said it)",
     "answers": [
      "θα κάνει ζέστη"
     ]
    },
    "change": "Converted to GE with close distractors and a keyword."
   },
   {
    "id": "2.4-02",
    "key": false,
    "type": "FILL",
    "speaker": "nikos",
    "tests": "future 3rd sg.",
    "prompt": "Νίκος explains where Ελένη will be. Fill in the gaps.",
    "sentence": "«Η Ελένη δε θα {1}· θα {2} στο διαμέρισμα με το κινητό της.»",
    "gaps": [
     {
      "cue": "go",
      "answers": [
       "πάει"
      ]
     },
     {
      "cue": "be",
      "answers": [
       "είναι"
      ]
     }
    ],
    "change": "Greek verb hints replaced by English cues."
   },
   {
    "id": "2.4-03",
    "key": false,
    "type": "FILL",
    "tests": "plural subject",
    "prompt": "Say you like the mountains. Fill in the gap.",
    "sentence": "Μου {1} τα βουνά.",
    "gaps": [
     {
      "cue": "like (I like the mountains)",
      "answers": [
       "αρέσουν"
      ]
     }
    ],
    "change": "CHOICE turned into a typed FILL with an English cue."
   },
   {
    "id": "2.4-04",
    "key": true,
    "type": "EG",
    "tests": "αρέσει + nom. ×2",
    "prompt": "I like the mountain very much, but I don't like the cold at all.",
    "answers": [
     "Μου αρέσει πολύ το βουνό, αλλά δε μου αρέσει καθόλου το κρύο.",
     "Μου αρέσει πολύ το βουνό, αλλά δε μου αρέσει το κρύο καθόλου.",
     "Μου αρέσει το βουνό πολύ, αλλά δε μου αρέσει καθόλου το κρύο.",
     "Μου αρέσει το βουνό πολύ, αλλά δε μου αρέσει το κρύο καθόλου.",
     "Το βουνό μου αρέσει πολύ, αλλά το κρύο δε μου αρέσει καθόλου."
    ],
    "change": "Added common word-order variants."
   },
   {
    "id": "2.4-05",
    "key": false,
    "type": "GE",
    "speaker": "tourist",
    "tests": "από + acc.",
    "say": "«Γεια σας! Είμαστε από τη Γερμανία. Εσείς;»",
    "options": [
     "Hello! We're from Germany. And you?",
     "Hello! We're going to Germany. And you?",
     "Goodbye! We're from Germany. And you?",
     "Hello! We're from Denmark. And you?"
    ],
    "keyword": {
     "cue": "from Germany (as they said it)",
     "answers": [
      "από τη Γερμανία"
     ]
    },
    "change": "Converted to GE with close distractors and a keyword."
   },
   {
    "id": "2.4-06",
    "key": false,
    "type": "REPLY",
    "speaker": "tourist",
    "tests": "από + acc.; masc. place name",
    "say": "«Εσείς;»",
    "sayGloss": "And you?",
    "prompt": "Say: We are from America, but our father is Greek, from Vassaras.",
    "answers": [
     "Είμαστε από την Αμερική, αλλά ο πατέρας μας είναι Έλληνας, από τον Βασαρά.",
     "Εμείς είμαστε από την Αμερική, αλλά ο πατέρας μας είναι Έλληνας, από τον Βασαρά."
    ],
    "change": "Also accept the emphatic Εμείς."
   },
   {
    "id": "2.4-07",
    "key": false,
    "type": "FILL",
    "tests": "nationality pl.; language",
    "prompt": "Who are the tourists? Fill in the gaps.",
    "sentence": "Οι τουρίστες είναι {1} και μιλάνε {2}.",
    "gaps": [
     {
      "cue": "German (people)",
      "answers": [
       "Γερμανοί"
      ]
     },
     {
      "cue": "German (the language)",
      "answers": [
       "γερμανικά"
      ]
     }
    ],
    "change": "Cues reworded to separate nationality and language."
   },
   {
    "id": "2.4-08",
    "key": false,
    "type": "FILL",
    "tests": "nationality m./f.",
    "prompt": "Introduce two of the tourists. Fill in the gaps.",
    "sentence": "«Αυτός είναι {1} και αυτή είναι {2}.»",
    "gaps": [
     {
      "cue": "German",
      "answers": [
       "Γερμανός"
      ]
     },
     {
      "cue": "Danish",
      "answers": [
       "Δανή",
       "Δανέζα"
      ]
     }
    ],
    "change": "Dropped the '(fem.)' cue (αυτή already fixes the gender)."
   },
   {
    "id": "2.4-09",
    "key": false,
    "type": "GE",
    "speaker": "tourist",
    "tests": "object pronoun",
    "say": "«Πού είναι ο πατέρας σας; Δεν τον βλέπω!»",
    "options": [
     "Where is your father? I don't see him!",
     "Where is our father? I don't see him!",
     "Where is your father? He doesn't see me!",
     "Who is your father? I don't see him!"
    ],
    "keyword": {
     "cue": "I don't see him (as she said it)",
     "answers": [
      "δεν τον βλέπω"
     ]
    },
    "change": "Converted to GE with close distractors and a keyword."
   },
   {
    "id": "2.4-10",
    "key": true,
    "type": "EG",
    "tests": "πίσω από; δίπλα σε; ο ποταμός",
    "prompt": "Dad! Where are you? Are you behind the tree or next to the river?",
    "answers": [
     "Μπαμπά! Πού είσαι; Είσαι πίσω από το δέντρο ή δίπλα στον ποταμό;",
     "Μπαμπά! Πού είσαι; Είσαι πίσω από το δέντρο ή δίπλα στο ποτάμι;"
    ],
    "change": "Also accept το ποτάμι (used in R2.4-01)."
   },
   {
    "id": "2.4-11",
    "key": false,
    "type": "GE",
    "speaker": "dad",
    "tests": "πάνω από; κοντά σε",
    "prompt": "Dad, far away.",
    "say": "«Είμαι πάνω από το μονοπάτι, κοντά σε μια εκκλησία!»",
    "options": [
     "I'm above the path, near a church!",
     "I'm below the path, near a church!",
     "I'm above the path, inside a church!",
     "I'm on the path, next to the church!"
    ],
    "keyword": {
     "cue": "above the path (as he said it)",
     "answers": [
      "πάνω από το μονοπάτι"
     ]
    },
    "change": "Converted to GE with close distractors and a keyword."
   },
   {
    "id": "2.4-12",
    "key": false,
    "type": "FILL",
    "speaker": "nikos",
    "tests": "εκείνος fem. acc.",
    "prompt": "Good news about the church. Fill in the gaps.",
    "sentence": "«Ο Νίκος {1} {2} την εκκλησία!»",
    "gaps": [
     {
      "cue": "knows",
      "answers": [
       "ξέρει"
      ]
     },
     {
      "cue": "that (not this)",
      "answers": [
       "εκείνη"
      ]
     }
    ],
    "change": "Greek dictionary-form hints replaced by English cues."
   },
   {
    "id": "2.4-13",
    "key": false,
    "type": "FIX",
    "frame": "phone",
    "from": "Νίκος (post)",
    "tests": "acc. -ο; τα ξαδέρφια is neuter",
    "text": "Είμαστε στον Ταΰγετος με τους ξαδέρφια μου από την Αμερική.",
    "errors": 2,
    "prompt": "Fix Νίκος's post before his friends see it.",
    "answers": [
     "Είμαστε στον Ταΰγετο με τα ξαδέρφια μου από την Αμερική."
    ],
    "change": ""
   },
   {
    "id": "2.4-14",
    "key": false,
    "type": "EG",
    "tests": "day acc.; με + acc.",
    "prompt": "On Sunday we will be in Vassaras with our grandfather.",
    "hint": "(future)",
    "answers": [
     "Την Κυριακή θα είμαστε στον Βασαρά με τον παππού μας.",
     "Θα είμαστε στον Βασαρά με τον παππού μας την Κυριακή."
    ],
    "change": "Added the day-at-the-end word order as a variant."
   }
  ],
  "outcomes": {
   "A": {
    "text": "They reach the top, and Dad finds them by himself. Great photos.",
    "caption": "Summit selfie, Dad included.",
    "effects": [
     {
      "add": "mood",
      "by": 2
     }
    ]
   },
   "B": {
    "text": "It rains on the way down; Ελένη's phone dies waiting for photos.",
    "caption": "Wet hikers, dead phone.",
    "effects": [
     {
      "add": "battery",
      "by": -30
     },
     {
      "add": "mood",
      "by": -1
     }
    ]
   },
   "C": {
    "text": "Dad is lost on the mountain and the phone signal is bad.",
    "caption": "One bar of signal. One lost Dad.",
    "effects": [],
    "next": "R2.4"
   }
  }
 },
 {
  "id": "R2.1",
  "chapter": 2,
  "title": "Τηλεφώνημα στον Νίκο",
  "subtitle": "the phone call to Νίκος",
  "recovery": true,
  "from": "2.1",
  "bg": "R2.1",
  "situation": "On the motorway to Πάτρα. Γιάννης phones cousin Νίκος.",
  "narration": [
   {
    "text": "A road sign flashes past: ΠΑΤΡΑ. Not Σπάρτη."
   },
   {
    "text": "You call cousin Νίκος, who is already waiting for you in Sparti."
   }
  ],
  "cast": {
   "left": "nikos",
   "right": "giannis"
  },
  "items": [
   {
    "id": "R2.1-01",
    "key": false,
    "type": "GE",
    "speaker": "nikos",
    "tests": "clitic σας",
    "say": "«Πού είστε; Σας περιμένω στο ΚΤΕΛ της Σπάρτης!»",
    "options": [
     "Where are you? I'm waiting for you at the Sparti bus station!",
     "Where are you? You're waiting for me at the Sparti bus station!",
     "Where are you? I'm waiting for you at the Patra bus station!",
     "Where are you going? I'm waiting for you at the Sparti bus station!"
    ],
    "keyword": {
     "cue": "I'm waiting for you (as he said it)",
     "answers": [
      "σας περιμένω"
     ]
    },
    "change": "Converted to GE with close distractors and a keyword."
   },
   {
    "id": "R2.1-02",
    "key": true,
    "type": "EG",
    "speaker": "nikos",
    "tests": "vocative; για + acc.",
    "prompt": "Nikos, we're on the bus for Patra, not for Sparti!",
    "answers": [
     "Νίκο, είμαστε στο λεωφορείο για την Πάτρα, όχι για τη Σπάρτη!"
    ],
    "change": ""
   },
   {
    "id": "R2.1-03",
    "key": false,
    "type": "GE",
    "speaker": "nikos",
    "tests": "future περιμένω",
    "say": "«Τι; Εντάξει. Θα σας περιμένω στην Κόρινθο με το αυτοκίνητο.»",
    "options": [
     "What? OK. I'll wait for you in Corinth with the car.",
     "What? OK. Wait for me in Corinth with the car.",
     "What? OK. I'll wait for you in Patra with the car.",
     "What? OK. I waited for you in Corinth with the car."
    ],
    "keyword": {
     "cue": "I'll wait for you (as he said it)",
     "answers": [
      "θα σας περιμένω"
     ]
    },
    "change": "Converted to GE with close distractors and a keyword."
   },
   {
    "id": "R2.1-04",
    "key": false,
    "type": "FILL",
    "tests": "clitic + future",
    "prompt": "Tell the family the plan. Fill in the gaps.",
    "sentence": "«Ο Νίκος θα {1} {2} στην Κόρινθο.»",
    "gaps": [
     {
      "cue": "us",
      "answers": [
       "μας"
      ]
     },
     {
      "cue": "wait for",
      "answers": [
       "περιμένει"
      ]
     }
    ],
    "change": "Greek verb hint replaced by an English cue."
   },
   {
    "id": "R2.1-05",
    "key": false,
    "type": "FILL",
    "speaker": "nikos",
    "tests": "number gender",
    "prompt": "Will everyone fit in Νίκος's car? (θέσεις = seats) Fill in the gap.",
    "sentence": "«Το αυτοκίνητο έχει {1} θέσεις.»",
    "gaps": [
     {
      "cue": "four (word, not digits)",
      "answers": [
       "τέσσερις"
      ]
     }
    ],
    "change": "CHOICE turned into a typed FILL; gender cue removed (it was the point being tested)."
   },
   {
    "id": "R2.1-06",
    "key": false,
    "type": "EG",
    "speaker": "nikos",
    "tests": "future + clitic",
    "prompt": "Thank you, Nikos! We'll wait for you in Corinth.",
    "answers": [
     "Ευχαριστούμε, Νίκο! Θα σε περιμένουμε στην Κόρινθο.",
     "Ευχαριστώ, Νίκο! Θα σε περιμένουμε στην Κόρινθο."
    ],
    "change": "Also accept Ευχαριστώ (English 'thank you' doesn't fix the person)."
   }
  ],
  "results": {
   "pass": {
    "text": "Νίκος picks them up in Corinth; they reach Sparti late.",
    "caption": "Cousin to the rescue.",
    "effects": [
     {
      "add": "euros",
      "by": -20
     }
    ]
   },
   "fail": {
    "text": "They ride all the way to Πάτρα and take a taxi back.",
    "caption": "The most expensive taxi in the Peloponnese.",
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
  "id": "R2.2",
  "chapter": 2,
  "title": "Λάθος διαμέρισμα",
  "subtitle": "the wrong apartment",
  "recovery": true,
  "from": "2.2",
  "bg": "R2.2",
  "situation": "Κυρία Ζωή, the third-floor lawyer, finds a family of Americans in her living room.",
  "narration": [
   {
    "text": "The wrong key turns in the wrong lock, and you're standing in a stranger's living room."
   },
   {
    "text": "Κυρία Ζωή, the lawyer from the third floor, is standing in the doorway."
   }
  ],
  "cast": {
   "left": "zoi",
   "right": "giannis"
  },
  "items": [
   {
    "id": "R2.2-01",
    "key": false,
    "type": "GE",
    "speaker": "zoi",
    "tests": "ποιοι",
    "say": "«Ποιοι είστε εσείς; Τι κάνετε στο σπίτι μου;»",
    "options": [
     "Who are you? What are you doing in my house?",
     "Who are you? What are you doing in our house?",
     "Where are you from? What are you doing in my house?",
     "Who are they? What are they doing in my house?"
    ],
    "keyword": {
     "cue": "who are you (as she said it)",
     "answers": [
      "ποιοι είστε εσείς"
     ]
    },
    "change": "Converted to GE with close distractors and a keyword."
   },
   {
    "id": "R2.2-02",
    "key": true,
    "type": "EG",
    "speaker": "zoi",
    "tests": "acc. object vs nom. after είναι",
    "prompt": "Excuse me! We're looking for the fourth floor. Is this the third?",
    "hint": "('this' = this floor)",
    "answers": [
     "Συγγνώμη! Ψάχνουμε τον τέταρτο όροφο. Αυτός είναι ο τρίτος;",
     "Συγγνώμη! Ψάχνουμε τον τέταρτο όροφο. Αυτός είναι ο τρίτος όροφος;"
    ],
    "change": "Hint added so 'this' refers to the floor; also accept ο τρίτος όροφος."
   },
   {
    "id": "R2.2-03",
    "key": false,
    "type": "FILL",
    "speaker": "zoi",
    "tests": "nom. demonstrative",
    "prompt": "Ζωή confirms: “Yes, this (floor) is the third.” Fill in the gap.",
    "sentence": "«Ναι, {1} είναι ο τρίτος.»",
    "gaps": [
     {
      "cue": "this (one)",
      "answers": [
       "αυτός"
      ]
     }
    ],
    "change": "CHOICE turned into a typed FILL with an English cue."
   },
   {
    "id": "R2.2-04",
    "key": false,
    "type": "FILL",
    "tests": "jobs; σε + ordinal",
    "prompt": "Who is she? Fill in the gaps.",
    "sentence": "«Η κυρία Ζωή είναι {1} και {2} {3}.»",
    "gaps": [
     {
      "cue": "a lawyer",
      "answers": [
       "δικηγόρος"
      ]
     },
     {
      "cue": "lives",
      "answers": [
       "μένει"
      ]
     },
     {
      "cue": "on the third floor",
      "answers": [
       "στον τρίτο όροφο",
       "στον τρίτο"
      ]
     }
    ],
    "change": "Greek verb hint replaced by an English cue; στον τρίτο also accepted."
   },
   {
    "id": "R2.2-05",
    "key": false,
    "type": "REPLY",
    "speaker": "zoi",
    "tests": "possessive + accent",
    "say": "«Ποιοι είστε εσείς;»",
    "sayGloss": "Who are you?",
    "prompt": "Say: Nikos is our cousin. We are from America.",
    "answers": [
     "Ο Νίκος είναι ο ξάδερφός μας. Είμαστε από την Αμερική.",
     "Ο Νίκος είναι ξάδερφός μας. Είμαστε από την Αμερική.",
     "Ο Νίκος είναι ο ξάδελφός μας. Είμαστε από την Αμερική.",
     "Ο Νίκος είναι ξάδελφός μας. Είμαστε από την Αμερική."
    ],
    "change": "Also accept without the article and the ξάδελφος spelling."
   },
   {
    "id": "R2.2-06",
    "key": false,
    "type": "GE",
    "speaker": "zoi",
    "tests": "object first",
    "say": "«Α, τον Νίκο τον ξέρω! Καλώς ήρθατε!»",
    "options": [
     "Ah, I know Nikos! Welcome!",
     "Ah, Nikos knows me! Welcome!",
     "Ah, I don't know Nikos! Welcome!",
     "Ah, I know Nikos! Goodbye!"
    ],
    "keyword": {
     "cue": "I know him (as she said it)",
     "answers": [
      "τον ξέρω"
     ]
    },
    "change": "Converted to GE with close distractors and a keyword."
   }
  ],
  "results": {
   "pass": {
    "text": "Κυρία Ζωή laughs and brings a cake upstairs.",
    "caption": "Break-in ends in cake.",
    "effects": [
     {
      "add": "mood",
      "by": 1
     }
    ]
   },
   "fail": {
    "text": "She calls the landlady; a new lock is needed.",
    "caption": "One new lock, on us.",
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
  "id": "R2.4",
  "chapter": 2,
  "title": "Ο μπαμπάς στο βουνό",
  "subtitle": "Dad on the mountain",
  "recovery": true,
  "from": "2.4",
  "bg": "R2.4",
  "situation": "Dad is lost on Ταΰγετος. Γιάννης guides him by phone using landmarks.",
  "narration": [
   {
    "text": "Dad is somewhere on Ταΰγετος, and the signal comes and goes."
   },
   {
    "text": "You have one bar and a few landmarks. Guide him back."
   }
  ],
  "cast": {
   "left": "dad",
   "right": "giannis"
  },
  "items": [
   {
    "id": "R2.4-01",
    "key": false,
    "type": "GE",
    "speaker": "dad",
    "tests": "indefinite acc. by gender",
    "say": "«Βλέπω μια εκκλησία, ένα δέντρο και ένα ποτάμι.»",
    "options": [
     "I see a church, a tree and a river.",
     "I see a church, a tree and a path.",
     "I see the church, the tree and the river.",
     "I'm looking for a church, a tree and a river."
    ],
    "keyword": {
     "cue": "a river (as he said it)",
     "answers": [
      "ένα ποτάμι"
     ]
    },
    "change": "Converted to GE with close distractors and a keyword."
   },
   {
    "id": "R2.4-02",
    "key": true,
    "type": "EG",
    "speaker": "dad",
    "tests": "σε / πίσω από / δίπλα σε",
    "prompt": "Dad, go to the church. We're behind the church, next to the path.",
    "hint": "(go: command, informal)",
    "answers": [
     "Μπαμπά, πήγαινε στην εκκλησία. Είμαστε πίσω από την εκκλησία, δίπλα στο μονοπάτι.",
     "Μπαμπά, πάνε στην εκκλησία. Είμαστε πίσω από την εκκλησία, δίπλα στο μονοπάτι."
    ],
    "change": "Greek hint (πήγαινε) replaced by an English grammar cue; colloquial πάνε also accepted."
   },
   {
    "id": "R2.4-03",
    "key": false,
    "type": "CHOICE",
    "speaker": "dad",
    "tests": "which adverbs take από",
    "prompt": "«Είμαι ____ από το δέντρο.»",
    "options": [
     "κάτω",
     "κοντά",
     "ανάμεσα"
    ],
    "change": "Kept as the scene's one CHOICE; distractor μέσα replaced by κοντά (μέσα από is valid Greek, 'through')."
   },
   {
    "id": "R2.4-04",
    "key": false,
    "type": "FILL",
    "tests": "πάνω από",
    "prompt": "Tell Νίκος where Dad is. Fill in the gaps.",
    "sentence": "«Ο πατέρας μας {1} {2} από τον ποταμό.»",
    "gaps": [
     {
      "cue": "is",
      "answers": [
       "είναι"
      ]
     },
     {
      "cue": "above",
      "answers": [
       "πάνω",
       "επάνω"
      ]
     }
    ],
    "change": "Greek verb hint replaced by an English cue; πάνω/επάνω split into variants."
   },
   {
    "id": "R2.4-05",
    "key": false,
    "type": "GE",
    "speaker": "nikos",
    "tests": "clitic τον",
    "say": "«Τον βλέπω! Είναι εκεί, μπροστά στην εκκλησία!»",
    "options": [
     "I see him! He's there, in front of the church!",
     "I see him! He's there, behind the church!",
     "He sees me! He's there, in front of the church!",
     "I see him! He's there, inside the church!"
    ],
    "keyword": {
     "cue": "I see him (as he said it)",
     "answers": [
      "τον βλέπω"
     ]
    },
    "change": "Converted to GE with close distractors and a keyword."
   },
   {
    "id": "R2.4-06",
    "key": false,
    "type": "EG",
    "speaker": "dad",
    "tests": "clitic σε",
    "prompt": "Dad, we see you! Wait there!",
    "hint": "(wait: command, informal)",
    "answers": [
     "Μπαμπά, σε βλέπουμε! Περίμενε εκεί!"
    ],
    "change": "Greek hint (περίμενε) replaced by an English grammar cue."
   }
  ],
  "results": {
   "pass": {
    "text": "Happy reunion at the church.",
    "caption": "Found: one Dad, slightly sunburnt.",
    "effects": [
     {
      "add": "mood",
      "by": 1
     }
    ]
   },
   "fail": {
    "text": "Mountain rescue brings Dad down; he's on the local TV news.",
    "caption": "Dad, live on the evening news.",
    "effects": [
     {
      "add": "mood",
      "by": -1
     },
     {
      "add": "village_rep",
      "by": 1
     }
    ]
   }
  }
 }
];
