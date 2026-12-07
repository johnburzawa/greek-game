window.CONTENT = window.CONTENT || {};
window.CONTENT["ch1"] = [
 {
  "id": "1.1",
  "chapter": 1,
  "title": "Η βαλίτσα",
  "subtitle": "airport baggage office",
  "recovery": false,
  "bg": "1.1",
  "situation": "The family lands. Every suitcase comes out except Ελένη's. Γιάννης goes to the baggage office, where η κυρία Κατερίνα has a long form to fill in. Dad keeps interrupting with wrong Greek.",
  "narration": [
   {
    "text": "Every suitcase comes out on the belt. Except one."
   },
   {
    "who": "eleni",
    "text": "“Where is my suitcase?! Everything is in there!”"
   },
   {
    "who": "katerina",
    "greek": "«Καλησπέρα. Πώς μπορώ να βοηθήσω;»",
    "gloss": "Good evening. How can I help?"
   }
  ],
  "cast": {
   "left": "katerina",
   "right": "giannis"
  },
  "items": [
   {
    "id": "1.1-01",
    "key": false,
    "type": "RECALL",
    "prompt": "Name it in Greek, with its article.",
    "parts": [
     {
      "cue": "suitcase",
      "answers": [
       "η βαλίτσα"
      ]
     }
    ],
    "tests": "noun + article",
    "change": ""
   },
   {
    "id": "1.1-02",
    "key": false,
    "type": "FILL",
    "prompt": "Ελένη's suitcase is missing. Fill in the gaps.",
    "sentence": "Η Ελένη {1} {2}.",
    "gaps": [
     {
      "cue": "is looking for",
      "answers": [
       "ψάχνει"
      ]
     },
     {
      "cue": "her suitcase (article + noun + her)",
      "answers": [
       "τη βαλίτσα της"
      ]
     }
    ],
    "tests": "ψάχνω + acc.; possessive after noun",
    "change": "Removed Greek hint [η βαλίτσα + her]; English cues, and the verb is now a gap too."
   },
   {
    "id": "1.1-03",
    "key": true,
    "type": "EG",
    "speaker": "katerina",
    "prompt": "Excuse me, we are looking for a suitcase. Do you know where it is?",
    "hint": "(polite)",
    "answers": [
     "Συγγνώμη, ψάχνουμε μια βαλίτσα. Ξέρετε πού είναι;",
     "Συγγνώμη, ψάχνουμε μία βαλίτσα. Ξέρετε πού είναι;",
     "Με συγχωρείτε, ψάχνουμε μια βαλίτσα. Ξέρετε πού είναι;",
     "Με συγχωρείτε, ψάχνουμε μία βαλίτσα. Ξέρετε πού είναι;"
    ],
    "tests": "indefinite acc.; polite -ετε",
    "change": "Accepted μια/μία and Με συγχωρείτε as variants."
   },
   {
    "id": "1.1-04",
    "key": false,
    "type": "GE",
    "speaker": "katerina",
    "say": "«Ποια βαλίτσα; Πώς τη λένε την κοπέλα;»",
    "options": [
     "Which suitcase? What's the girl's name?",
     "Whose suitcase? What's the girl's name?",
     "Which suitcase? Where is the girl?",
     "Which suitcase? How old is the girl?"
    ],
    "keyword": {
     "cue": "the girl (as she said it, with article)",
     "answers": [
      "την κοπέλα"
     ]
    },
    "tests": "ποια; λένε + object",
    "change": "G→E → GE: spec meaning as option 1, close distractors, keyword to recall."
   },
   {
    "id": "1.1-05",
    "key": true,
    "type": "REPLY",
    "speaker": "katerina",
    "say": "«Πώς τη λένε την κοπέλα;»",
    "sayGloss": "What's the girl's name?",
    "prompt": "Tell her the girl's name is Ελένη Παπαδοπούλου.",
    "hint": "(say: they call her …)",
    "answers": [
     "Τη λένε Ελένη Παπαδοπούλου."
    ],
    "tests": "λένε + acc. clitic τη(ν)",
    "change": "Removed Greek hint (use λένε); hint now (say: they call her …)."
   },
   {
    "id": "1.1-06",
    "key": false,
    "type": "FILL",
    "speaker": "katerina",
    "prompt": "Κατερίνα asks where you are from.",
    "sentence": "«Από πού είστε;» — «Είμαστε από {1}.»",
    "gaps": [
     {
      "cue": "America (with article)",
      "answers": [
       "την Αμερική"
      ]
     }
    ],
    "tests": "από + acc.",
    "change": "CHOICE → FILL with English cue."
   },
   {
    "id": "1.1-07",
    "key": false,
    "type": "FILL",
    "prompt": "Κατερίνα fills in the nationality box.",
    "sentence": "Η Ελένη είναι {1}, αλλά ο πατέρας μας είναι {2}.",
    "gaps": [
     {
      "cue": "American (fem.)",
      "answers": [
       "Αμερικανίδα"
      ]
     },
     {
      "cue": "Greek",
      "answers": [
       "Έλληνας"
      ]
     }
    ],
    "tests": "nationality m./f.",
    "change": ""
   },
   {
    "id": "1.1-08",
    "key": false,
    "type": "GE",
    "speaker": "katerina",
    "say": "«Τι έχει μέσα η βαλίτσα;»",
    "options": [
     "What's in the suitcase?",
     "What's on the suitcase?",
     "Who has the suitcase?",
     "What was in the suitcase?"
    ],
    "keyword": {
     "cue": "has (verb, as in the line)",
     "answers": [
      "έχει"
     ]
    },
    "tests": "έχω; μέσα",
    "change": "G→E → GE: spec meaning as option 1, close distractors, keyword to recall."
   },
   {
    "id": "1.1-09",
    "key": false,
    "type": "FILL",
    "prompt": "Tell Κατερίνα what is in the suitcase.",
    "sentence": "Έχει {1}, {2} και {3}.",
    "gaps": [
     {
      "cue": "the charger",
      "answers": [
       "τον φορτιστή"
      ]
     },
     {
      "cue": "a book",
      "answers": [
       "ένα βιβλίο"
      ]
     },
     {
      "cue": "a dictionary",
      "answers": [
       "ένα λεξικό"
      ]
     }
    ],
    "tests": "έχω + acc.; -ης → -η",
    "change": "Expanded το(ν) φορτιστή → τον φορτιστή (final -ν rule)."
   },
   {
    "id": "1.1-10",
    "key": false,
    "type": "FIX",
    "frame": "note",
    "from": "Dad",
    "text": "Η βαλίτσα έχει ένας χάρτης και μια λεξικό.",
    "errors": 3,
    "prompt": "Dad grabs the pen and writes on the form. Fix it before Κατερίνα reads it.",
    "answers": [
     "Η βαλίτσα έχει έναν χάρτη και ένα λεξικό."
    ],
    "tests": "acc. after έχω; gender of λεξικό",
    "change": "Framed as Dad's line on the form."
   },
   {
    "id": "1.1-11",
    "key": false,
    "type": "FILL",
    "speaker": "katerina",
    "prompt": "Κατερίνα needs the address.",
    "sentence": "«Σε ποιο ξενοδοχείο {1};»",
    "gaps": [
     {
      "cue": "are you staying (you pl.)",
      "answers": [
       "μένετε"
      ]
     }
    ],
    "tests": "verb ending",
    "change": "Removed Greek hint [μένω]; cue now [are you staying, you pl.]."
   },
   {
    "id": "1.1-12",
    "key": true,
    "type": "EG",
    "prompt": "We are staying at the hotel «Ακρόπολη» in Πλάκα, on Κυδαθηναίων Street.",
    "answers": [
     "Μένουμε στο ξενοδοχείο «Ακρόπολη» στην Πλάκα, στην οδό Κυδαθηναίων."
    ],
    "tests": "σε + article ×3; η οδός → την οδό",
    "change": "Place names shown in Greek (names, not vocabulary)."
   },
   {
    "id": "1.1-13",
    "key": false,
    "type": "EG",
    "prompt": "Do you have a mobile phone?",
    "hint": "(polite)",
    "answers": [
     "Έχετε κινητό;",
     "Έχετε κινητό τηλέφωνο;"
    ],
    "tests": "έχω, no article in questions like this",
    "change": ""
   },
   {
    "id": "1.1-14",
    "key": false,
    "type": "FILL",
    "prompt": "Read Mom's number to Κατερίνα in words: 69 87 54 31 20",
    "sentence": "{1}, {2}, {3}, {4}, {5}",
    "gaps": [
     {
      "cue": "69 (words, not digits)",
      "answers": [
       "εξήντα εννιά",
       "εξήντα εννέα"
      ]
     },
     {
      "cue": "87",
      "answers": [
       "ογδόντα εφτά",
       "ογδόντα επτά"
      ]
     },
     {
      "cue": "54",
      "answers": [
       "πενήντα τέσσερα"
      ]
     },
     {
      "cue": "31",
      "answers": [
       "τριάντα ένα"
      ]
     },
     {
      "cue": "20",
      "answers": [
       "είκοσι"
      ]
     }
    ],
    "tests": "numbers 20–99",
    "change": "Split into one gap per pair; εννιά/εννέα and εφτά/επτά both accepted."
   },
   {
    "id": "1.1-15",
    "key": false,
    "type": "GE",
    "speaker": "katerina",
    "say": "«Αύριο η βαλίτσα θα είναι στο ξενοδοχείο σας.»",
    "options": [
     "Tomorrow the suitcase will be at your hotel.",
     "Tomorrow the suitcase will be at our hotel.",
     "Today the suitcase is at your hotel.",
     "Tomorrow the suitcase was at your hotel."
    ],
    "keyword": {
     "cue": "will be (as in the line)",
     "answers": [
      "θα είναι"
     ]
    },
    "tests": "future θα είναι",
    "change": "G→E → GE: spec meaning as option 1, close distractors, keyword to recall."
   }
  ],
  "outcomes": {
   "A": {
    "text": "Κατερίνα finds it in ten minutes; it was going round on the wrong belt.",
    "effects": [
     {
      "set": "suitcase",
      "to": "with_family"
     },
     {
      "add": "mood",
      "by": 1
     }
    ]
   },
   "B": {
    "text": "The suitcase is late. Ελένη sleeps in Γιάννης's T-shirt.",
    "say": {
     "who": "katerina",
     "greek": "«Αύριο… ή μεθαύριο.»",
     "gloss": "Tomorrow… or the day after."
    },
    "effects": [
     {
      "set": "suitcase",
      "to": "delayed"
     },
     {
      "add": "mood",
      "by": -1
     }
    ]
   },
   "C": {
    "text": "The form says «Ρόδος» instead of «Ακρόπολη». The suitcase flies to Rhodes.",
    "effects": [
     {
      "set": "suitcase",
      "to": "in_rhodes"
     },
     {
      "add": "mood",
      "by": -2
     }
    ],
    "next": "R1.1"
   }
  }
 },
 {
  "id": "1.2",
  "chapter": 1,
  "title": "Το ξενοδοχείο στην Πλάκα",
  "subtitle": "check-in",
  "recovery": false,
  "bg": "1.2",
  "situation": "Late at night at the hotel «Ακρόπολη». Στέλιος can't find the booking until he gets the name right. Dad answers first, wrongly.",
  "narration": [
   {
    "who": "stelios",
    "greek": "«Καλησπέρα σας και καλώς ήρθατε!»",
    "gloss": "Good evening and welcome!"
   },
   {
    "text": "Dad steps forward, proudly."
   },
   {
    "who": "dad",
    "greek": "«Με λένε Γιώργος!»",
    "gloss": "My name is Giorgos! (Dad's Greek, wrong form)"
   },
   {
    "text": "Στέλιος looks confused."
   }
  ],
  "cast": {
   "left": "stelios",
   "right": "giannis"
  },
  "items": [
   {
    "id": "1.2-01",
    "key": false,
    "type": "REPLY",
    "speaker": "stelios",
    "say": "«Πώς σε λένε;»",
    "sayGloss": "What's your name?",
    "prompt": "Answer with your full name, Γιάννης Παπαδόπουλος.",
    "hint": "(they call me … / I am called …)",
    "answers": [
     "Με λένε Γιάννη Παπαδόπουλο.",
     "Λέγομαι Γιάννης Παπαδόπουλος."
    ],
    "tests": "λένε + acc. vs λέγομαι + nom.",
    "change": "Added English hint naming both structures; both answers listed."
   },
   {
    "id": "1.2-02",
    "key": true,
    "type": "FIX",
    "frame": "note",
    "from": "Dad",
    "text": "Με λένε Γιώργος Παπαδόπουλος.",
    "errors": 2,
    "prompt": "Dad writes his name on the check-in card. Fix it.",
    "answers": [
     "Με λένε Γιώργο Παπαδόπουλο."
    ],
    "tests": "λένε + acc.",
    "change": ""
   },
   {
    "id": "1.2-03",
    "key": false,
    "type": "FILL",
    "speaker": "stelios",
    "prompt": "Στέλιος finally finds the booking.",
    "sentence": "«Α! Τον κύριο {1} τον έχω εδώ!»",
    "gaps": [
     {
      "cue": "Παπαδόπουλος (right form)",
      "answers": [
       "Παπαδόπουλο"
      ]
     }
    ],
    "tests": "surname agrees with τον κύριο",
    "change": "CHOICE → FILL; cue gives the surname in the nominative."
   },
   {
    "id": "1.2-04",
    "key": false,
    "type": "GE",
    "speaker": "stelios",
    "say": "«Έχετε δύο δωμάτια: ένα στον έκτο όροφο και ένα στον πέμπτο.»",
    "options": [
     "You have two rooms: one on the sixth floor and one on the fifth.",
     "We have two rooms: one on the sixth floor and one on the fifth.",
     "You have two rooms: one on the sixth floor and one on the seventh.",
     "You have three rooms: one on the sixth floor and one on the fifth."
    ],
    "keyword": {
     "cue": "on the sixth floor (as in the line)",
     "answers": [
      "στον έκτο όροφο"
     ]
    },
    "tests": "ordinals; plural δωμάτια",
    "change": "G→E → GE: spec meaning as option 1, close distractors, keyword to recall."
   },
   {
    "id": "1.2-05",
    "key": false,
    "type": "FILL",
    "prompt": "Explain who sleeps where.",
    "sentence": "Οι γονείς μου είναι {1} και εγώ με την Ελένη {2}.",
    "gaps": [
     {
      "cue": "on the 6th floor",
      "answers": [
       "στον έκτο όροφο"
      ]
     },
     {
      "cue": "on the 5th",
      "answers": [
       "στον πέμπτο",
       "στον πέμπτο όροφο"
      ]
     }
    ],
    "tests": "σε + acc. ordinal",
    "change": "Expanded optional (όροφο) into two answers."
   },
   {
    "id": "1.2-06",
    "key": true,
    "type": "EG",
    "speaker": "stelios",
    "prompt": "I would like a room with a view, please.",
    "answers": [
     "Θα ήθελα ένα δωμάτιο με θέα, παρακαλώ.",
     "Παρακαλώ, θα ήθελα ένα δωμάτιο με θέα."
    ],
    "tests": "θα ήθελα + acc.; με + noun",
    "change": "Also accepted παρακαλώ at the start."
   },
   {
    "id": "1.2-07",
    "key": false,
    "type": "FILL",
    "prompt": "The suitcases are heavy. Ask about a lift.",
    "sentence": "«Υπάρχει {1} ασανσέρ;»",
    "gaps": [
     {
      "cue": "any",
      "answers": [
       "κανένα"
      ]
     }
    ],
    "tests": "κανένας neuter in a question",
    "change": ""
   },
   {
    "id": "1.2-08",
    "key": false,
    "type": "GE",
    "speaker": "stelios",
    "say": "«Ναι, αλλά δε δουλεύει. Η σκάλα είναι δίπλα στην κουζίνα.»",
    "options": [
     "Yes, but it doesn't work. The stairs are next to the kitchen.",
     "Yes, but it doesn't work. The stairs are behind the kitchen.",
     "Yes, and it works. The stairs are next to the kitchen.",
     "Yes, but it doesn't work. The stairs are in the kitchen."
    ],
    "keyword": {
     "cue": "next to the kitchen (as in the line)",
     "answers": [
      "δίπλα στην κουζίνα"
     ]
    },
    "tests": "δίπλα + σε",
    "change": "G→E → GE: spec meaning as option 1, close distractors, keyword to recall."
   },
   {
    "id": "1.2-09",
    "key": false,
    "type": "RECALL",
    "prompt": "Name them in Greek, with the article.",
    "parts": [
     {
      "cue": "room",
      "answers": [
       "το δωμάτιο"
      ]
     },
     {
      "cue": "kitchen",
      "answers": [
       "η κουζίνα"
      ]
     },
     {
      "cue": "view",
      "answers": [
       "η θέα"
      ]
     },
     {
      "cue": "key",
      "answers": [
       "το κλειδί"
      ]
     },
     {
      "cue": "stairs (singular)",
      "answers": [
       "η σκάλα"
      ]
     }
    ],
    "tests": "story vocabulary",
    "change": "One part per word (5 parts)."
   },
   {
    "id": "1.2-10",
    "key": false,
    "type": "FILL",
    "prompt": "Ελένη's phone is dying.",
    "sentence": "Η Ελένη {1} {2}, γιατί δεν έχει βαλίτσα.",
    "gaps": [
     {
      "cue": "wants",
      "answers": [
       "θέλει"
      ]
     },
     {
      "cue": "a charger",
      "answers": [
       "έναν φορτιστή"
      ]
     }
    ],
    "tests": "ένα(ν) + acc. -η",
    "change": "Removed Greek hint [θέλω]; cue now [wants]."
   },
   {
    "id": "1.2-11",
    "key": false,
    "type": "EG",
    "prompt": "(as Dad) I am from Βασαράς, but I live in Chicago (Σικάγο).",
    "answers": [
     "Είμαι από τον Βασαρά, αλλά μένω στο Σικάγο.",
     "Είμαι από τον Βασαρά, αλλά ζω στο Σικάγο."
    ],
    "tests": "ο Βασαράς → τον Βασαρά",
    "change": "Place names given in Greek (nominative); ζω also accepted for 'live'."
   },
   {
    "id": "1.2-12",
    "key": false,
    "type": "GE",
    "speaker": "stelios",
    "say": "«Α! Βασαράς! Ξέρω τον αδερφό σας, τον φούρναρη!»",
    "options": [
     "Ah! Vassaras! I know your brother, the baker!",
     "Ah! Vassaras! I know your brother, the butcher!",
     "Ah! Vassaras! I know your father, the baker!",
     "Ah! Vassaras! I don't know your brother, the baker!"
    ],
    "keyword": {
     "cue": "the baker (as in the line, with article)",
     "answers": [
      "τον φούρναρη"
     ]
    },
    "tests": "acc. apposition",
    "change": "G→E → GE: spec meaning as option 1, close distractors, keyword to recall."
   },
   {
    "id": "1.2-13",
    "key": false,
    "type": "ORDER",
    "prompt": "Στέλιος tells you where your room is. Put the words in order.",
    "hint": "(two words are extra)",
    "tiles": [
     "είναι",
     "όροφο",
     "Το",
     "τον",
     "στον",
     "δωμάτιό",
     "ο",
     "έκτο",
     "μας"
    ],
    "answers": [
     "Το δωμάτιό μας είναι στον έκτο όροφο."
    ],
    "tests": "word order; extra accent before μας",
    "change": ""
   },
   {
    "id": "1.2-14",
    "key": false,
    "type": "FILL",
    "speaker": "stelios",
    "prompt": "Στέλιος holds up two keys.",
    "sentence": "«Θέλετε {1};»",
    "gaps": [
     {
      "cue": "the keys",
      "answers": [
       "τα κλειδιά"
      ]
     }
    ],
    "tests": "neuter plural",
    "change": "CHOICE → FILL with English cue."
   }
  ],
  "outcomes": {
   "A": {
    "text": "Two rooms on the sixth floor with a view of the Acropolis. Ελένη takes 40 photos.",
    "effects": [
     {
      "add": "mood",
      "by": 1
     }
    ]
   },
   "B": {
    "text": "Booking found, but the only room left is on the ground floor next to the kitchen. Onions at 6 a.m.",
    "effects": [
     {
      "add": "mood",
      "by": -1
     }
    ]
   },
   "C": {
    "text": "Στέλιος finds a booking for «κύριος Παπαδάκης» and the family is given a room meant for a different family.",
    "effects": [],
    "next": "R1.2"
   }
  }
 },
 {
  "id": "1.3",
  "chapter": 1,
  "title": "Βράδυ στην Πλάκα",
  "subtitle": "dinner with Μαρία",
  "recovery": false,
  "bg": "1.3",
  "situation": "Cousin Μαρία texts directions to a taverna, «Η Αυλή». The family has to follow them through the maze of Πλάκα, then order for everyone.",
  "narration": [
   {
    "text": "Mom holds the map upside down."
   },
   {
    "text": "Dad wants to ask every stranger."
   },
   {
    "text": "Ελένη's phone is at 12%."
   }
  ],
  "cast": {
   "left": "maria",
   "right": "giannis"
  },
  "items": [
   {
    "id": "1.3-01",
    "key": false,
    "type": "GE",
    "speaker": "maria",
    "prompt": "Μαρία's text:",
    "say": "«Η ταβέρνα είναι πίσω από την εκκλησία, απέναντι από ένα περίπτερο.»",
    "options": [
     "The taverna is behind the church, opposite a kiosk.",
     "The taverna is in front of the church, opposite a kiosk.",
     "The taverna is behind the church, next to a kiosk.",
     "The taverna is behind the museum, opposite a kiosk."
    ],
    "keyword": {
     "cue": "behind the church (as in the line)",
     "answers": [
      "πίσω από την εκκλησία"
     ]
    },
    "tests": "πίσω / απέναντι + από",
    "change": "G→E → GE: spec meaning as option 1, close distractors, keyword to recall."
   },
   {
    "id": "1.3-02",
    "key": false,
    "type": "FILL",
    "prompt": "Where is everyone? Fill in the gap.",
    "sentence": "Η μαμά είναι μέσα {1}.",
    "gaps": [
     {
      "cue": "the museum (linking word + article + noun)",
      "answers": [
       "στο μουσείο"
      ]
     }
    ],
    "tests": "μέσα + σε",
    "change": "CHOICE → FILL; cue asks for the linking word + article + noun."
   },
   {
    "id": "1.3-03",
    "key": false,
    "type": "FILL",
    "prompt": "Where is everyone? Fill in the gap.",
    "sentence": "Ο Γιάννης περιμένει έξω {1}.",
    "gaps": [
     {
      "cue": "the hotel (linking word + article + noun)",
      "answers": [
       "από το ξενοδοχείο"
      ]
     }
    ],
    "tests": "έξω + από",
    "change": "CHOICE → FILL; cue asks for the linking word + article + noun."
   },
   {
    "id": "1.3-04",
    "key": false,
    "type": "FILL",
    "prompt": "Where is everyone? Fill in the gap.",
    "sentence": "Ο πατέρας περιμένει δίπλα {1}.",
    "gaps": [
     {
      "cue": "the church (linking word + article + noun)",
      "answers": [
       "στην εκκλησία",
       "από την εκκλησία"
      ]
     }
    ],
    "tests": "δίπλα takes both",
    "change": "Removed Greek hint [+ η εκκλησία]; English cue, both constructions accepted."
   },
   {
    "id": "1.3-05",
    "key": true,
    "type": "EG",
    "prompt": "(to a stranger) Excuse me, is there a taverna «Η Αυλή» near here?",
    "answers": [
     "Συγγνώμη, υπάρχει μια ταβέρνα «Η Αυλή» εδώ κοντά;",
     "Συγγνώμη, υπάρχει μία ταβέρνα «Η Αυλή» εδώ κοντά;",
     "Συγγνώμη, υπάρχει καμιά ταβέρνα «Η Αυλή» εδώ κοντά;",
     "Συγγνώμη, υπάρχει καμία ταβέρνα «Η Αυλή» εδώ κοντά;",
     "Με συγχωρείτε, υπάρχει μια ταβέρνα «Η Αυλή» εδώ κοντά;",
     "Με συγχωρείτε, υπάρχει μία ταβέρνα «Η Αυλή» εδώ κοντά;",
     "Με συγχωρείτε, υπάρχει καμιά ταβέρνα «Η Αυλή» εδώ κοντά;",
     "Με συγχωρείτε, υπάρχει καμία ταβέρνα «Η Αυλή» εδώ κοντά;"
    ],
    "tests": "υπάρχει + nom.",
    "change": "Expanded «μια / καμιά» into full answers (μια/μία/καμιά/καμία); Με συγχωρείτε accepted."
   },
   {
    "id": "1.3-06",
    "key": false,
    "type": "GE",
    "prompt": "The stranger answers:",
    "say": "«Ναι, είναι ανάμεσα στο φαρμακείο και στο βιβλιοπωλείο.»",
    "options": [
     "Yes, it's between the pharmacy and the bookshop.",
     "Yes, it's between the pharmacy and the bakery.",
     "Yes, it's opposite the pharmacy and the bookshop.",
     "Yes, it's behind the pharmacy, next to the bookshop."
    ],
    "keyword": {
     "cue": "between (one word)",
     "answers": [
      "ανάμεσα"
     ]
    },
    "tests": "ανάμεσα + σε … και σε",
    "change": "G→E → GE: spec meaning as option 1, close distractors, keyword to recall."
   },
   {
    "id": "1.3-07",
    "key": false,
    "type": "FIX",
    "frame": "note",
    "from": "Dad",
    "text": "Η ταβέρνα είναι ανάμεσα το φαρμακείο και το βιβλιοπωλείο.",
    "errors": 2,
    "prompt": "Dad wrote the directions on a napkin. Fix his note.",
    "answers": [
     "Η ταβέρνα είναι ανάμεσα στο φαρμακείο και στο βιβλιοπωλείο."
    ],
    "tests": "ανάμεσα + σε",
    "change": "Wrote out the full corrected sentence."
   },
   {
    "id": "1.3-08",
    "key": false,
    "type": "REPLY",
    "speaker": "maria",
    "say": "«Γεια σας! Τι κάνετε; Πού είναι το ξενοδοχείο;»",
    "sayGloss": "Hi! How are you? Where's the hotel?",
    "prompt": "Say: Very well, thanks! It's in Πλάκα, below the Ακρόπολη.",
    "answers": [
     "Πολύ καλά, ευχαριστώ! Είναι στην Πλάκα, κάτω από την Ακρόπολη.",
     "Πολύ καλά, ευχαριστούμε! Είναι στην Πλάκα, κάτω από την Ακρόπολη."
    ],
    "tests": "κάτω + από",
    "change": "Names shown in Greek; ευχαριστούμε also accepted (answering for the family)."
   },
   {
    "id": "1.3-09",
    "key": false,
    "type": "GE",
    "prompt": "The waiter asks:",
    "say": "«Τι θα θέλατε;»",
    "options": [
     "What would you like?",
     "What did you want?",
     "What would you like to drink?",
     "Who would you like?"
    ],
    "keyword": {
     "cue": "would you like (as in the line)",
     "answers": [
      "θα θέλατε"
     ]
    },
    "tests": "θα θέλατε",
    "change": "G→E → GE: spec meaning as option 1, close distractors, keyword to recall."
   },
   {
    "id": "1.3-10",
    "key": true,
    "type": "EG",
    "prompt": "I would like a salad, an omelette and a toast for my sister.",
    "answers": [
     "Θα ήθελα μια σαλάτα, μια ομελέτα και ένα τοστ για την αδερφή μου.",
     "Θα ήθελα μια σαλάτα, μια ομελέτα και ένα τοστ για την αδελφή μου.",
     "Θα ήθελα μια σαλάτα, μια ομελέτα κι ένα τοστ για την αδερφή μου.",
     "Θα ήθελα μια σαλάτα, μια ομελέτα κι ένα τοστ για την αδελφή μου.",
     "Θα ήθελα μια σαλάτα, μία ομελέτα και ένα τοστ για την αδερφή μου.",
     "Θα ήθελα μια σαλάτα, μία ομελέτα και ένα τοστ για την αδελφή μου.",
     "Θα ήθελα μια σαλάτα, μία ομελέτα κι ένα τοστ για την αδερφή μου.",
     "Θα ήθελα μια σαλάτα, μία ομελέτα κι ένα τοστ για την αδελφή μου.",
     "Θα ήθελα μία σαλάτα, μια ομελέτα και ένα τοστ για την αδερφή μου.",
     "Θα ήθελα μία σαλάτα, μια ομελέτα και ένα τοστ για την αδελφή μου.",
     "Θα ήθελα μία σαλάτα, μια ομελέτα κι ένα τοστ για την αδερφή μου.",
     "Θα ήθελα μία σαλάτα, μια ομελέτα κι ένα τοστ για την αδελφή μου.",
     "Θα ήθελα μία σαλάτα, μία ομελέτα και ένα τοστ για την αδερφή μου.",
     "Θα ήθελα μία σαλάτα, μία ομελέτα και ένα τοστ για την αδελφή μου.",
     "Θα ήθελα μία σαλάτα, μία ομελέτα κι ένα τοστ για την αδερφή μου.",
     "Θα ήθελα μία σαλάτα, μία ομελέτα κι ένα τοστ για την αδελφή μου."
    ],
    "tests": "indefinite by gender; για + acc.",
    "change": "Accepted μια/μία, και/κι and αδερφή/αδελφή variants."
   },
   {
    "id": "1.3-11",
    "key": false,
    "type": "FILL",
    "prompt": "Order for the others.",
    "sentence": "Η Ελένη θέλει {1} και ο πατέρας {2} {3}.",
    "gaps": [
     {
      "cue": "water (no article)",
      "answers": [
       "νερό"
      ]
     },
     {
      "cue": "wants",
      "answers": [
       "θέλει"
      ]
     },
     {
      "cue": "a dessert",
      "answers": [
       "ένα γλυκό"
      ]
     }
    ],
    "tests": "mass noun; verb person",
    "change": "Removed Greek hint [θέλω]; cue now [wants]."
   },
   {
    "id": "1.3-12",
    "key": false,
    "type": "GE",
    "speaker": "maria",
    "say": "«Δε μου αρέσει η Πλάκα το βράδυ· λατρεύω την Πλάκα το πρωί.»",
    "options": [
     "I don't like Plaka in the evening; I love Plaka in the morning.",
     "I like Plaka in the evening; I love Plaka in the morning.",
     "I don't like Plaka in the morning; I love Plaka in the evening.",
     "I don't like Plaka in the evening; I love Plaka at noon."
    ],
    "keyword": {
     "cue": "I love (as in the line)",
     "answers": [
      "λατρεύω"
     ]
    },
    "tests": "αρέσει + nom. vs λατρεύω + acc.",
    "change": "G→E → GE: spec meaning as option 1, close distractors, keyword to recall."
   },
   {
    "id": "1.3-13",
    "key": false,
    "type": "FILL",
    "speaker": "maria",
    "prompt": "Μαρία tells you about her job.",
    "sentence": "«Είμαι γιατρός. Δουλεύω {1}.»",
    "gaps": [
     {
      "cue": "in a hospital (with 'a')",
      "answers": [
       "σε ένα νοσοκομείο",
       "σ' ένα νοσοκομείο"
      ]
     }
    ],
    "tests": "σε + indefinite",
    "change": "Expanded «σε ένα / σ' ένα» into two answers; cue says (with 'a')."
   },
   {
    "id": "1.3-14",
    "key": false,
    "type": "EG",
    "prompt": "How much is the bill?",
    "answers": [
     "Πόσο κάνει ο λογαριασμός;",
     "Πόσο είναι ο λογαριασμός;"
    ],
    "tests": "πόσο κάνει + nom.",
    "change": "Also accepted Πόσο είναι."
   },
   {
    "id": "1.3-15",
    "key": false,
    "type": "FILL",
    "prompt": "The waiter brings the bill.",
    "sentence": "«Κάνει {1} ευρώ.»",
    "gaps": [
     {
      "cue": "86 (words, not digits)",
      "answers": [
       "ογδόντα έξι"
      ]
     }
    ],
    "tests": "numbers",
    "change": ""
   }
  ],
  "outcomes": {
   "A": {
    "text": "A great dinner. Μαρία writes down the bus details for Sparti.",
    "effects": [
     {
      "add": "euros",
      "by": -86
     }
    ]
   },
   "B": {
    "text": "They sit down at the tourist taverna next door by mistake. Bad food, big bill.",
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
    "text": "They never find the taverna. At 11 p.m. they're lost, and Dad walks into a police station to ask the way.",
    "effects": [],
    "next": "R1.3"
   }
  }
 },
 {
  "id": "1.4",
  "chapter": 1,
  "title": "Το διαβατήριο",
  "subtitle": "the next morning",
  "recovery": false,
  "bg": "1.4",
  "situation": "The bus to Sparti leaves this morning. Dad can't find his passport. Everyone accuses everyone. Γιάννης has to ask Στέλιος.",
  "narration": [
   {
    "text": "Dad empties every pocket."
   },
   {
    "who": "mom",
    "text": "“Ask the hotel!”"
   },
   {
    "who": "eleni",
    "text": "“Why is it always us?”"
   }
  ],
  "cast": {
   "left": "stelios",
   "right": "giannis"
  },
  "items": [
   {
    "id": "1.4-01",
    "key": false,
    "type": "GE",
    "speaker": "dad",
    "say": "«Πού είναι το διαβατήριό μου; Δεν το βρίσκω!»",
    "options": [
     "Where is my passport? I can't find it!",
     "Where is your passport? I can't find it!",
     "Where is my passport? I found it!",
     "Where is my ticket? I can't find it!"
    ],
    "keyword": {
     "cue": "my passport (as in the line)",
     "answers": [
      "το διαβατήριό μου"
     ]
    },
    "tests": "object pronoun το",
    "change": "G→E → GE: spec meaning as option 1, close distractors, keyword to recall."
   },
   {
    "id": "1.4-02",
    "key": false,
    "type": "FILL",
    "prompt": "Mom: “Ask if Ελένη has it.”",
    "sentence": "«Ελένη, {1} {2};»",
    "gaps": [
     {
      "cue": "it",
      "answers": [
       "το"
      ]
     },
     {
      "cue": "do you have (you sg.)",
      "answers": [
       "έχεις"
      ]
     }
    ],
    "tests": "pronoun before the verb",
    "change": "Removed Greek hint [έχω, you sg.]; cues now [it] [do you have, sg.]."
   },
   {
    "id": "1.4-03",
    "key": false,
    "type": "CHOICE",
    "speaker": "eleni",
    "prompt": "«Όχι, δεν ____ έχω!»",
    "options": [
     "το",
     "τον",
     "την"
    ],
    "tests": "gender of το διαβατήριο",
    "change": "Kept as this scene's one CHOICE (typing 'it' again would repeat 1.4-02)."
   },
   {
    "id": "1.4-04",
    "key": true,
    "type": "EG",
    "speaker": "stelios",
    "prompt": "(to Στέλιος) Good morning! Is there any passport here? My father is looking for it.",
    "answers": [
     "Καλημέρα! Υπάρχει κανένα διαβατήριο εδώ; Ο πατέρας μου το ψάχνει.",
     "Καλημέρα! Υπάρχει εδώ κανένα διαβατήριο; Ο πατέρας μου το ψάχνει."
    ],
    "tests": "υπάρχει + κανένα; clitic",
    "change": "Cue now 'any passport' so κανένα is the required word."
   },
   {
    "id": "1.4-05",
    "key": false,
    "type": "GE",
    "speaker": "stelios",
    "say": "«Ποιο διαβατήριο; Έχω δύο εδώ: ένα αμερικάνικο κι ένα γαλλικό.»",
    "options": [
     "Which passport? I have two here: an American one and a French one.",
     "Whose passport? I have two here: an American one and a French one.",
     "Which passport? I have two here: an American one and a Greek one.",
     "Which passport? I have three here: an American one and a French one."
    ],
    "keyword": {
     "cue": "a French one (as in the line)",
     "answers": [
      "ένα γαλλικό"
     ]
    },
    "tests": "ποιο; reading adjectives",
    "change": "G→E → GE: spec meaning as option 1, close distractors, keyword to recall."
   },
   {
    "id": "1.4-06",
    "key": true,
    "type": "FILL",
    "speaker": "stelios",
    "prompt": "Point to the American passport.",
    "sentence": "«Θέλουμε {1}. {2} δεν είναι δικό μας.»",
    "gaps": [
     {
      "cue": "the one (neuter, with article)",
      "answers": [
       "το ένα"
      ]
     },
     {
      "cue": "The other (neuter, with article)",
      "answers": [
       "Το άλλο"
      ]
     }
    ],
    "tests": "ο ένας / ο άλλος, neuter",
    "change": "Added (neuter, with article) to the cues so the answer is unique."
   },
   {
    "id": "1.4-07",
    "key": false,
    "type": "GE",
    "speaker": "stelios",
    "say": "«Ήταν στο εστιατόριο, κάτω από ένα τραπέζι!»",
    "options": [
     "It was in the restaurant, under a table!",
     "It was in the restaurant, on a table!",
     "It is in the restaurant, under a table!",
     "It was in the kitchen, under a table!"
    ],
    "keyword": {
     "cue": "under a table (as in the line)",
     "answers": [
      "κάτω από ένα τραπέζι"
     ]
    },
    "tests": "ήταν; κάτω + από",
    "change": "G→E → GE: spec meaning as option 1, close distractors, keyword to recall."
   },
   {
    "id": "1.4-08",
    "key": false,
    "type": "FIX",
    "frame": "phone",
    "from": "Dad → Mom",
    "text": "Βρίσκω το διαβατήριο! Ήταν κάτω το τραπέζι.",
    "errors": 1,
    "prompt": "Fix Dad's message before Mom reads it.",
    "answers": [
     "Βρίσκω το διαβατήριο! Ήταν κάτω από το τραπέζι.",
     "Βρήκα το διαβατήριο! Ήταν κάτω από το τραπέζι."
    ],
    "tests": "κάτω + από",
    "change": "Wrote out the full text; also accept Βρήκα (the natural past) if the player fixes that too."
   },
   {
    "id": "1.4-09",
    "key": false,
    "type": "EG",
    "prompt": "What day is it today? — Today is Wednesday. The bus for Σπάρτη is today!",
    "answers": [
     "Τι μέρα είναι σήμερα; Σήμερα είναι Τετάρτη. Το λεωφορείο για τη Σπάρτη είναι σήμερα!",
     "Τι μέρα είναι σήμερα; Σήμερα έχουμε Τετάρτη. Το λεωφορείο για τη Σπάρτη είναι σήμερα!",
     "Τι μέρα έχουμε σήμερα; Σήμερα είναι Τετάρτη. Το λεωφορείο για τη Σπάρτη είναι σήμερα!",
     "Τι μέρα έχουμε σήμερα; Σήμερα έχουμε Τετάρτη. Το λεωφορείο για τη Σπάρτη είναι σήμερα!"
    ],
    "tests": "day as nom., no article; για + acc.",
    "change": "Σπάρτη shown in Greek (name); έχουμε accepted as well as είναι for the day."
   },
   {
    "id": "1.4-10",
    "key": false,
    "type": "FILL",
    "prompt": "Work out the days.",
    "sentence": "«Χτες {1} Τρίτη και αύριο {2} Πέμπτη.»",
    "gaps": [
     {
      "cue": "was",
      "answers": [
       "ήταν"
      ]
     },
     {
      "cue": "will be",
      "answers": [
       "θα είναι"
      ]
     }
    ],
    "tests": "είμαι past / future",
    "change": ""
   },
   {
    "id": "1.4-11",
    "key": false,
    "type": "REPLY",
    "speaker": "stelios",
    "say": "«Ξέρετε πού είναι το ΚΤΕΛ;»",
    "sayGloss": "Do you know where the KTEL (bus station) is?",
    "prompt": "Say: No, we don't know. Is it far from here?",
    "answers": [
     "Όχι, δεν ξέρουμε. Είναι μακριά από εδώ;"
    ],
    "tests": "μακριά + από",
    "change": ""
   },
   {
    "id": "1.4-12",
    "key": false,
    "type": "GE",
    "speaker": "stelios",
    "say": "«Δεν είναι μακριά. Είναι κοντά στο μετρό.»",
    "options": [
     "It isn't far. It's near the metro.",
     "It isn't far. It's next to the metro.",
     "It isn't far. It's opposite the metro.",
     "It's far. It isn't near the metro."
    ],
    "keyword": {
     "cue": "near the metro (as in the line)",
     "answers": [
      "κοντά στο μετρό"
     ]
    },
    "tests": "κοντά + σε",
    "change": "G→E → GE: spec meaning as option 1, close distractors, keyword to recall."
   },
   {
    "id": "1.4-13",
    "key": false,
    "type": "ORDER",
    "prompt": "Who is waiting for whom? Put the words in order.",
    "hint": "(one word is extra)",
    "tiles": [
     "περιμένει",
     "Ο",
     "τον",
     "Στέλιος",
     "πατέρα",
     "μου",
     "έξω",
     "από",
     "το",
     "ξενοδοχείο",
     "ο"
    ],
    "answers": [
     "Ο Στέλιος περιμένει τον πατέρα μου έξω από το ξενοδοχείο.",
     "Ο Στέλιος περιμένει έξω από το ξενοδοχείο τον πατέρα μου."
    ],
    "tests": "subject vs object article",
    "change": "Also accepted the order with the place before the object."
   }
  ],
  "outcomes": {
   "A": {
    "text": "Στέλιος hands over the right passport. They catch the 10:00 bus.",
    "effects": [
     {
      "set": "passport",
      "to": "ok"
     }
    ]
   },
   "B": {
    "text": "Passport found, but they miss the 10:00 bus and wait two hours for the next.",
    "effects": [
     {
      "add": "mood",
      "by": -1
     },
     {
      "flag": "later_bus"
     }
    ]
   },
   "C": {
    "text": "Στέλιος hands the American passport to a French guest by mistake, and it ends up at the police station.",
    "effects": [
     {
      "set": "passport",
      "to": "at_police"
     }
    ],
    "next": "R1.4"
   }
  }
 },
 {
  "id": "R1.1",
  "chapter": 1,
  "title": "Το γραφείο αποσκευών",
  "subtitle": "the baggage office",
  "recovery": true,
  "from": "1.1",
  "bg": "R1.1",
  "situation": "The next morning, back at the airport. Κύριος Πέτρος says the suitcase is in Rhodes. Γιάννης has one chance to redirect it.",
  "narration": [
   {
    "text": "The next morning, Γιάννης is back at the baggage office."
   },
   {
    "text": "Κύριος Πέτρος looks at his screen and sighs."
   }
  ],
  "cast": {
   "left": "petros",
   "right": "giannis"
  },
  "items": [
   {
    "id": "R1.1-01",
    "key": false,
    "type": "GE",
    "speaker": "petros",
    "say": "«Η βαλίτσα σας είναι στη Ρόδο.»",
    "options": [
     "Your suitcase is in Rhodes.",
     "Our suitcase is in Rhodes.",
     "Your suitcase was in Rhodes.",
     "Your suitcase is in Crete."
    ],
    "keyword": {
     "cue": "in Rhodes (as in the line)",
     "answers": [
      "στη Ρόδο"
     ]
    },
    "tests": "η Ρόδος → στη Ρόδο",
    "change": "G→E → GE: spec meaning as option 1, close distractors, keyword to recall."
   },
   {
    "id": "R1.1-02",
    "key": true,
    "type": "EG",
    "speaker": "petros",
    "prompt": "No! Our hotel is in Athens, not in Rhodes!",
    "answers": [
     "Όχι! Το ξενοδοχείο μας είναι στην Αθήνα, όχι στη Ρόδο!"
    ],
    "tests": "σε + article",
    "change": ""
   },
   {
    "id": "R1.1-03",
    "key": false,
    "type": "FILL",
    "prompt": "Tell Πέτρος where the family will be.",
    "sentence": "«Θα είμαστε {1} την Τετάρτη και {2} την Παρασκευή.»",
    "gaps": [
     {
      "cue": "in Σπάρτη",
      "answers": [
       "στη Σπάρτη"
      ]
     },
     {
      "cue": "in Βασαράς",
      "answers": [
       "στον Βασαρά"
      ]
     }
    ],
    "tests": "place-name gender",
    "change": "Place names given in Greek nominative (names, not vocabulary)."
   },
   {
    "id": "R1.1-04",
    "key": false,
    "type": "FILL",
    "prompt": "Ask him to send it on.",
    "sentence": "«Μπορείτε να τη στείλετε {1} Σπάρτη;»",
    "gaps": [
     {
      "cue": "to (+ article)",
      "answers": [
       "στη"
      ]
     }
    ],
    "tests": "σε + fem.",
    "change": "CHOICE → FILL with English cue."
   },
   {
    "id": "R1.1-05",
    "key": false,
    "type": "EG",
    "prompt": "She doesn't have a charger, a book or a dictionary!",
    "answers": [
     "Δεν έχει φορτιστή, βιβλίο ή λεξικό!",
     "Δεν έχει τον φορτιστή, το βιβλίο ή το λεξικό!",
     "Δεν έχει ούτε φορτιστή ούτε βιβλίο ούτε λεξικό!"
    ],
    "tests": "negation; no article in a general list",
    "change": "Expanded the optional articles into full answers (none, or all three); added ούτε … ούτε."
   },
   {
    "id": "R1.1-06",
    "key": false,
    "type": "GE",
    "speaker": "petros",
    "say": "«Εντάξει. Θα είναι στη Σπάρτη την Πέμπτη.»",
    "options": [
     "OK. It will be in Sparti on Thursday.",
     "OK. It will be in Sparti on Tuesday.",
     "OK. It was in Sparti on Thursday.",
     "OK. It will be in Sparti on Friday."
    ],
    "keyword": {
     "cue": "on Thursday (as in the line)",
     "answers": [
      "την Πέμπτη"
     ]
    },
    "tests": "future; day acc.",
    "change": "G→E → GE: spec meaning as option 1, close distractors, keyword to recall."
   },
   {
    "id": "R1.1-07",
    "key": false,
    "type": "RECALL",
    "prompt": "Name them in Greek, with the article.",
    "parts": [
     {
      "cue": "flight",
      "answers": [
       "η πτήση"
      ]
     },
     {
      "cue": "airport",
      "answers": [
       "το αεροδρόμιο"
      ]
     },
     {
      "cue": "suitcase",
      "answers": [
       "η βαλίτσα"
      ]
     },
     {
      "cue": "baggage office",
      "answers": [
       "το γραφείο αποσκευών"
      ]
     }
    ],
    "tests": "vocabulary",
    "change": "One part per word (4 parts)."
   }
  ],
  "results": {
   "pass": {
    "text": "Κύριος Πέτρος redirects the suitcase. It will catch up with the family on the way.",
    "effects": [
     {
      "set": "suitcase",
      "to": "delayed"
     }
    ]
   },
   "fail": {
    "text": "The suitcase stays in Rhodes. Maybe someone there will find it.",
    "effects": [
     {
      "set": "suitcase",
      "to": "in_rhodes"
     }
    ]
   }
  }
 },
 {
  "id": "R1.2",
  "chapter": 1,
  "title": "Ποιος είστε;",
  "subtitle": "who are you?",
  "recovery": true,
  "from": "1.2",
  "bg": "R1.2",
  "situation": "The family is standing in a room booked for «κύριος Παπαδάκης» from Crete. Γιάννης, speaking for Dad, has to prove who they are.",
  "narration": [
   {
    "text": "The family is already unpacking in someone else's room."
   },
   {
    "text": "Στέλιος knocks, holding a booking for «κύριος Παπαδάκης»."
   }
  ],
  "cast": {
   "left": "stelios",
   "right": "giannis"
  },
  "items": [
   {
    "id": "R1.2-01",
    "key": false,
    "type": "GE",
    "speaker": "stelios",
    "say": "«Είστε ο κύριος Παπαδάκης;»",
    "options": [
     "Are you Mr Papadakis?",
     "Is he Mr Papadakis?",
     "Where is Mr Papadakis?",
     "Are you Mrs Papadaki?"
    ],
    "keyword": {
     "cue": "are you (polite, as in the line)",
     "answers": [
      "είστε"
     ]
    },
    "tests": "είμαι + nom.",
    "change": "G→E → GE: spec meaning as option 1, close distractors, keyword to recall."
   },
   {
    "id": "R1.2-02",
    "key": true,
    "type": "REPLY",
    "speaker": "stelios",
    "say": "«Είστε ο κύριος Παπαδάκης;»",
    "sayGloss": "Are you Mr Papadakis?",
    "prompt": "(as Dad) Say: No, I'm not Mr Παπαδάκης. I'm Γιώργος Παπαδόπουλος.",
    "answers": [
     "Όχι, δεν είμαι ο κύριος Παπαδάκης. Είμαι ο Γιώργος Παπαδόπουλος."
    ],
    "tests": "είμαι + nom. with article",
    "change": "Names shown in Greek."
   },
   {
    "id": "R1.2-03",
    "key": false,
    "type": "FILL",
    "prompt": "Explain the mix-up.",
    "sentence": "«Ο κύριος Παπαδάκης {1} από την Κρήτη· εμείς {2} από την Αμερική.»",
    "gaps": [
     {
      "cue": "is",
      "answers": [
       "είναι"
      ]
     },
     {
      "cue": "are",
      "answers": [
       "είμαστε"
      ]
     }
    ],
    "tests": "verb person",
    "change": "Removed Greek hints [είμαι]; cues now [is] [are]."
   },
   {
    "id": "R1.2-04",
    "key": false,
    "type": "EG",
    "speaker": "stelios",
    "prompt": "Here is my passport.",
    "hint": "(handing it over)",
    "answers": [
     "Ορίστε το διαβατήριό μου."
    ],
    "tests": "ορίστε + noun; accent before μου",
    "change": "Added hint (handing it over) so the answer is ορίστε."
   },
   {
    "id": "R1.2-05",
    "key": false,
    "type": "FILL",
    "prompt": "Explain who you are looking for.",
    "sentence": "«Ψάχνουμε {1} κύριο Παπαδόπουλο.»",
    "gaps": [
     {
      "cue": "the",
      "answers": [
       "τον"
      ]
     }
    ],
    "tests": "ψάχνω + acc.",
    "change": "CHOICE → FILL with English cue."
   },
   {
    "id": "R1.2-06",
    "key": false,
    "type": "GE",
    "speaker": "stelios",
    "say": "«Συγγνώμη! Το δωμάτιό σας είναι στον έκτο όροφο.»",
    "options": [
     "Sorry! Your room is on the sixth floor.",
     "Sorry! Our room is on the sixth floor.",
     "Sorry! Your room is on the seventh floor.",
     "Sorry! Your room is on the first floor."
    ],
    "keyword": {
     "cue": "your room (as in the line)",
     "answers": [
      "το δωμάτιό σας"
     ]
    },
    "tests": "ordinal",
    "change": "G→E → GE: spec meaning as option 1, close distractors, keyword to recall."
   }
  ],
  "results": {
   "pass": {
    "text": "Sorted out, but the only room left is on the ground floor next to the kitchen. Onions at 6 a.m.",
    "effects": [
     {
      "add": "mood",
      "by": -1
     }
    ]
   },
   "fail": {
    "text": "The family spends the first night on the lobby sofas.",
    "effects": [
     {
      "add": "mood",
      "by": -2
     }
    ]
   }
  }
 },
 {
  "id": "R1.3",
  "chapter": 1,
  "title": "Στο αστυνομικό τμήμα",
  "subtitle": "at the police station",
  "recovery": true,
  "from": "1.3",
  "bg": "R1.3",
  "situation": "11 p.m., lost in Πλάκα. A police officer helps, if Γιάννης can explain.",
  "narration": [
   {
    "text": "11 p.m. Every street in Πλάκα looks the same."
   },
   {
    "text": "Dad walks straight into a police station to ask the way."
   }
  ],
  "cast": {
   "left": "officer",
   "right": "giannis"
  },
  "items": [
   {
    "id": "R1.3-01",
    "key": false,
    "type": "GE",
    "speaker": "officer",
    "say": "«Καλησπέρα. Τι θέλετε; Έχετε κανένα πρόβλημα;»",
    "options": [
     "Good evening. What do you want? Do you have a problem?",
     "Good night. What do you want? Do you have a problem?",
     "Good evening. What do you want? Do you have a passport?",
     "Good evening. Who do you want? Do you have a problem?"
    ],
    "keyword": {
     "cue": "a problem (as in the line)",
     "answers": [
      "κανένα πρόβλημα"
     ]
    },
    "tests": "κανένα",
    "change": "G→E → GE: spec meaning as option 1, close distractors, keyword to recall."
   },
   {
    "id": "R1.3-02",
    "key": true,
    "type": "EG",
    "speaker": "officer",
    "prompt": "We're looking for our hotel. It's in Πλάκα, on Κυδαθηναίων Street.",
    "answers": [
     "Ψάχνουμε το ξενοδοχείο μας. Είναι στην Πλάκα, στην οδό Κυδαθηναίων."
    ],
    "tests": "ψάχνω + acc.; η οδός",
    "change": "Place names shown in Greek (names, not vocabulary)."
   },
   {
    "id": "R1.3-03",
    "key": false,
    "type": "GE",
    "speaker": "officer",
    "say": "«Είναι κοντά! Είναι πίσω από το μουσείο, απέναντι από ένα φαρμακείο.»",
    "options": [
     "It's close! It's behind the museum, opposite a pharmacy.",
     "It's close! It's in front of the museum, opposite a pharmacy.",
     "It's close! It's behind the museum, next to a pharmacy.",
     "It's far! It's behind the museum, opposite a pharmacy."
    ],
    "keyword": {
     "cue": "opposite a pharmacy (as in the line)",
     "answers": [
      "απέναντι από ένα φαρμακείο"
     ]
    },
    "tests": "place adverbs",
    "change": "G→E → GE: spec meaning as option 1, close distractors, keyword to recall."
   },
   {
    "id": "R1.3-04",
    "key": false,
    "type": "FILL",
    "prompt": "Repeat the directions.",
    "sentence": "«Το ξενοδοχείο είναι {1} από {2}.»",
    "gaps": [
     {
      "cue": "behind",
      "answers": [
       "πίσω"
      ]
     },
     {
      "cue": "the museum",
      "answers": [
       "το μουσείο"
      ]
     }
    ],
    "tests": "πίσω από + acc.",
    "change": ""
   },
   {
    "id": "R1.3-05",
    "key": false,
    "type": "FILL",
    "prompt": "The officer offers to walk you there.",
    "sentence": "«Ο αστυνομικός {1} συνοδεύει στο ξενοδοχείο.»",
    "gaps": [
     {
      "cue": "us",
      "answers": [
       "μας"
      ]
     }
    ],
    "tests": "clitic",
    "change": "CHOICE → FILL with English cue [us]."
   },
   {
    "id": "R1.3-06",
    "key": false,
    "type": "EG",
    "speaker": "officer",
    "prompt": "Thank you very much! Good night!",
    "hint": "(from all of us; polite)",
    "answers": [
     "Ευχαριστούμε πολύ! Καληνύχτα σας!"
    ],
    "tests": "greetings, plural",
    "change": "Hint now (from all of us; polite) so the answer is unique."
   }
  ],
  "results": {
   "pass": {
    "text": "Back at the hotel by midnight, with a souvlaki each.",
    "effects": [
     {
      "add": "euros",
      "by": -20
     }
    ]
   },
   "fail": {
    "text": "They finally get back at 2 a.m.",
    "effects": [
     {
      "add": "mood",
      "by": -2
     }
    ]
   }
  }
 },
 {
  "id": "R1.4",
  "chapter": 1,
  "title": "Η δήλωση",
  "subtitle": "the passport report",
  "recovery": true,
  "from": "1.4",
  "bg": "R1.4",
  "situation": "At the police station, reporting the missing passport.",
  "narration": [
   {
    "text": "At the police station, Γιάννης reports the missing passport."
   },
   {
    "text": "The officer pulls out a very long form."
   }
  ],
  "cast": {
   "left": "officer",
   "right": "giannis"
  },
  "items": [
   {
    "id": "R1.4-01",
    "key": false,
    "type": "GE",
    "speaker": "officer",
    "say": "«Τι χάσατε; Πού; Πότε;»",
    "options": [
     "What did you lose? Where? When?",
     "What did you find? Where? When?",
     "What did you lose? Where? Why?",
     "Who did you lose? Where? When?"
    ],
    "keyword": {
     "cue": "did you lose (as in the line)",
     "answers": [
      "χάσατε"
     ]
    },
    "tests": "question words",
    "change": "G→E → GE: spec meaning as option 1, close distractors, keyword to recall."
   },
   {
    "id": "R1.4-02",
    "key": true,
    "type": "EG",
    "speaker": "officer",
    "prompt": "My father is looking for his passport. It's an American passport.",
    "answers": [
     "Ο πατέρας μου ψάχνει το διαβατήριό του. Είναι ένα αμερικάνικο διαβατήριο.",
     "Ο πατέρας μου ψάχνει το διαβατήριό του. Είναι ένα αμερικανικό διαβατήριο.",
     "Ο πατέρας μου ψάχνει το διαβατήριό του. Είναι αμερικάνικο διαβατήριο.",
     "Ο πατέρας μου ψάχνει το διαβατήριό του. Είναι αμερικανικό διαβατήριο."
    ],
    "tests": "ψάχνω + acc.; possessive",
    "change": "Accepted αμερικάνικο/αμερικανικό and the version without ένα."
   },
   {
    "id": "R1.4-03",
    "key": false,
    "type": "FILL",
    "speaker": "officer",
    "prompt": "The officer fills in the form.",
    "sentence": "«Πώς {1} λένε τον πατέρα σας;»",
    "gaps": [
     {
      "cue": "him",
      "answers": [
       "τον"
      ]
     }
    ],
    "tests": "clitic doubling",
    "change": ""
   },
   {
    "id": "R1.4-04",
    "key": false,
    "type": "REPLY",
    "speaker": "officer",
    "say": "«Πώς τον λένε τον πατέρα σας;»",
    "sayGloss": "What's your father's name?",
    "prompt": "Say: His name is Γιώργος Παπαδόπουλος and he was born in Βασαράς.",
    "hint": "(say: they call him …)",
    "answers": [
     "Τον λένε Γιώργο Παπαδόπουλο και γεννήθηκε στον Βασαρά."
    ],
    "tests": "λένε + acc.; στον Βασαρά",
    "change": "Names given in Greek nominative; hint (say: they call him …) makes the answer unique."
   },
   {
    "id": "R1.4-05",
    "key": false,
    "type": "GE",
    "speaker": "officer",
    "say": "«Έχουμε ένα διαβατήριο εδώ από ένα ξενοδοχείο στην Πλάκα. Είναι αυτό;»",
    "options": [
     "We have a passport here from a hotel in Plaka. Is it this one?",
     "We have a passport here from a restaurant in Plaka. Is it this one?",
     "We have two passports here from a hotel in Plaka. Is it this one?",
     "You have a passport here from a hotel in Plaka. Is it this one?"
    ],
    "keyword": {
     "cue": "this one (as in the line)",
     "answers": [
      "αυτό"
     ]
    },
    "tests": "demonstrative",
    "change": "G→E → GE: spec meaning as option 1, close distractors, keyword to recall."
   },
   {
    "id": "R1.4-06",
    "key": false,
    "type": "REPLY",
    "speaker": "officer",
    "say": "«Είναι αυτό;»",
    "sayGloss": "Is it this one?",
    "prompt": "Say: Yes, it's this one! Thank you!",
    "hint": "(from all of us)",
    "answers": [
     "Ναι, αυτό είναι! Ευχαριστούμε!",
     "Ναι, είναι αυτό! Ευχαριστούμε!"
    ],
    "tests": "αυτό",
    "change": "Hint (from all of us) fixes ευχαριστούμε; both word orders accepted."
   },
   {
    "id": "R1.4-07",
    "key": false,
    "type": "FILL",
    "prompt": "Text Mom the good news.",
    "sentence": "«Ο πατέρας μου {1} πάλι {2}.»",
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
     }
    ],
    "tests": "έχω + acc.",
    "change": "Cue [have] → [has]."
   }
  ],
  "results": {
   "pass": {
    "text": "The passport is back, but they miss the 10:00 bus and take the later one.",
    "effects": [
     {
      "set": "passport",
      "to": "ok"
     },
     {
      "flag": "later_bus"
     }
    ]
   },
   "fail": {
    "text": "The passport is gone. Dad will need his Greek ID card later in the trip.",
    "effects": [
     {
      "set": "passport",
      "to": "lost"
     }
    ]
   }
  }
 }
];
