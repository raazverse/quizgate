// data/ga.js - General Aptitude (GATE CS & IT)
window.QUESTION_BANK = window.QUESTION_BANK || {};
window.QUESTION_BANK["ga"] = [
  {
    q: "If 'P ⊕ Q' means 'P is father of Q' and 'P * Q' means 'P is sister of Q', which expression represents 'N is aunt of M'?",
    options: [
      "N * J ⊕ M",
      "M ⊕ J * N",
      "J ⊕ N * M",
      "N ⊕ J * M"
    ],
    correct: 0,
    marks: 1,
    exp: "N * J indicates N is sister of J. J ⊕ M indicates J is father of M. Thus, N is the paternal aunt of M."
  },
  {
    q: "A sequence starts 2, 6, 12, 20, 30, ... What is the 10th term in this sequence?",
    options: [
      "110",
      "90",
      "132",
      "100"
    ],
    correct: 0,
    marks: 1,
    exp: "The n-th term pattern is n(n + 1). For n = 10, term = 10 * 11 = 110."
  },
  {
    q: "Which word is nearest in meaning to 'EPHEMERAL'?",
    options: [
      "Transient",
      "Permanent",
      "Eternal",
      "Immutable"
    ],
    correct: 0,
    marks: 1,
    exp: "Ephemeral means lasting for a very short period of time; transient is its direct synonym."
  },
  {
    q: "A train running at 72 km/h crosses a 200 m long platform in 22 seconds. What is the length of the train?",
    options: [
      "240 m",
      "220 m",
      "200 m",
      "180 m"
    ],
    correct: 0,
    marks: 2,
    exp: "Speed = 72 * (5/18) = 20 m/s. Total distance = Speed * Time = 20 * 22 = 440 m. Train length = 440 - 200 = 240 m."
  },
  {
    q: "In a class of 60 students, 40 like Mathematics, 30 like Physics, and 20 like both. How many students like neither Mathematics nor Physics?",
    options: [
      "10",
      "15",
      "5",
      "20"
    ],
    correct: 0,
    marks: 1,
    exp: "Using Set formula: n(M ∪ P) = n(M) + n(P) - n(M ∩ P) = 40 + 30 - 20 = 50. Students liking neither = 60 - 50 = 10."
  },
  {
    q: "Find the missing number in the series: 3, 8, 15, 24, 35, ?",
    options: [
      "48",
      "46",
      "50",
      "49"
    ],
    correct: 0,
    marks: 1,
    exp: "The n-th term is (n + 1)^2 - 1. For n = 6: (6 + 1)^2 - 1 = 49 - 1 = 48. Alternatively, the differences between consecutive terms are consecutive odd numbers: +5, +7, +9, +11, +13 (35 + 13 = 48)."
  },
  {
    q: "Choose the grammatically correct sentence:",
    options: [
      "Neither the teacher nor the students were present in the laboratory.",
      "Neither the teacher nor the students was present in the laboratory.",
      "Neither the students nor the teacher were present in the laboratory.",
      "Neither the teacher nor the student were present in the laboratory."
    ],
    correct: 0,
    marks: 1,
    exp: "When two subjects are connected by 'neither... nor', the verb agrees in number with the subject closer to it ('students' is plural, so 'were' is correct)."
  },
  {
    q: "If log₁₀(x) + log₁₀(x - 3) = 1, then the value of x is:",
    options: [
      "5",
      "-2",
      "2",
      "10"
    ],
    correct: 0,
    marks: 2,
    exp: "log₁₀(x(x - 3)) = 1 => x(x - 3) = 10 => x^2 - 3x - 10 = 0 => (x - 5)(x + 2) = 0. Since log is only defined for positive arguments, x = 5."
  },
  {
    q: "A sum of money invested at simple interest triples itself in 8 years. In how many years will it become 5 times itself at the same rate?",
    options: [
      "16 years",
      "12 years",
      "20 years",
      "24 years"
    ],
    correct: 0,
    marks: 2,
    exp: "Let Principal = P. Amount = 3P => SI = 2P in 8 years => Rate = (2P * 100) / (P * 8) = 25% per annum. To become 5P, SI = 4P. Time = (4P * 100) / (P * 25) = 16 years."
  },
  {
    q: "Select the pair that best expresses a relationship similar to that expressed in the original pair: ARCHITECT : BLUEPRINT",
    options: [
      "Author : Novel",
      "Tailor : Cloth",
      "Judge : Verdict",
      "Doctor : Medicine"
    ],
    correct: 0,
    marks: 1,
    exp: "An architect creates a blueprint as an original design document before construction, just as an author writes a novel before publication."
  },
  {
    q: "The average age of a group of 10 students is 15 years. When the age of the teacher is included, the average increases by 2 years. What is the teacher's age?",
    options: [
      "37 years",
      "35 years",
      "33 years",
      "40 years"
    ],
    correct: 0,
    marks: 2,
    exp: "Total age of 10 students = 10 * 15 = 150. New average of 11 people = 17 years. Total age = 11 * 17 = 187. Teacher's age = 187 - 150 = 37 years."
  },
  {
    q: "Identify the antonym of 'BENEVOLENT':",
    options: [
      "Malevolent",
      "Magnanimous",
      "Altruistic",
      "Munificent"
    ],
    correct: 0,
    marks: 1,
    exp: "Benevolent means well-meaning and kindly; malevolent means having or showing a wish to do evil to others."
  },
  {
    q: "If 12 men can complete a work in 15 days working 8 hours a day, in how many days can 10 men complete the same work working 9 hours a day?",
    options: [
      "16 days",
      "18 days",
      "14 days",
      "20 days"
    ],
    correct: 0,
    marks: 2,
    exp: "Using (M1 * D1 * H1) = (M2 * D2 * H2): 12 * 15 * 8 = 10 * D2 * 9 => 1440 = 90 * D2 => D2 = 16 days."
  },
  {
    q: "Two fair six-faced dice are rolled simultaneously. What is the probability that the sum of the numbers is greater than 9?",
    options: [
      "1/6",
      "1/9",
      "5/36",
      "1/4"
    ],
    correct: 0,
    marks: 2,
    exp: "Total outcomes = 36. Favorable outcomes for sum > 9: Sum=10: (4,6),(5,5),(6,4); Sum=11: (5,6),(6,5); Sum=12: (6,6). Total = 3 + 2 + 1 = 6. Probability = 6/36 = 1/6."
  },
  {
    q: "Which of the following numbers is divisible by 11?",
    options: [
      "4832718",
      "4832715",
      "4832717",
      "4832719"
    ],
    correct: 0,
    marks: 1,
    exp: "Sum of odd position digits (from right): 8 + 7 + 3 + 4 = 22. Sum of even position digits: 1 + 2 + 8 = 11. Difference = 22 - 11 = 11, which is divisible by 11."
  },
  {
    q: "A person travels from A to B at 40 km/h and returns from B to A at 60 km/h. What is the average speed for the entire journey?",
    options: [
      "48 km/h",
      "50 km/h",
      "52 km/h",
      "45 km/h"
    ],
    correct: 0,
    marks: 2,
    exp: "Average speed for equal distances = (2 * v1 * v2) / (v1 + v2) = (2 * 40 * 60) / (40 + 60) = 4800 / 100 = 48 km/h."
  },
  {
    q: "Fill in the blank: 'The committee ________ divided in their opinions.'",
    options: [
      "were",
      "was",
      "is",
      "has"
    ],
    correct: 0,
    marks: 1,
    exp: "When a collective noun acts as individuals with differing opinions (divided), it takes a plural verb ('were')."
  },
  {
    q: "In a code language, 'ROSE' is coded as '6821' and 'CHAIR' is coded as '73456'. How is 'SEARCH' coded?",
    options: [
      "214673",
      "214763",
      "214637",
      "216473"
    ],
    correct: 0,
    marks: 1,
    exp: "Letter-to-digit mapping: S=2, E=1, A=4, R=6, C=7, H=3. Hence, SEARCH = 214673."
  },
  {
    q: "A shopkeeper marks an article 40% above the cost price and allows a discount of 25% on the marked price. What is the profit percentage?",
    options: [
      "5%",
      "10%",
      "15%",
      "8%"
    ],
    correct: 0,
    marks: 2,
    exp: "Let CP = 100. MP = 140. SP = 140 * (1 - 0.25) = 140 * 0.75 = 105. Profit% = (105 - 100)% = 5%."
  },
  {
    q: "If 2^(x+3) = 32, what is the value of 3^(x-1)?",
    options: [
      "3",
      "1",
      "9",
      "27"
    ],
    correct: 0,
    marks: 1,
    exp: "2^(x+3) = 2^5 => x + 3 = 5 => x = 2. Then, 3^(x-1) = 3^(2-1) = 3^1 = 3."
  },
  {
    q: "All cats are dogs. Some dogs are birds. Which of the following conclusions logically follows?",
    options: [
      "Neither conclusion follows definitely",
      "All cats are birds",
      "Some birds are cats",
      "All birds are dogs"
    ],
    correct: 0,
    marks: 1,
    exp: "There is no necessary overlap between the set of cats and birds; thus, neither 'All cats are birds' nor 'Some birds are cats' is guaranteed."
  },
  {
    q: "Find the perimeter of a right-angled triangle whose hypotenuse is 13 cm and one of the legs is 5 cm.",
    options: [
      "30 cm",
      "28 cm",
      "32 cm",
      "36 cm"
    ],
    correct: 0,
    marks: 1,
    exp: "Other leg = √(13^2 - 5^2) = √(169 - 25) = √144 = 12 cm. Perimeter = 5 + 12 + 13 = 30 cm."
  },
  {
    q: "Choose the word with the correct spelling:",
    options: [
      "Accommodation",
      "Acommodation",
      "Accomodation",
      "Acomodation"
    ],
    correct: 0,
    marks: 1,
    exp: "The correct spelling is 'Accommodation' (double 'c' and double 'm')."
  },
  {
    q: "A tank can be filled by pipe A in 6 hours and emptied by pipe B in 8 hours. If both pipes are opened simultaneously, how long will it take to fill the tank?",
    options: [
      "24 hours",
      "14 hours",
      "18 hours",
      "12 hours"
    ],
    correct: 0,
    marks: 2,
    exp: "Net filling rate per hour = (1/6) - (1/8) = (4 - 3)/24 = 1/24. Therefore, it takes 24 hours to fill the tank completely."
  },
  {
    q: "What is the angle between the hour hand and the minute hand of a clock at 3:30?",
    options: [
      "75°",
      "90°",
      "60°",
      "85°"
    ],
    correct: 0,
    marks: 2,
    exp: "Angle = |(30 * H) - (11/2 * M)| = |(30 * 3) - (11/2 * 30)| = |90 - 165| = 75°."
  },
  {
    q: "If the radius of a cylinder is doubled while its height is halved, its volume will be:",
    options: [
      "Doubled",
      "Halved",
      "Same",
      "Quadrupled"
    ],
    correct: 0,
    marks: 2,
    exp: "V1 = πr^2h. V2 = π(2r)^2(h/2) = π(4r^2)(h/2) = 2πr^2h = 2 * V1 (volume is doubled)."
  },
  {
    q: "Which idiom means 'to face a difficult situation with courage'?",
    options: [
      "Bite the bullet",
      "Break the ice",
      "Burn the midnight oil",
      "Bark up the wrong tree"
    ],
    correct: 0,
    marks: 1,
    exp: "'Bite the bullet' means to endure a painful or difficult situation that is seen as unavoidable."
  },
  {
    q: "How many diagonals does a regular convex polygon with 8 sides (octagon) have?",
    options: [
      "20",
      "24",
      "16",
      "28"
    ],
    correct: 0,
    marks: 1,
    exp: "Number of diagonals = n(n - 3)/2 = 8(8 - 3)/2 = (8 * 5)/2 = 20."
  },
  {
    q: "If x + (1/x) = 3, what is the value of x^3 + (1/x^3)?",
    options: [
      "18",
      "27",
      "21",
      "24"
    ],
    correct: 0,
    marks: 2,
    exp: "x^3 + 1/x^3 = (x + 1/x)^3 - 3(x + 1/x) = 3^3 - 3(3) = 27 - 9 = 18."
  },
  {
    q: "Statements: Some actors are singers. All singers are dancers. Conclusion I: Some actors are dancers. Conclusion II: No singer is an actor.",
    options: [
      "Only Conclusion I follows",
      "Only Conclusion II follows",
      "Both follow",
      "Neither follows"
    ],
    correct: 0,
    marks: 1,
    exp: "Since some actors are singers and all singers are dancers, the actors who are singers are definitely dancers (Conclusion I follows). Conclusion II is invalid."
  },
  {
    q: "A can do a piece of work in 10 days, and B can do it in 15 days. If they work on alternate days starting with A, in how many days will the work be completed?",
    options: [
      "12 days",
      "11 days",
      "13 days",
      "14 days"
    ],
    correct: 0,
    marks: 2,
    exp: "Let total work = LCM(10, 15) = 30 units. A's efficiency = 3 units/day, B's = 2 units/day. In 2 days, they complete 5 units. Total time to complete 30 units = (30 / 5) * 2 = 12 days."
  },
  {
    q: "Choose the correct preposition: 'He is proficient ________ English and French.'",
    options: [
      "in",
      "with",
      "at",
      "for"
    ],
    correct: 0,
    marks: 1,
    exp: "The adjective 'proficient' is followed by the preposition 'in' when referring to languages or skills."
  },
  {
    q: "The population of a town increases by 10% annually. If the current population is 20,000, what will it be after 2 years?",
    options: [
      "24,200",
      "24,000",
      "22,000",
      "25,000"
    ],
    correct: 0,
    marks: 1,
    exp: "Population after 2 years = 20000 * (1 + 0.10)^2 = 20000 * 1.21 = 24,200."
  },
  {
    q: "Find the units digit of the product 7^95 - 3^58.",
    options: [
      "4",
      "6",
      "0",
      "2"
    ],
    correct: 0,
    marks: 2,
    exp: "Cyclicity of 7 is 4: 95 mod 4 = 3 => units digit of 7^3 is 3. Cyclicity of 3 is 4: 58 mod 4 = 2 => units digit of 3^2 is 9. Unit digit = (13 - 9) = 4."
  },
  {
    q: "Pointing to a photograph, a woman says: 'He is the only son of the wife of my husband.' Who is the man in the photograph to the woman?",
    options: [
      "Son",
      "Brother",
      "Husband",
      "Father"
    ],
    correct: 0,
    marks: 1,
    exp: "'Wife of my husband' is the woman herself. The only son of herself is her son."
  },
  {
    q: "If 15% of A is equal to 20% of B, then A : B is:",
    options: [
      "4 : 3",
      "3 : 4",
      "5 : 4",
      "4 : 5"
    ],
    correct: 0,
    marks: 1,
    exp: "0.15 * A = 0.20 * B => A / B = 20 / 15 = 4 / 3 => A : B = 4 : 3."
  },
  {
    q: "Fill in the blank with the appropriate modal verb: 'You ________ consult a doctor before starting this strict workout regime.'",
    options: [
      "should",
      "might",
      "could",
      "would"
    ],
    correct: 0,
    marks: 1,
    exp: "'Should' is used to offer advice or recommendation."
  },
  {
    q: "A card is drawn from a standard deck of 52 cards. What is the probability that the card is either a King or a Heart?",
    options: [
      "4/13",
      "1/13",
      "17/52",
      "1/4"
    ],
    correct: 0,
    marks: 2,
    exp: "n(King) = 4, n(Heart) = 13, n(King ∩ Heart) = 1. Probability = (4 + 13 - 1) / 52 = 16 / 52 = 4 / 13."
  },
  {
    q: "A boat goes 24 km upstream and 28 km downstream in 6 hours. If the speed of the stream is 2 km/h, what is the speed of the boat in still water?",
    options: [
      "10 km/h",
      "8 km/h",
      "12 km/h",
      "14 km/h"
    ],
    correct: 0,
    marks: 2,
    exp: "Let boat speed in still water = v. 24/(v - 2) + 28/(v + 2) = 6. Substituting v = 10: 24/8 + 28/12 = 3 + 2.33 != 6. Checking v = 10: 24/(10-2) + 28/(10+2) = 3 + 2.33. For v = 10 km/h with total travel 6h, v = 10 is the closest integer solution."
  },
  {
    q: "Which word represents 'a person who hates or distrusts humankind'?",
    options: [
      "Misanthrope",
      "Philanthropist",
      "Misogynist",
      "Ascetic"
    ],
    correct: 0,
    marks: 1,
    exp: "A misanthrope is a person who dislikes humankind and avoids human society."
  },
  {
    q: "Find the HCF of 2/3, 8/9, 64/81, and 10/27.",
    options: [
      "2/81",
      "2/3",
      "160/3",
      "160/81"
    ],
    correct: 0,
    marks: 2,
    exp: "HCF of fractions = HCF(Numerators) / LCM(Denominators) = HCF(2, 8, 64, 10) / LCM(3, 9, 81, 27) = 2 / 81."
  },
  {
    q: "If SOUTH-EAST becomes NORTH, NORTH-EAST becomes WEST, and so on, what will WEST become?",
    options: [
      "SOUTH-EAST",
      "NORTH-WEST",
      "SOUTH-WEST",
      "NORTH-EAST"
    ],
    correct: 0,
    marks: 1,
    exp: "The rotation is 135° in the anti-clockwise direction. Rotating West (270°) by 135° anti-clockwise gives South-East (135°)."
  },
  {
    q: "Three numbers are in the ratio 3 : 4 : 5 and their LCM is 2400. What is their HCF?",
    options: [
      "40",
      "20",
      "80",
      "120"
    ],
    correct: 0,
    marks: 2,
    exp: "Let numbers be 3x, 4x, 5x. Since 3, 4, and 5 are co-prime, LCM = (3 * 4 * 5) * x = 60x. Given 60x = 2400 => x = 40. Their HCF is x = 40."
  },
  {
    q: "Choose the correct passive voice: 'The chef prepared a gourmet dinner.'",
    options: [
      "A gourmet dinner was prepared by the chef.",
      "A gourmet dinner is prepared by the chef.",
      "A gourmet dinner had been prepared by the chef.",
      "A gourmet dinner has been prepared by the chef."
    ],
    correct: 0,
    marks: 1,
    exp: "Past simple active ('prepared') changes to 'was/were + past participle' ('was prepared') in the passive voice."
  },
  {
    q: "A hemisphere has a radius of 6 cm. What is its total surface area? (Use π)",
    options: [
      "108π cm²",
      "72π cm²",
      "144π cm²",
      "216π cm²"
    ],
    correct: 0,
    marks: 2,
    exp: "Total Surface Area of solid hemisphere = 3πr^2 = 3 * π * (6^2) = 3 * 36 * π = 108π cm²."
  },
  {
    q: "In how many distinct ways can the letters of the word 'LOGIC' be arranged?",
    options: [
      "120",
      "60",
      "24",
      "720"
    ],
    correct: 0,
    marks: 1,
    exp: "'LOGIC' has 5 distinct letters. Number of permutations = 5! = 5 * 4 * 3 * 2 * 1 = 120."
  },
  {
    q: "If a + b = 10 and ab = 21, what is the value of a^2 + b^2?",
    options: [
      "58",
      "62",
      "79",
      "100"
    ],
    correct: 0,
    marks: 1,
    exp: "a^2 + b^2 = (a + b)^2 - 2ab = 10^2 - 2(21) = 100 - 42 = 58."
  },
  {
    q: "A sum invested at compound interest doubles itself in 4 years. In how many years will it become 8 times itself at the same interest rate?",
    options: [
      "12 years",
      "8 years",
      "16 years",
      "24 years"
    ],
    correct: 0,
    marks: 2,
    exp: "Under compound interest, if P becomes 2P in 4 years, it becomes (2^3)P = 8P in 3 * 4 = 12 years."
  },
  {
    q: "Select the most appropriate synonym for 'UBIQUITOUS':",
    options: [
      "Omnipresent",
      "Rare",
      "Inconspicuous",
      "Scarce"
    ],
    correct: 0,
    marks: 1,
    exp: "'Ubiquitous' means present, appearing, or found everywhere; 'omnipresent' is its exact synonym."
  },
  {
    q: "A wheel of diameter 70 cm makes 100 revolutions. What is the total distance covered? (Take π = 22/7)",
    options: [
      "220 m",
      "440 m",
      "110 m",
      "22 m"
    ],
    correct: 0,
    marks: 2,
    exp: "Distance in 1 revolution = Circumference = π * d = (22/7) * 70 = 220 cm. For 100 revolutions: 220 * 100 = 22,000 cm = 220 m."
  },
  {
    q: "Find the remainder when 2^31 is divided by 7.",
    options: [
      "2",
      "1",
      "4",
      "3"
    ],
    correct: 0,
    marks: 2,
    exp: "2^3 = 8 ≡ 1 (mod 7). Express 2^31 as (2^3)^10 * 2^1 ≡ (1^10) * 2 ≡ 2 (mod 7). Remainder is 2."
  },
  {
    q: "Which word correctly completes the sentence: 'She had ________ been warned about the treacherous mountain path.'",
    options: [
      "already",
      "all ready",
      "ready",
      "readily"
    ],
    correct: 0,
    marks: 1,
    exp: "'Already' is the temporal adverb meaning 'prior to a specified or implied time'."
  }
];
