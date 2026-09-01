// questions.js - Consolidated Question Bank for Quiz Gate
window.QUESTION_BANK = {
  // ==========================================
  // 1. GATE CS TOPICS
  // ==========================================
  "ga": [
  {
    q: "If 'P ⊕ Q' means 'P is father of Q' and 'P * Q' means 'P is sister of Q', which expression represents 'N is aunt of M'?",
    options: ["N * J ⊕ M", "M ⊕ J * N", "J ⊕ N * M", "N ⊕ J * M"],
    correct: 0,
    marks: 1,
    exp: "N * J indicates N is sister of J. J ⊕ M indicates J is father of M. Thus, N is the paternal aunt of M."
  },
  {
    q: "A sequence starts 2, 6, 12, 20, 30, ... What is the 10th term in this sequence?",
    options: ["110", "90", "132", "100"],
    correct: 0,
    marks: 1,
    exp: "The n-th term pattern is n(n + 1). For n = 10: 10 * 11 = 110."
  },
  {
    q: "Which word is nearest in meaning to 'EPHEMERAL'?",
    options: ["Transient", "Permanent", "Eternal", "Immutable"],
    correct: 0,
    marks: 1,
    exp: "Ephemeral means lasting for a very short period of time; transient is its direct synonym."
  },
  {
    q: "A train running at 72 km/h crosses a 200 m long platform in 22 seconds. What is the length of the train?",
    options: ["240 m", "220 m", "200 m", "180 m"],
    correct: 0,
    marks: 2,
    exp: "Speed = 72 * (5/18) = 20 m/s. Total distance = Speed * Time = 20 * 22 = 440 m. Train length = 440 - 200 = 240 m."
  },
  {
    q: "In a class of 60 students, 40 like Mathematics, 30 like Physics, and 20 like both. How many students like neither Mathematics nor Physics?",
    options: ["10", "15", "5", "20"],
    correct: 0,
    marks: 1,
    exp: "n(M ∪ P) = n(M) + n(P) - n(M ∩ P) = 40 + 30 - 20 = 50. Neither = 60 - 50 = 10."
  },
  {
    q: "Find the missing number in the series: 3, 8, 15, 24, 35, ?",
    options: ["48", "46", "50", "49"],
    correct: 0,
    marks: 1,
    exp: "The n-th term is (n + 1)^2 - 1. For n = 6: (6 + 1)^2 - 1 = 49 - 1 = 48."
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
    exp: "When two subjects are connected by 'neither... nor', the verb agrees with the closer subject ('students' is plural, so 'were' is used)."
  },
  {
    q: "If log₁₀(x) + log₁₀(x - 3) = 1, then the value of x is:",
    options: ["5", "-2", "2", "10"],
    correct: 0,
    marks: 2,
    exp: "log₁₀(x(x - 3)) = 1 => x^2 - 3x - 10 = 0 => (x - 5)(x + 2) = 0. Since log is only defined for positive values, x = 5."
  },
  {
    q: "A sum of money invested at simple interest triples itself in 8 years. In how many years will it become 5 times itself at the same rate?",
    options: ["16 years", "12 years", "20 years", "24 years"],
    correct: 0,
    marks: 2,
    exp: "SI = 2P in 8 years => Rate = 25%. To become 5P, SI = 4P => Time = (4P * 100) / (P * 25) = 16 years."
  },
  {
    q: "Select the pair that best expresses a relationship similar to: ARCHITECT : BLUEPRINT",
    options: ["Author : Novel", "Tailor : Cloth", "Judge : Verdict", "Doctor : Medicine"],
    correct: 0,
    marks: 1,
    exp: "An architect creates a blueprint as an original design document, just as an author writes a novel."
  },
  {
    q: "The average age of 10 students is 15 years. When the teacher's age is included, the average increases by 2 years. What is the teacher's age?",
    options: ["37 years", "35 years", "33 years", "40 years"],
    correct: 0,
    marks: 2,
    exp: "Total age of 10 students = 150. New total for 11 = 11 * 17 = 187. Teacher's age = 187 - 150 = 37 years."
  },
  {
    q: "Identify the antonym of 'BENEVOLENT':",
    options: ["Malevolent", "Magnanimous", "Altruistic", "Munificent"],
    correct: 0,
    marks: 1,
    exp: "Benevolent means well-meaning and kindly; malevolent means wishing evil to others."
  },
  {
    q: "If 12 men can complete a work in 15 days working 8 hours a day, in how many days can 10 men complete it working 9 hours a day?",
    options: ["16 days", "18 days", "14 days", "20 days"],
    correct: 0,
    marks: 2,
    exp: "(12 * 15 * 8) = (10 * D2 * 9) => 1440 = 90 * D2 => D2 = 16 days."
  },
  {
    q: "Two fair six-faced dice are rolled simultaneously. What is the probability that the sum of the numbers is greater than 9?",
    options: ["1/6", "1/9", "5/36", "1/4"],
    correct: 0,
    marks: 2,
    exp: "Favorable pairs: (4,6),(5,5),(6,4),(5,6),(6,5),(6,6) = 6. Probability = 6/36 = 1/6."
  },
  {
    q: "Which of the following numbers is divisible by 11?",
    options: ["4832718", "4832715", "4832717", "4832719"],
    correct: 0,
    marks: 1,
    exp: "Sum of odd position digits: 8 + 7 + 3 + 4 = 22. Even position: 1 + 2 + 8 = 11. Difference = 22 - 11 = 11 (divisible by 11)."
  },
  {
    q: "A person travels from A to B at 40 km/h and returns from B to A at 60 km/h. What is the average speed for the whole journey?",
    options: ["48 km/h", "50 km/h", "52 km/h", "45 km/h"],
    correct: 0,
    marks: 2,
    exp: "Average speed = (2 * 40 * 60) / (40 + 60) = 4800 / 100 = 48 km/h."
  },
  {
    q: "Fill in the blank: 'The committee ________ divided in their opinions.'",
    options: ["were", "was", "is", "has"],
    correct: 0,
    marks: 1,
    exp: "When members of a collective noun act as divided individuals with conflicting views, it takes a plural verb ('were')."
  },
  {
    q: "In a code language, 'ROSE' is coded as '6821' and 'CHAIR' is coded as '73456'. How is 'SEARCH' coded?",
    options: ["214673", "214763", "214637", "216473"],
    correct: 0,
    marks: 1,
    exp: "Mapping: S=2, E=1, A=4, R=6, C=7, H=3. Hence, SEARCH = 214673."
  },
  {
    q: "A shopkeeper marks an article 40% above cost price and offers a 25% discount. What is the net profit percentage?",
    options: ["5%", "10%", "15%", "8%"],
    correct: 0,
    marks: 2,
    exp: "Let CP = 100 => MP = 140 => SP = 140 * 0.75 = 105. Profit% = 5%."
  },
  {
    q: "If 2^(x+3) = 32, what is the value of 3^(x-1)?",
    options: ["3", "1", "9", "27"],
    correct: 0,
    marks: 1,
    exp: "2^(x+3) = 2^5 => x + 3 = 5 => x = 2. Then, 3^(2-1) = 3^1 = 3."
  },
  {
    q: "All cats are dogs. Some dogs are birds. Which of the following conclusions logically follows?",
    options: ["Neither conclusion follows definitely", "All cats are birds", "Some birds are cats", "All birds are dogs"],
    correct: 0,
    marks: 1,
    exp: "No guaranteed overlap exists between cats and birds; hence neither follows definitely."
  },
  {
    q: "Find the perimeter of a right-angled triangle whose hypotenuse is 13 cm and one leg is 5 cm.",
    options: ["30 cm", "28 cm", "32 cm", "36 cm"],
    correct: 0,
    marks: 1,
    exp: "Other leg = √(13^2 - 5^2) = 12 cm. Perimeter = 5 + 12 + 13 = 30 cm."
  },
  {
    q: "Choose the word with the correct spelling:",
    options: ["Accommodation", "Acommodation", "Accomodation", "Acomodation"],
    correct: 0,
    marks: 1,
    exp: "The correct spelling is 'Accommodation' (double c, double m)."
  },
  {
    q: "A tank is filled by pipe A in 6 hours and emptied by pipe B in 8 hours. How long will it take to fill if both pipes are open?",
    options: ["24 hours", "14 hours", "18 hours", "12 hours"],
    correct: 0,
    marks: 2,
    exp: "Net filling rate = (1/6) - (1/8) = 1/24 per hour. Time taken = 24 hours."
  },
  {
    q: "What is the angle between the hour hand and the minute hand of a clock at 3:30?",
    options: ["75°", "90°", "60°", "85°"],
    correct: 0,
    marks: 2,
    exp: "Angle = |(30 * 3) - (11/2 * 30)| = |90 - 165| = 75°."
  },
  {
    q: "If the radius of a cylinder is doubled while its height is halved, its volume will be:",
    options: ["Doubled", "Halved", "Unchanged", "Quadrupled"],
    correct: 0,
    marks: 2,
    exp: "V2 = π(2r)^2(h/2) = 2πr^2h = 2 * V1 (volume doubles)."
  },
  {
    q: "Which idiom means 'to face a difficult situation with courage'?",
    options: ["Bite the bullet", "Break the ice", "Burn the midnight oil", "Bark up the wrong tree"],
    correct: 0,
    marks: 1,
    exp: "'Bite the bullet' means to face a difficult or painful situation with courage."
  },
  {
    q: "How many diagonals does a regular convex polygon with 8 sides (octagon) have?",
    options: ["20", "24", "16", "28"],
    correct: 0,
    marks: 1,
    exp: "Diagonals = n(n - 3)/2 = 8(5)/2 = 20."
  },
  {
    q: "If x + (1/x) = 3, what is the value of x^3 + (1/x^3)?",
    options: ["18", "27", "21", "24"],
    correct: 0,
    marks: 2,
    exp: "x^3 + 1/x^3 = (x + 1/x)^3 - 3(x + 1/x) = 27 - 9 = 18."
  },
  {
    q: "Statements: Some actors are singers. All singers are dancers. Conclusion: Some actors are dancers.",
    options: ["Conclusion follows definitely", "Conclusion does not follow", "Cannot be determined", "None of these"],
    correct: 0,
    marks: 1,
    exp: "Actors that are singers must also be dancers since all singers are dancers."
  },
  {
    q: "A can do a work in 10 days, B in 15 days. If they work on alternate days starting with A, how many days will it take?",
    options: ["12 days", "11 days", "13 days", "14 days"],
    correct: 0,
    marks: 2,
    exp: "Total work = 30 units. Work in 2 days = 3 + 2 = 5 units. Total days = (30/5) * 2 = 12 days."
  },
  {
    q: "Choose the correct preposition: 'He is proficient ________ English and French.'",
    options: ["in", "with", "at", "for"],
    correct: 0,
    marks: 1,
    exp: "'Proficient' is followed by 'in' when referring to mastery of languages."
  },
  {
    q: "The population of a town increases by 10% annually. If current population is 20,000, what will it be after 2 years?",
    options: ["24,200", "24,000", "22,000", "25,000"],
    correct: 0,
    marks: 1,
    exp: "Population = 20000 * (1.10)^2 = 20000 * 1.21 = 24,200."
  },
  {
    q: "Find the units digit of the expression: 7^95 - 3^58.",
    options: ["4", "6", "0", "2"],
    correct: 0,
    marks: 2,
    exp: "7^95 units digit is 3 (95 mod 4 = 3). 3^58 units digit is 9 (58 mod 4 = 2). Unit digit = 13 - 9 = 4."
  },
  {
    q: "Pointing to a photograph, a woman says: 'He is the only son of the wife of my husband.' Who is the man to the woman?",
    options: ["Son", "Brother", "Husband", "Father"],
    correct: 0,
    marks: 1,
    exp: "'Wife of my husband' is herself. Her only son is her son."
  },
  {
    q: "If 15% of A is equal to 20% of B, then the ratio A : B is:",
    options: ["4 : 3", "3 : 4", "5 : 4", "4 : 5"],
    correct: 0,
    marks: 1,
    exp: "15 * A = 20 * B => A / B = 20 / 15 = 4 / 3."
  },
  {
    q: "Fill in the blank: 'You ________ consult a doctor before starting this strict workout regime.'",
    options: ["should", "might", "could", "would"],
    correct: 0,
    marks: 1,
    exp: "'Should' is used to express advice or a prudent recommendation."
  },
  {
    q: "A card is drawn from a standard deck of 52 cards. What is the probability that it is either a King or a Heart?",
    options: ["4/13", "1/13", "17/52", "1/4"],
    correct: 0,
    marks: 2,
    exp: "n(King) = 4, n(Heart) = 13, intersection = 1. Probability = (4 + 13 - 1)/52 = 16/52 = 4/13."
  },
  {
    q: "Which word represents 'a person who hates or distrusts humankind'?",
    options: ["Misanthrope", "Philanthropist", "Misogynist", "Ascetic"],
    correct: 0,
    marks: 1,
    exp: "A misanthrope is someone who dislikes humankind and avoids human society."
  },
  {
    q: "Find the HCF of 2/3, 8/9, 64/81, and 10/27.",
    options: ["2/81", "2/3", "160/3", "160/81"],
    correct: 0,
    marks: 2,
    exp: "HCF of fractions = HCF(Numerators) / LCM(Denominators) = HCF(2,8,64,10) / LCM(3,9,81,27) = 2 / 81."
  },
  {
    q: "If SOUTH-EAST becomes NORTH, what will WEST become?",
    options: ["SOUTH-EAST", "NORTH-WEST", "SOUTH-WEST", "NORTH-EAST"],
    correct: 0,
    marks: 1,
    exp: "Anti-clockwise rotation of 135° turns West into South-East."
  },
  {
    q: "Three numbers are in the ratio 3 : 4 : 5 and their LCM is 2400. What is their HCF?",
    options: ["40", "20", "80", "120"],
    correct: 0,
    marks: 2,
    exp: "LCM = 60x = 2400 => x = 40. The HCF is x = 40."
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
    exp: "Past simple 'prepared' converts to 'was prepared' in the passive voice."
  },
  {
    q: "A solid hemisphere has a radius of 6 cm. What is its total surface area?",
    options: ["108π cm²", "72π cm²", "144π cm²", "216π cm²"],
    correct: 0,
    marks: 2,
    exp: "Total Surface Area = 3πr^2 = 3 * π * 36 = 108π cm²."
  },
  {
    q: "In how many distinct ways can the letters of the word 'LOGIC' be arranged?",
    options: ["120", "60", "24", "720"],
    correct: 0,
    marks: 1,
    exp: "Number of permutations = 5! = 120."
  },
  {
    q: "If a + b = 10 and ab = 21, what is the value of a^2 + b^2?",
    options: ["58", "62", "79", "100"],
    correct: 0,
    marks: 1,
    exp: "a^2 + b^2 = (a + b)^2 - 2ab = 100 - 42 = 58."
  },
  {
    q: "A sum invested at compound interest doubles in 4 years. In how many years will it become 8 times itself?",
    options: ["12 years", "8 years", "16 years", "24 years"],
    correct: 0,
    marks: 2,
    exp: "8 = 2^3 => 3 * 4 = 12 years."
  },
  {
    q: "Select the synonym for 'UBIQUITOUS':",
    options: ["Omnipresent", "Rare", "Inconspicuous", "Scarce"],
    correct: 0,
    marks: 1,
    exp: "Ubiquitous means found everywhere (omnipresent)."
  },
  {
    q: "A wheel of diameter 70 cm makes 100 revolutions. What is the total distance covered? (π = 22/7)",
    options: ["220 m", "440 m", "110 m", "22 m"],
    correct: 0,
    marks: 2,
    exp: "Circumference = (22/7) * 70 = 220 cm. Total distance = 220 * 100 = 22000 cm = 220 m."
  },
  {
    q: "Find the remainder when 2^31 is divided by 7.",
    options: ["2", "1", "4", "3"],
    correct: 0,
    marks: 2,
    exp: "(2^3)^10 * 2^1 = 8^10 * 2 ≡ 1^10 * 2 ≡ 2 (mod 7)."
  },
  {
    q: "Which word correctly completes: 'She had ________ been warned about the mountain path.'",
    options: ["already", "all ready", "ready", "readily"],
    correct: 0,
    marks: 1,
    exp: "'Already' is the temporal adverb meaning beforehand."
  },
  {
    q: "The ratio of the areas of two squares is 16 : 25. What is the ratio of their perimeters?",
    options: ["4 : 5", "16 : 25", "2 : 5", "8 : 15"],
    correct: 0,
    marks: 1,
    exp: "Ratio of side lengths = √(16/25) = 4/5. Perimeter ratio is equal to side length ratio = 4/5."
  },
  {
    q: "If 5 workers can build a wall in 12 days, how many days will 10 workers take to build the same wall?",
    options: ["6 days", "8 days", "10 days", "4 days"],
    correct: 0,
    marks: 1,
    exp: "Total work = 5 * 12 = 60 man-days. Days for 10 workers = 60 / 10 = 6 days."
  },
  {
    q: "Find the value of x if 3^(2x - 1) = 27.",
    options: ["2", "1.5", "3", "2.5"],
    correct: 0,
    marks: 1,
    exp: "3^(2x - 1) = 3^3 => 2x - 1 = 3 => 2x = 4 => x = 2."
  },
  {
    q: "What is the compound interest on Rs. 10,000 for 2 years at 10% per annum compounded annually?",
    options: ["Rs. 2,100", "Rs. 2,000", "Rs. 2,200", "Rs. 2,050"],
    correct: 0,
    marks: 2,
    exp: "Amount = 10000 * (1.10)^2 = 12,100. CI = 12,100 - 10,000 = Rs. 2,100."
  },
  {
    q: "In how many ways can a committee of 3 people be chosen from 7 candidates?",
    options: ["35", "21", "42", "70"],
    correct: 0,
    marks: 1,
    exp: "C(7, 3) = (7 * 6 * 5) / (3 * 2 * 1) = 35."
  },
  {
    q: "Which word means 'a speech delivered without prior preparation'?",
    options: ["Extempore", "Maiden", "Monologue", "Eulogy"],
    correct: 0,
    marks: 1,
    exp: "An extempore speech is one made without preparation or forethought."
  },
  {
    q: "A two-digit number is such that the product of its digits is 18. When 27 is added to the number, the digits are reversed. What is the number?",
    options: ["36", "29", "63", "92"],
    correct: 0,
    marks: 2,
    exp: "Digits for 36: product = 3 * 6 = 18. Adding 27: 36 + 27 = 63 (reversed digits)."
  },
  {
    q: "Find the missing letter in the pattern: B, E, I, N, T, ?",
    options: ["A", "Z", "Y", "X"],
    correct: 0,
    marks: 1,
    exp: "Position differences: +3, +4, +5, +6, +7. T (20) + 7 = 27 ≡ A (1st letter)."
  },
  {
    q: "The price of petrol increased by 25%. By what percentage must a driver reduce consumption to keep expenditure unchanged?",
    options: ["20%", "25%", "16.67%", "15%"],
    correct: 0,
    marks: 2,
    exp: "Reduction = [r / (100 + r)] * 100% = [25 / 125] * 100 = 20%."
  },
  {
    q: "What is the probability of selecting an ace from a shuffled pack of 52 cards?",
    options: ["1/13", "1/52", "4/13", "1/26"],
    correct: 0,
    marks: 1,
    exp: "Total aces = 4. Probability = 4 / 52 = 1 / 13."
  },
  {
    q: "If A is taller than B, B is taller than C, and D is taller than A, who is the shortest?",
    options: ["C", "B", "A", "D"],
    correct: 0,
    marks: 1,
    exp: "Height order: D > A > B > C. C is the shortest."
  },
  {
    q: "Select the sentence with correct punctuation:",
    options: [
      "She asked, 'Where are you going?'",
      "She asked 'Where are you going?'",
      "She asked, 'Where are you going'.",
      "She asked, Where are you going?"
    ],
    correct: 0,
    marks: 1,
    exp: "Direct speech is introduced with a comma and enclosed in quotation marks with the terminal punctuation inside."
  },
  {
    q: "If the surface area of a cube is 96 cm², what is its volume?",
    options: ["64 cm³", "36 cm³", "128 cm³", "216 cm³"],
    correct: 0,
    marks: 2,
    exp: "6a^2 = 96 => a^2 = 16 => a = 4 cm. Volume = a^3 = 4^3 = 64 cm³."
  },
  {
    q: "The ratio of father's age to son's age is 5 : 2. If the product of their ages is 1000, what is the father's age?",
    options: ["50 years", "40 years", "45 years", "60 years"],
    correct: 0,
    marks: 2,
    exp: "(5x) * (2x) = 1000 => 10x^2 = 1000 => x^2 = 100 => x = 10. Father's age = 5 * 10 = 50 years."
  },
  {
    q: "Choose the word that best fills the blank: 'The scientist provided a ________ argument supported by experimental evidence.'",
    options: ["cogent", "redundant", "feeble", "futile"],
    correct: 0,
    marks: 1,
    exp: "'Cogent' means clear, logical, and convincing."
  },
  {
    q: "A clock gains 15 minutes per day. It is set right at 12:00 noon. What time will it show at 4:00 AM the next day?",
    options: ["4:10 AM", "4:15 AM", "4:05 AM", "4:20 AM"],
    correct: 0,
    marks: 2,
    exp: "From 12 noon to 4 AM is 16 hours. Gain in 16 hours = (15 / 24) * 16 = 10 minutes. The clock will show 4:10 AM."
  },
  {
    q: "What is the least number which when divided by 6, 9, 12, 15 leaves a remainder of 3 in each case?",
    options: ["183", "180", "177", "186"],
    correct: 0,
    marks: 2,
    exp: "LCM(6, 9, 12, 15) = 180. The required number is 180 + 3 = 183."
  },
  {
    q: "Identify the figure of speech: 'The wind whispered secrets through the trees.'",
    options: ["Personification", "Metaphor", "Simile", "Hyperbole"],
    correct: 0,
    marks: 1,
    exp: "Personification attributes human qualities (whispering secrets) to non-human entities (wind)."
  },
  {
    q: "A sum of money at simple interest amounts to Rs. 815 in 3 years and to Rs. 854 in 4 years. The sum is:",
    options: ["Rs. 698", "Rs. 700", "Rs. 690", "Rs. 650"],
    correct: 0,
    marks: 2,
    exp: "Interest for 1 year = 854 - 815 = Rs. 39. Interest for 3 years = 39 * 3 = Rs. 117. Principal = 815 - 117 = Rs. 698."
  },
  {
    q: "If 1st January 2024 was a Monday, what day of the week was 1st January 2025?",
    options: ["Wednesday", "Tuesday", "Thursday", "Monday"],
    correct: 0,
    marks: 1,
    exp: "2024 is a leap year (366 days), which has 2 odd days. Monday + 2 days = Wednesday."
  },
  {
    q: "Choose the correct indirect form: He said, 'I am reading a book.'",
    options: [
      "He said that he was reading a book.",
      "He said that I am reading a book.",
      "He said that he is reading a book.",
      "He said that he had read a book."
    ],
    correct: 0,
    marks: 1,
    exp: "Present continuous 'am reading' changes to past continuous 'was reading' in reported speech."
  },
  {
    q: "A cube is painted red on all faces and cut into 64 small identical cubes. How many small cubes have exactly two painted faces?",
    options: ["24", "16", "32", "8"],
    correct: 0,
    marks: 2,
    exp: "Number of cubes along edge n = ∛64 = 4. Cubes with 2 painted faces = 12 * (n - 2) = 12 * 2 = 24."
  },
  {
    q: "Simplify: (0.04)^(-1.5)",
    options: ["125", "25", "625", "5"],
    correct: 0,
    marks: 1,
    exp: "0.04 = 1/25 = 5^(-2). Then (5^(-2))^(-1.5) = 5^3 = 125."
  },
  {
    q: "Select the word that means 'fear of confined spaces':",
    options: ["Claustrophobia", "Acrophobia", "Agoraphobia", "Hydrophobia"],
    correct: 0,
    marks: 1,
    exp: "Claustrophobia is the extreme fear of confined or crowded spaces."
  },
  {
    q: "In an examination, 35% of candidates fail in English and 42% in Math. If 15% fail in both, what percentage passes in both?",
    options: ["38%", "40%", "42%", "35%"],
    correct: 0,
    marks: 2,
    exp: "Total failing in at least one = 35 + 42 - 15 = 62%. Passing both = 100 - 62 = 38%."
  },
  {
    q: "Find the value of √(6 + √(6 + √(6 + ... ∞)))",
    options: ["3", "2", "6", "4"],
    correct: 0,
    marks: 1,
    exp: "Let x = √(6 + x) => x^2 - x - 6 = 0 => (x - 3)(x + 2) = 0. Since x > 0, x = 3."
  },
  {
    q: "Choose the correct spelling:",
    options: ["Bureaucracy", "Beurocracy", "Bureaucrasy", "Burocracy"],
    correct: 0,
    marks: 1,
    exp: "The correct spelling is 'Bureaucracy'."
  },
  {
    q: "The diagonal of a rectangle is 10 cm and its length is 8 cm. Find its area.",
    options: ["48 cm²", "60 cm²", "40 cm²", "80 cm²"],
    correct: 0,
    marks: 1,
    exp: "Breadth = √(10^2 - 8^2) = 6 cm. Area = 8 * 6 = 48 cm²."
  },
  {
    q: "A person sells two articles at Rs. 990 each, making a 10% gain on one and a 10% loss on the other. Overall, the person makes:",
    options: ["1% loss", "1% gain", "No loss no gain", "2% loss"],
    correct: 0,
    marks: 2,
    exp: "When two items are sold at equal prices with equal percentage gain and loss x%, overall result is always a loss of (x/10)^2% = (10/10)^2% = 1% loss."
  },
  {
    q: "Which word is an antonym of 'OBSOLETE'?",
    options: ["Contemporary", "Archaic", "Outdated", "Ancient"],
    correct: 0,
    marks: 1,
    exp: "'Obsolete' means no longer produced or used; 'Contemporary' means modern or current."
  },
  {
    q: "The sum of ages of 5 children born at intervals of 3 years each is 50 years. What is the age of the youngest child?",
    options: ["4 years", "6 years", "8 years", "5 years"],
    correct: 0,
    marks: 2,
    exp: "x + (x+3) + (x+6) + (x+9) + (x+12) = 50 => 5x + 30 = 50 => 5x = 20 => x = 4 years."
  },
  {
    q: "If 'A' is substituted by 1, 'B' by 2, and so on, what is the sum of the numerical values of the letters in 'GATE'?",
    options: ["33", "32", "34", "30"],
    correct: 0,
    marks: 1,
    exp: "G=7, A=1, T=20, E=5. Sum = 7 + 1 + 20 + 5 = 33."
  },
  {
    q: "Complete the analogy: BIRD : AVIARY :: BEE : ?",
    options: ["Apiary", "Aquarium", "Barn", "Stable"],
    correct: 0,
    marks: 1,
    exp: "An aviary is a place where birds are kept; an apiary is a place where bees are kept."
  },
  {
    q: "A speed of 45 km/h is equal to:",
    options: ["12.5 m/s", "15 m/s", "10 m/s", "14 m/s"],
    correct: 0,
    marks: 1,
    exp: "45 * (5/18) = 12.5 m/s."
  },
  {
    q: "What is the probability of getting at least one head when two fair coins are tossed?",
    options: ["3/4", "1/2", "1/4", "2/3"],
    correct: 0,
    marks: 1,
    exp: "Outcomes: {HH, HT, TH, TT}. Favorable = {HH, HT, TH} = 3/4."
  },
  {
    q: "Find the mean proportional between 9 and 25.",
    options: ["15", "16", "20", "12"],
    correct: 0,
    marks: 1,
    exp: "Mean proportional = √(9 * 25) = 3 * 5 = 15."
  },
  {
    q: "Choose the correct spelling:",
    options: ["Entrepreneur", "Entreprenure", "Enterpreneur", "Entrepraneur"],
    correct: 0,
    marks: 1,
    exp: "The correct spelling is 'Entrepreneur'."
  },
  {
    q: "A cylinder and a cone have equal radii and equal heights. The ratio of their volumes is:",
    options: ["3 : 1", "1 : 3", "2 : 1", "1 : 2"],
    correct: 0,
    marks: 1,
    exp: "V_cylinder = πr^2h. V_cone = (1/3)πr^2h. Ratio = 3 : 1."
  },
  {
    q: "If 10% of x is the same as 20% of y, then x : y is equal to:",
    options: ["2 : 1", "1 : 2", "5 : 1", "10 : 1"],
    correct: 0,
    marks: 1,
    exp: "0.10 * x = 0.20 * y => x / y = 2 / 1."
  },
  {
    q: "Select the antonym for 'TACITURN':",
    options: ["Loquacious", "Reticent", "Silent", "Reserved"],
    correct: 0,
    marks: 1,
    exp: "'Taciturn' means reserved or uncommunicative in speech; 'Loquacious' means talkative."
  },
  {
    q: "What is the value of 1/(1*2) + 1/(2*3) + 1/(3*4) + ... + 1/(99*100)?",
    options: ["99/100", "1/100", "1", "98/99"],
    correct: 0,
    marks: 2,
    exp: "Telescoping sum: (1 - 1/2) + (1/2 - 1/3) + ... + (1/99 - 1/100) = 1 - 1/100 = 99/100."
  },
  {
    q: "A clock seen through a mirror shows 8:20. What is the actual time?",
    options: ["3:40", "4:40", "3:20", "4:20"],
    correct: 0,
    marks: 1,
    exp: "Actual time = 11:60 - 8:20 = 3:40."
  },
  {
    q: "Find the odd one out: 64, 125, 216, 343, 512, 729, 1000",
    options: ["All are perfect cubes", "64", "729", "1000"],
    correct: 0,
    marks: 1,
    exp: "Every number is a cube of an integer (4³, 5³, 6³, 7³, 8³, 9³, 10³)."
  },
  {
    q: "Complete the sentence: 'Neither of the two candidates ________ eligible for the scholarship.'",
    options: ["is", "are", "were", "have been"],
    correct: 0,
    marks: 1,
    exp: "'Neither' as a pronoun takes a singular verb ('is')."
  },
  {
    q: "How many two-digit prime numbers end with 3?",
    options: ["6", "7", "5", "8"],
    correct: 0,
    marks: 2,
    exp: "The numbers are: 13, 23, 43, 53, 73, 83 (total 6 primes)."
  },
  {
    q: "If x - y = 4 and xy = 12, what is the value of x^3 - y^3?",
    options: ["208", "192", "216", "224"],
    correct: 0,
    marks: 2,
    exp: "x^3 - y^3 = (x - y)^3 + 3xy(x - y) = 4^3 + 3(12)(4) = 64 + 144 = 208."
  },
  {
    q: "Select the most appropriate synonym for 'METICULOUS':",
    options: ["Punctilious", "Careless", "Hasty", "Sloppy"],
    correct: 0,
    marks: 1,
    exp: "'Meticulous' means showing great attention to detail (punctilious)."
  },
  {
    q: "If 4 workers build 4 tables in 4 hours, how many tables can 8 workers build in 8 hours?",
    options: ["16", "8", "12", "32"],
    correct: 0,
    marks: 2,
    exp: "Work formula: (M1 * H1) / W1 = (M2 * H2) / W2 => (4 * 4) / 4 = (8 * 8) / W2 => 4 = 64 / W2 => W2 = 16."
  },
  {
    q: "What is the total number of factors of 360?",
    options: ["24", "18", "12", "36"],
    correct: 0,
    marks: 2,
    exp: "Prime factorization: 360 = 2^3 * 3^2 * 5^1. Number of factors = (3+1)(2+1)(1+1) = 4 * 3 * 2 = 24."
  },
  {
    q: "Choose the word that expresses the opposite of 'PRISTINE':",
    options: ["Contaminated", "Pure", "Immaculate", "Fresh"],
    correct: 0,
    marks: 1,
    exp: "'Pristine' means in its original condition, clean and fresh; 'Contaminated' is its opposite."
  },
  {
    q: "If the length of a rectangle is increased by 20% and breadth is decreased by 10%, what is the net percentage change in area?",
    options: ["8% increase", "10% increase", "2% decrease", "8% decrease"],
    correct: 0,
    marks: 2,
    exp: "Net change = x + y + (xy/100) = 20 - 10 + (20 * -10)/100 = 10 - 2 = 8% increase."
  }
  ],

  "em": [
    {
      q: "The eigenvalues of a 2x2 matrix A are 3 and -2. What is the determinant of the matrix (A² + 3I)?",
      options: ["84", "48", "72", "12"],
      correct: 0,
      marks: 2,
      exp: "Eigenvalues of (A² + 3I) are (3² + 3) = 12 and ((-2)² + 3) = 7. Determinant is product = 12 * 7 = 84."
    },
    {
      q: "What is the value of lim (x → 0) [(sin x - x) / x³]?",
      options: ["-1/6", "1/6", "-1/3", "0"],
      correct: 0,
      marks: 1,
      exp: "Using Taylor series expansion: sin x = x - x³/6 + O(x⁵). (sin x - x)/x³ = -1/6."
    },
    {
      q: "If a fair coin is tossed 4 times, what is the probability of getting exactly 2 heads?",
      options: ["3/8", "1/2", "5/16", "1/4"],
      correct: 0,
      marks: 1,
      exp: "P(X = 2) = C(4,2) * (1/2)⁴ = 6 / 16 = 3/8."
    }
  ],

  "dm": [
    {
      q: "Let G be a simple connected planar graph with 10 vertices and 15 edges. How many faces does G divide the plane into?",
      options: ["7", "6", "8", "5"],
      correct: 0,
      marks: 1,
      exp: "Euler's planar formula: V - E + F = 2 => 10 - 15 + F = 2 => F = 7 faces."
    },
    {
      q: "How many relations on a set of n elements are both reflexive and symmetric?",
      options: ["2^(n(n-1)/2)", "2^(n²)", "2^(n(n+1)/2)", "2^(n-1)"],
      correct: 0,
      marks: 2,
      exp: "The n diagonal elements are fixed. Choices exist only for the n(n-1)/2 off-diagonal pairs: 2^(n(n-1)/2)."
    },
    {
      q: "What is the chromatic number of an odd cycle C_2k+1 (k ≥ 1)?",
      options: ["3", "2", "k", "2k+1"],
      correct: 0,
      marks: 1,
      exp: "Any odd-length cycle requires exactly 3 colors for proper vertex coloring."
    }
  ],

  "c-prog": [
    {
      q: "What is the output of the expression `5 + 3 * 2 % 10 - 4 / 2` in standard C?",
      options: ["9", "7", "5", "6"],
      correct: 0,
      marks: 1,
      exp: "3*2 = 6; 6 % 10 = 6; 4 / 2 = 2. Then 5 + 6 - 2 = 9."
    },
    {
      q: "If `int a[] = {10, 20, 30, 40}; int *p = a;`, what is the value of `*(p + 2)`?",
      options: ["30", "20", "40", "Garbage value"],
      correct: 0,
      marks: 1,
      exp: "Pointer arithmetic shifts by 2 element sizes to dereference a[2] = 30."
    },
    {
      q: "Which parameter passing mechanism is natively supported in pure standard C?",
      options: ["Pass by value only", "Pass by reference only", "Both value and reference", "Pass by name"],
      correct: 0,
      marks: 1,
      exp: "C natively supports pass-by-value only (pointers pass memory addresses by value)."
    }
  ],

  "ds": [
    {
      q: "A max-heap is built from an array of n distinct elements using bottom-up build-heap. What is the tightest asymptotic running time?",
      options: ["O(n)", "O(n log n)", "O(log n)", "O(n^2)"],
      correct: 0,
      marks: 2,
      exp: "Summing sift-down costs over all tree levels yields a geometric series bounded strictly by O(n)."
    },
    {
      q: "For a BST storing subtree sizes at every node, what is the worst-case time to find the k-th smallest element?",
      options: ["O(h), where h is height", "O(n)", "O(log n)", "O(1)"],
      correct: 0,
      marks: 2,
      exp: "Subtree sizes enable O(1) branching choices along a single root-to-node path of height h."
    },
    {
      q: "What is the worst-case lookup time in an AVL tree containing n elements?",
      options: ["O(log n)", "O(n)", "O(1)", "O(n log n)"],
      correct: 0,
      marks: 1,
      exp: "AVL trees strictly balance heights within difference of 1, keeping worst-case lookup at O(log n)."
    }
  ],

  "algo": [
    {
      q: "What is the worst-case time complexity of Quickselect with deterministic Median-of-Medians?",
      options: ["O(n)", "O(n log n)", "O(n^2)", "O(log n)"],
      correct: 0,
      marks: 2,
      exp: "Median of medians guarantees balanced partitions, yielding T(n) ≤ T(n/5) + T(7n/10) + O(n) = O(n)."
    },
    {
      q: "The Bellman-Ford algorithm detects negative weight cycles in a graph with V vertices and E edges in:",
      options: ["O(V * E)", "O(V + E)", "O(V^2)", "O(E log V)"],
      correct: 0,
      marks: 1,
      exp: "Relaxing all E edges V times gives an asymptotic time complexity of O(V * E)."
    },
    {
      q: "The standard 0/1 Knapsack problem with capacity W and n items can be solved via dynamic programming in:",
      options: ["O(n * W) pseudo-polynomial time", "O(n log n)", "O(2^n) strictly", "O(W log n)"],
      correct: 0,
      marks: 2,
      exp: "The 2D DP table computation runs in O(n*W), which is pseudo-polynomial in input size."
    }
  ],

  "dl": [
    {
      q: "How many 2-to-1 multiplexers are required to implement a 4-variable Boolean function?",
      options: ["7", "8", "15", "16"],
      correct: 0,
      marks: 2,
      exp: "A full multiplexer tree requires 4 (level 1) + 2 (level 2) + 1 (level 3) = 7 multiplexers."
    },
    {
      q: "A Johnson counter constructed with 4 flip-flops has how many distinct states?",
      options: ["8", "16", "4", "10"],
      correct: 0,
      marks: 1,
      exp: "An n-bit Johnson counter cycles through 2n states. For n = 4, number of states = 2 * 4 = 8."
    },
    {
      q: "The minimum number of 2-input NAND gates required to build an XOR gate is:",
      options: ["4", "5", "3", "6"],
      correct: 0,
      marks: 1,
      exp: "Standard realization of A ⊕ B using NAND logic requires exactly 4 two-input NAND gates."
    }
  ],

  "coa": [
    {
      q: "In an ideal 5-stage pipeline without hazards, how many clock cycles are needed to execute 100 instructions?",
      options: ["104", "100", "500", "105"],
      correct: 0,
      marks: 2,
      exp: "Total clock cycles = k + (n - 1) = 5 + (100 - 1) = 104 cycles."
    },
    {
      q: "A 4-way set associative cache has 64 KB total size and 64-byte blocks. How many sets are there?",
      options: ["256", "512", "1024", "128"],
      correct: 0,
      marks: 2,
      exp: "Total cache lines = 64 KB / 64 B = 1024 lines. Sets = 1024 / 4 = 256 sets."
    },
    {
      q: "Which addressing mode facilitates runtime program relocation?",
      options: ["PC-Relative / Base Register", "Direct", "Immediate", "Absolute"],
      correct: 0,
      marks: 1,
      exp: "PC-relative and base register addressing calculate targets as offsets, allowing code relocation without modification."
    }
  ],

  "toc": [
    {
      q: "The language L = {aⁿ bⁿ cⁿ | n ≥ 1} is classified as:",
      options: ["Context-Sensitive (Not CFL)", "Context-Free", "Regular", "Unrestricted only"],
      correct: 0,
      marks: 1,
      exp: "Matching 3 dependent counts simultaneously exceeds single stack PDA limits and requires a CSL."
    },
    {
      q: "Which of the following problems is decidable for Turing machines?",
      options: ["None of these (Undecidable by Rice's Theorem)", "Halting problem", "Emptiness problem", "Equivalence of two TMs"],
      correct: 0,
      marks: 1,
      exp: "By Rice's Theorem, every non-trivial semantic property of Turing machine languages is undecidable."
    },
    {
      q: "The class of regular languages is NOT closed under:",
      options: ["Subset operation", "Union", "Intersection", "Complement"],
      correct: 0,
      marks: 1,
      exp: "A subset of a regular language is not necessarily regular (e.g., {aⁿ bⁿ} ⊂ a*b*)."
    }
  ],

  "cd": [
    {
      q: "Which bottom-up parser is strictly the most powerful among deterministic shift-reduce parsers?",
      options: ["Canonical LR(1)", "LALR(1)", "SLR(1)", "Operator Precedence"],
      correct: 0,
      marks: 1,
      exp: "CLR(1) retains complete lookahead sets without state merging, making it strictly the most powerful."
    },
    {
      q: "Static Single Assignment (SSA) form guarantees that:",
      options: ["Every variable is defined exactly once", "No loops exist", "Registers are globally allocated", "Dead code is eliminated"],
      correct: 0,
      marks: 1,
      exp: "SSA requires that every variable in the intermediate representation has exactly one assignment definition."
    },
    {
      q: "Left recursion in a grammar causes infinite loops in which type of parser?",
      options: ["Top-Down (LL(1))", "Bottom-Up (LR(1))", "Shift-Reduce", "CLR(1)"],
      correct: 0,
      marks: 1,
      exp: "Top-down predictive recursive descent parsers loop infinitely when expanding left-recursive non-terminals."
    }
  ],

  "os": [
    {
      q: "Belady's Anomaly can occur in which page replacement algorithm?",
      options: ["FIFO", "LRU", "Optimal", "LFU (pure stack based)"],
      correct: 0,
      marks: 1,
      exp: "FIFO is not a stack-based algorithm, making it susceptible to Belady's Anomaly."
    },
    {
      q: "Which condition is NOT strictly required for a deadlock to occur?",
      options: ["Preemption", "Mutual Exclusion", "Hold and Wait", "Circular Wait"],
      correct: 0,
      marks: 1,
      exp: "Deadlock requires No Preemption. Allowing resource preemption breaks the deadlock condition."
    },
    {
      q: "In Unix, what does `fork()` return to the newly created child process?",
      options: ["0", "Child PID", "Parent PID", "-1"],
      correct: 0,
      marks: 1,
      exp: "fork() returns 0 to the child process and the child's PID to the parent process."
    }
  ],

  "dbms": [
    {
      q: "A transaction schedule is conflict serializable if and only if its precedence graph is:",
      options: ["Acyclic (contains no cycles)", "Cyclic", "Fully connected", "Bipartite"],
      correct: 0,
      marks: 1,
      exp: "An acyclic serialization graph guarantees that transactions can be topologically sorted into a serial schedule."
    },
    {
      q: "A relation in BCNF is guaranteed to eliminate all anomalies caused by:",
      options: ["Functional dependencies", "Join dependencies", "Multivalued dependencies", "Foreign keys"],
      correct: 0,
      marks: 1,
      exp: "In BCNF, every non-trivial determinant is a superkey, eliminating all FD-based redundancy."
    },
    {
      q: "In a B+ tree index of order p, leaf nodes contain record pointers while internal nodes store:",
      options: ["Search keys and child pointers", "Full data records", "Only hash buckets", "Parent pointers only"],
      correct: 0,
      marks: 2,
      exp: "Internal nodes only store router search keys and child subtree pointers for fast traversal."
    }
  ],

  "cn": [
    {
      q: "In IPv4 packets, which header field prevents packets from circulating endlessly inside routing loops?",
      options: ["TTL (Time To Live)", "Checksum", "Identification", "Window Size"],
      correct: 0,
      marks: 1,
      exp: "Routers decrement TTL by 1 at each hop. Packets reaching TTL = 0 are discarded."
    },
    {
      q: "What is the maximum data payload size in a standard IEEE 802.3 Ethernet frame?",
      options: ["1500 bytes", "64 bytes", "1518 bytes", "65535 bytes"],
      correct: 0,
      marks: 1,
      exp: "The standard Ethernet MTU allows up to 1500 bytes of IP payload."
    },
    {
      q: "Which protocol operates over UDP port 53 to resolve domain names?",
      options: ["DNS", "HTTP", "FTP", "SMTP"],
      correct: 0,
      marks: 1,
      exp: "DNS relies on UDP port 53 for fast, low-latency domain name queries."
    }
  ],

  // ==========================================
  // 2. PLACEMENT PREPARATION MODULES
  // ==========================================
  "dsa-interview": [
    {
      q: "Which data structure is most optimal for implementing an LRU (Least Recently Used) Cache?",
      options: ["Doubly Linked List + Hash Map", "Singly Linked List + Binary Search", "Array + Stack", "Min-Heap only"],
      correct: 0,
      marks: 2,
      exp: "A Doubly Linked List paired with a Hash Map offers O(1) lookup, insertion, and deletion for cache operations."
    },
    {
      q: "What is the time complexity to find a cycle in a linked list using Floyd's Tortoise and Hare algorithm?",
      options: ["O(n) time, O(1) space", "O(n log n) time, O(n) space", "O(n^2) time, O(1) space", "O(1) time, O(n) space"],
      correct: 0,
      marks: 1,
      exp: "Floyd's algorithm advances two pointers (slow by 1, fast by 2), detecting cycles in O(n) time and O(1) auxiliary space."
    }
  ],

  "oops": [
    {
      q: "Which of the following OOP concepts is achieved via method overriding at runtime?",
      options: ["Run-time Polymorphism", "Compile-time Polymorphism", "Encapsulation only", "Operator Overloading"],
      correct: 0,
      marks: 1,
      exp: "Method overriding in subclasses implements runtime dynamic binding polymorphism."
    },
    {
      q: "Why are virtual destructors used in C++ base classes?",
      options: ["To prevent memory leaks when deleting derived objects via base pointers", "To make the class abstract", "To prevent inheritance", "To speed up compilation"],
      correct: 0,
      marks: 1,
      exp: "Declaring a virtual destructor ensures that the derived class destructor is called when deleting an object through a base pointer."
    }
  ],

  "dbms-sql": [
    {
      q: "In SQL, which clause is strictly required when filtering the output of an aggregate function like COUNT() or AVG()?",
      options: ["HAVING", "WHERE", "GROUP BY only", "ORDER BY"],
      correct: 0,
      marks: 1,
      exp: "The WHERE clause filters individual rows before aggregation, whereas HAVING filters aggregated groups."
    },
    {
      q: "What is the difference between TRUNCATE and DELETE in SQL?",
      options: ["TRUNCATE is DDL and cannot be rolled back easily; DELETE is DML", "DELETE cannot use WHERE clauses", "TRUNCATE deletes row-by-row with individual logs", "Both are identical"],
      correct: 0,
      marks: 1,
      exp: "TRUNCATE is a DDL operation that resets high-water marks and deallocates pages, whereas DELETE is a row-by-row DML command."
    }
  ],

  "os-core": [
    {
      q: "What is the difference between a process and a thread?",
      options: ["Threads of the same process share the same address space; processes have separate address spaces", "Processes share memory by default", "Threads cannot execute concurrently", "A process has no overhead"],
      correct: 0,
      marks: 1,
      exp: "Threads within the same process share code, data, and OS resources, but have individual program counters and stacks."
    }
  ],

  "cn-interview": [
    {
      q: "What are the flags used in the standard TCP 3-way handshake during connection establishment?",
      options: ["SYN, SYN-ACK, ACK", "SYN, ACK, FIN", "ACK, SYN, RST", "SYN, DATA, ACK"],
      correct: 0,
      marks: 1,
      exp: "Client sends SYN, server responds with SYN-ACK, and client acknowledges with ACK."
    }
  ],

  "system-design": [
    {
      q: "Which database partitioning technique distributes data evenly across nodes using a ring structure and virtual nodes?",
      options: ["Consistent Hashing", "Round Robin Partitioning", "Range Partitioning", "Vertical Sharding"],
      correct: 0,
      marks: 2,
      exp: "Consistent Hashing minimizes key remapping when nodes are added or removed in distributed storage systems."
    },
    {
      q: "In the CAP Theorem, which two properties are prioritized by distributed databases like Cassandra under network partitions?",
      options: ["Availability and Partition Tolerance (AP)", "Consistency and Availability (CA)", "Consistency and Partition Tolerance (CP)", "All three simultaneously"],
      correct: 0,
      marks: 1,
      exp: "Cassandra provides eventual consistency, prioritizing Availability and Partition Tolerance (AP)."
    }
  ],

  "quant-apt": [
    {
      q: "A sum of money doubles itself in 5 years at simple interest. What is the annual interest rate?",
      options: ["20%", "15%", "25%", "10%"],
      correct: 0,
      marks: 1,
      exp: "SI = P in 5 years => Rate = (P * 100) / (P * 5) = 20%."
    }
  ],

  "logical-reasoning": [
    {
      q: "If in a certain code, 'COMPUTER' is written as 'RFUVQNPC', how is 'MEDICINE' written in that code?",
      options: ["EOJDJEFM", "EOJDEJFM", "MFEJDJOE", "EOJDJFEM"],
      correct: 0,
      marks: 1,
      exp: "The first and last letters are swapped, and all intermediate letters are shifted by +1."
    }
  ],

  "verbal-ability": [
    {
      q: "Select the word that is opposite in meaning to 'CANDID':",
      options: ["Deceitful", "Blunt", "Frank", "Honest"],
      correct: 0,
      marks: 1,
      exp: "'Candid' means truthful and straightforward; 'Deceitful' is its direct antonym."
    }
  ],

  "web-tech": [
    {
      q: "In JavaScript, what is the output of `typeof NaN`?",
      options: ["number", "NaN", "undefined", "object"],
      correct: 0,
      marks: 1,
      exp: "In the ECMAScript specification, NaN (Not-a-Number) is a special numeric value, so `typeof NaN` returns 'number'."
    }
  ]
};
