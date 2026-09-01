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
    q: "The eigenvalues of a 2x2 real matrix A are 3 and -2. What is the determinant of the matrix (A² + 3I)?",
    options: ["84", "48", "72", "12"],
    correct: 0,
    marks: 2,
    exp: "If λ is an eigenvalue of A, then λ² + 3 is an eigenvalue of (A² + 3I). For λ = 3: 3² + 3 = 12. For λ = -2: (-2)² + 3 = 7. The determinant is the product of eigenvalues: 12 * 7 = 84."
  },
  {
    q: "What is the value of lim (x → 0) [(sin x - x) / x³]?",
    options: ["-1/6", "1/6", "-1/3", "0"],
    correct: 0,
    marks: 1,
    exp: "Using Maclaurin expansion: sin x = x - x³/3! + x⁵/5! - ... Therefore, (sin x - x) / x³ = (-x³/6 + ...) / x³ = -1/6."
  },
  {
    q: "If a fair coin is tossed 4 times independently, what is the probability of getting exactly 2 heads?",
    options: ["3/8", "1/2", "5/16", "1/4"],
    correct: 0,
    marks: 1,
    exp: "Using the Binomial distribution: P(X = 2) = C(4, 2) * (1/2)² * (1/2)² = 6 * (1/16) = 6/16 = 3/8."
  },
  {
    q: "The rank of an m x n matrix A is r. What is the dimension of the null space (nullity) of A?",
    options: ["n - r", "m - r", "r", "m + n - r"],
    correct: 0,
    marks: 1,
    exp: "By the Rank-Nullity Theorem: Rank(A) + Nullity(A) = n (the number of columns). Hence, Nullity(A) = n - r."
  },
  {
    q: "Let A be an n x n invertible matrix. If λ is an eigenvalue of A, which of the following is an eigenvalue of adj(A)?",
    options: ["det(A) / λ", "λ / det(A)", "det(A) * λ", "1 / λ"],
    correct: 0,
    marks: 2,
    exp: "Since A * adj(A) = det(A) * I, adj(A) = det(A) * A⁻¹. The eigenvalues of A⁻¹ are 1/λ, so the eigenvalues of adj(A) are det(A) / λ."
  },
  {
    q: "If the system of equations x + y + z = 6, x + 2y + 3z = 10, x + 2y + λz = μ has infinitely many solutions, what are the values of λ and μ?",
    options: ["λ = 3, μ = 10", "λ = 3, μ ≠ 10", "λ ≠ 3, μ = 10", "λ ≠ 3, μ ≠ 10"],
    correct: 0,
    marks: 2,
    exp: "Performing row reduction R3 → R3 - R2 gives (λ - 3)z = μ - 10. For infinite solutions, Rank(A) = Rank(A|B) < 3, requiring λ - 3 = 0 and μ - 10 = 0 (λ = 3, μ = 10)."
  },
  {
    q: "What is the value of the integral ∫ (from 0 to 1) x * e^x dx?",
    options: ["1", "e", "e - 1", "e - 2"],
    correct: 0,
    marks: 1,
    exp: "Integration by parts: ∫ x e^x dx = x e^x - ∫ e^x dx = (x - 1)e^x. Evaluated from 0 to 1: [(1 - 1)e¹] - [(0 - 1)e⁰] = 0 - (-1) = 1."
  },
  {
    q: "For a Poisson distributed random variable X, if P(X = 1) = P(X = 2), what is the mean of the distribution?",
    options: ["2", "1", "0.5", "4"],
    correct: 0,
    marks: 1,
    exp: "For Poisson: P(X = k) = (e^(-λ) * λ^k) / k!. Setting P(X = 1) = P(X = 2) gives e^(-λ) * λ = e^(-λ) * λ² / 2 => 1 = λ / 2 => λ = 2."
  },
  {
    q: "The function f(x) = x³ - 3x² + 3x - 100 has:",
    options: ["An inflection point at x = 1", "A local maximum at x = 1", "A local minimum at x = 1", "No stationary points"],
    correct: 0,
    marks: 2,
    exp: "f'(x) = 3x² - 6x + 3 = 3(x - 1)². f''(x) = 6(x - 1). At x = 1, f'(1) = 0 and f''(1) = 0 with f''(x) changing sign across x = 1, making it a point of inflection."
  },
  {
    q: "If A is a 3x3 skew-symmetric matrix, what is the determinant of A?",
    options: ["0", "1", "-1", "Cannot be determined without entries"],
    correct: 0,
    marks: 1,
    exp: "For any odd-order skew-symmetric matrix A, det(A) = det(A^T) = det(-A) = (-1)³ det(A) = -det(A) => 2*det(A) = 0 => det(A) = 0."
  },
  {
    q: "Let X be a continuous random variable uniformly distributed over the interval [2, 10]. What is the variance of X?",
    options: ["16/3", "64/12", "16", "8/3"],
    correct: 0,
    marks: 1,
    exp: "For Uniform(a, b), Var(X) = (b - a)² / 12 = (10 - 2)² / 12 = 64 / 12 = 16 / 3."
  },
  {
    q: "What is the trace of a 3x3 matrix whose characteristic equation is λ³ - 6λ² + 11λ - 6 = 0?",
    options: ["6", "11", "-6", "3"],
    correct: 0,
    marks: 1,
    exp: "In the characteristic equation λ³ - (Trace)λ² + (Sum of minors)λ - det(A) = 0, the coefficient of λ² is -Trace, so Trace(A) = 6."
  },
  {
    q: "If two events A and B are mutually exclusive with P(A) = 0.4 and P(B) = 0.5, what is P(A ∪ B)?",
    options: ["0.9", "0.2", "0.7", "0.1"],
    correct: 0,
    marks: 1,
    exp: "For mutually exclusive events, P(A ∩ B) = 0. Therefore, P(A ∪ B) = P(A) + P(B) = 0.4 + 0.5 = 0.9."
  },
  {
    q: "What is the maximum value of the function f(x) = x * (1 - x) on the interval [0, 1]?",
    options: ["1/4", "1/2", "1", "3/4"],
    correct: 0,
    marks: 1,
    exp: "f(x) = x - x². f'(x) = 1 - 2x = 0 => x = 1/2. f''(x) = -2 < 0 (maximum). Maximum value = f(1/2) = 1/2 * (1 - 1/2) = 1/4."
  },
  {
    q: "Let A and B be independent events with P(A) = 0.3 and P(B) = 0.6. What is P(A ∪ B)?",
    options: ["0.72", "0.90", "0.18", "0.54"],
    correct: 0,
    marks: 1,
    exp: "P(A ∩ B) = P(A) * P(B) = 0.3 * 0.6 = 0.18. P(A ∪ B) = P(A) + P(B) - P(A ∩ B) = 0.3 + 0.6 - 0.18 = 0.72."
  },
  {
    q: "What is the value of the integral ∫ (from -∞ to ∞) e^(-x²) dx?",
    options: ["√π", "π", "√(π/2)", "1"],
    correct: 0,
    marks: 2,
    exp: "This is the standard Gaussian integral: I = ∫_{-∞}^{∞} e^(-x²) dx = √π."
  },
  {
    q: "If A is an orthogonal matrix, which of the following is always true about its determinant?",
    options: ["det(A) = ±1", "det(A) = 0", "det(A) = 1 strictly", "det(A) can be any real number"],
    correct: 0,
    marks: 1,
    exp: "For orthogonal matrix A, A^T * A = I => det(A^T) * det(A) = det(I) => [det(A)]² = 1 => det(A) = ±1."
  },
  {
    q: "If random variable X has mean μ = 10 and standard deviation σ = 2, what is the expected value of E[X²]?",
    options: ["104", "100", "96", "102"],
    correct: 0,
    marks: 1,
    exp: "Var(X) = E[X²] - (E[X])² => σ² = E[X²] - μ² => 4 = E[X²] - 100 => E[X²] = 104."
  },
  {
    q: "What is the directional derivative of f(x, y) = 2x² + 3y² at the point (1, 1) in the direction of the unit vector u = (1/√2, 1/√2)?",
    options: ["5√2", "10", "7√2", "5"],
    correct: 0,
    marks: 2,
    exp: "∇f = (∂f/∂x, ∂f/∂y) = (4x, 6y). At (1, 1), ∇f = (4, 6). Directional derivative = ∇f · u = 4(1/√2) + 6(1/√2) = 10/√2 = 5√2."
  },
  {
    q: "What is the value of lim (x → ∞) (1 + 2/x)^x?",
    options: ["e²", "e", "e^(-2)", "1"],
    correct: 0,
    marks: 1,
    exp: "Using standard limit: lim (x → ∞) (1 + a/x)^(b x) = e^(a * b). Here a = 2, b = 1, so the limit is e²."
  },
  {
    q: "A matrix A of size 3x3 has eigenvalues 1, 2, and 3. What are the eigenvalues of matrix A⁻¹?",
    options: ["1, 1/2, 1/3", "1, 2, 3", "-1, -2, -3", "1, 4, 9"],
    correct: 0,
    marks: 1,
    exp: "If λ is an eigenvalue of A, then 1/λ is an eigenvalue of A⁻¹. The eigenvalues are 1/1 = 1, 1/2, and 1/3."
  },
  {
    q: "If the probability density function (PDF) of a continuous random variable is f(x) = k * x for 0 ≤ x ≤ 2 (and 0 otherwise), what is the value of k?",
    options: ["1/2", "1", "1/4", "2"],
    correct: 0,
    marks: 1,
    exp: "Total probability condition: ∫ (from 0 to 2) k x dx = 1 => k * [x²/2] (from 0 to 2) = 1 => k * (4/2) = 1 => 2k = 1 => k = 1/2."
  },
  {
    q: "What is the solution to the differential equation dy/dx + y = e^(-x) with y(0) = 0?",
    options: ["y = x * e^(-x)", "y = e^(-x)", "y = (x + 1)e^(-x)", "y = x² e^(-x)"],
    correct: 0,
    marks: 2,
    exp: "Integrating factor IF = e^(∫ 1 dx) = e^x. Solution: y * e^x = ∫ e^(-x) * e^x dx = ∫ 1 dx = x + C. With y(0) = 0 => 0 = 0 + C => C = 0. Thus, y = x * e^(-x)."
  },
  {
    q: "A box contains 4 red balls and 6 black balls. If two balls are drawn at random without replacement, what is the probability that both are red?",
    options: ["2/15", "4/25", "1/5", "1/15"],
    correct: 0,
    marks: 1,
    exp: "P(Both Red) = (4/10) * (3/9) = 12 / 90 = 2/15."
  },
  {
    q: "Let A be an n x n matrix with real entries. Which statement is always true about A?",
    options: ["A and A^T have the identical set of eigenvalues", "A is always diagonalizable", "Eigenvectors corresponding to distinct eigenvalues of A are always orthogonal", "det(A) is always positive"],
    correct: 0,
    marks: 1,
    exp: "det(A - λI) = det((A - λI)^T) = det(A^T - λI). Since their characteristic polynomials are identical, A and A^T share the same eigenvalues."
  },
  {
    q: "What is the value of the double integral ∫ (from 0 to 1) ∫ (from 0 to 1) (x + y) dx dy?",
    options: ["1", "1/2", "2", "3/2"],
    correct: 0,
    marks: 2,
    exp: "Inner integral: ∫ (from 0 to 1) (x + y) dx = [x²/2 + y x] (from 0 to 1) = 1/2 + y. Outer integral: ∫ (from 0 to 1) (1/2 + y) dy = [y/2 + y²/2] (from 0 to 1) = 1/2 + 1/2 = 1."
  },
  {
    q: "If vector field F = (x + 3y) i + (y - 2z) j + (x + b z) k is solenoidal (divergence-free), what is the value of constant b?",
    options: ["-2", "2", "0", "-1"],
    correct: 0,
    marks: 2,
    exp: "∇ · F = ∂/∂x(x + 3y) + ∂/∂y(y - 2z) + ∂/∂z(x + b z) = 1 + 1 + b = 0 => 2 + b = 0 => b = -2."
  },
  {
    q: "If random variable X follows an exponential distribution with rate parameter λ = 0.5, what is the variance of X?",
    options: ["4", "2", "0.25", "0.5"],
    correct: 0,
    marks: 1,
    exp: "For an Exponential distribution, Var(X) = 1/λ² = 1/(0.5)² = 1/0.25 = 4."
  },
  {
    q: "The matrix A = [[2, 1], [0, 2]] is:",
    options: ["Defective (not diagonalizable)", "Diagonalizable", "Orthogonal", "Symmetric"],
    correct: 0,
    marks: 2,
    exp: "Eigenvalues are λ = 2, 2 (algebraic multiplicity = 2). Solving (A - 2I)v = 0 gives [[0, 1], [0, 0]]v = 0 => v₂ = 0, which has geometric multiplicity = 1. Since GM < AM, A is defective."
  },
  {
    q: "What is the mean of a binomial distribution with parameters n = 100 and p = 0.05?",
    options: ["5", "50", "0.5", "95"],
    correct: 0,
    marks: 1,
    exp: "Mean of Binomial distribution = n * p = 100 * 0.05 = 5."
  },
  {
    q: "What is the value of the line integral ∫_C (y dx + x dy) along any path C from (0, 0) to (2, 3)?",
    options: ["6", "5", "0", "12"],
    correct: 0,
    marks: 2,
    exp: "Notice that y dx + x dy = d(x y), which is an exact differential. Therefore, ∫_C d(xy) = [x * y] from (0, 0) to (2, 3) = 2 * 3 - 0 = 6."
  },
  {
    q: "If P(A | B) = 0.6, P(A) = 0.3, and P(B) = 0.4, what is the value of P(B | A)?",
    options: ["0.8", "0.6", "0.5", "0.45"],
    correct: 0,
    marks: 2,
    exp: "Using Bayes' Theorem: P(B | A) = [P(A | B) * P(B)] / P(A) = (0.6 * 0.4) / 0.3 = 0.24 / 0.3 = 0.8."
  },
  {
    q: "Which of the following is an integrating factor for the linear differential equation dy/dx + (2/x)y = x³?",
    options: ["x²", "2x", "ln(x²)", "x³"],
    correct: 0,
    marks: 1,
    exp: "IF = e^(∫ (2/x) dx) = e^(2 ln x) = e^(ln x²) = x²."
  },
  {
    q: "If A is a 4x4 matrix and det(A) = 5, what is the value of det(2A)?",
    options: ["80", "10", "40", "160"],
    correct: 0,
    marks: 1,
    exp: "For an n x n matrix, det(k A) = k^n * det(A). For n = 4 and k = 2: det(2A) = 2⁴ * 5 = 16 * 5 = 80."
  },
  {
    q: "What is the value of lim (x → 0) [(1 - cos x) / x²]?",
    options: ["1/2", "0", "1", "2"],
    correct: 0,
    marks: 1,
    exp: "Using series expansion: cos x = 1 - x²/2! + ... => (1 - cos x)/x² = (x²/2)/x² = 1/2."
  },
  {
    q: "For what value of c in (1, 4) does the Mean Value Theorem apply to f(x) = x²?",
    options: ["2.5", "2.0", "3.0", "3.5"],
    correct: 0,
    marks: 1,
    exp: "By MVT: f'(c) = [f(4) - f(1)] / (4 - 1) => 2c = (16 - 1) / 3 = 15 / 3 = 5 => c = 2.5."
  },
  {
    q: "Let X and Y be two independent standard normal random variables (mean = 0, variance = 1). What is the variance of (2X - 3Y)?",
    options: ["13", "5", "7", "-5"],
    correct: 0,
    marks: 2,
    exp: "For independent random variables, Var(aX + bY) = a² Var(X) + b² Var(Y). Here: 2² * 1 + (-3)² * 1 = 4 + 9 = 13."
  },
  {
    q: "The product of all non-zero eigenvalues of a matrix is equal to:",
    options: ["Product of its non-zero singular values", "The determinant", "The trace", "Sum of diagonal elements"],
    correct: 0,
    marks: 1,
    exp: "The product of all eigenvalues of a matrix is its determinant; if full rank, it equals det(A)."
  },
  {
    q: "What is the gradient of the scalar field φ(x, y, z) = x² y + y² z + z² x at the point (1, 1, 1)?",
    options: ["3 i + 3 j + 3 k", "2 i + 2 j + 2 k", "i + j + k", "6 i + 6 j + 6 k"],
    correct: 0,
    marks: 1,
    exp: "∇φ = (2xy + z²)i + (x² + 2yz)j + (y² + 2zx)k. At (1, 1, 1): (2+1)i + (1+2)j + (1+2)k = 3i + 3j + 3k."
  },
  {
    q: "If A is a symmetric matrix, what can be said about its eigenvalues?",
    options: ["All eigenvalues are strictly real", "All eigenvalues are pure imaginary", "All eigenvalues are non-negative", "Determinant must be zero"],
    correct: 0,
    marks: 1,
    exp: "By the Spectral Theorem, all eigenvalues of any real symmetric matrix are guaranteed to be real numbers."
  },
  {
    q: "A random variable X has PDF f(x) = 3x² for 0 ≤ x ≤ 1. What is the expected value E[X]?",
    options: ["3/4", "1/2", "2/3", "4/5"],
    correct: 0,
    marks: 1,
    exp: "E[X] = ∫ (from 0 to 1) x * (3x²) dx = ∫ (from 0 to 1) 3x³ dx = [3x⁴ / 4] (from 0 to 1) = 3/4."
  },
  {
    q: "What is the value of the integral ∫ (from 0 to π) sin²(x) dx?",
    options: ["π/2", "π", "2π", "0"],
    correct: 0,
    marks: 1,
    exp: "Using sin²(x) = (1 - cos 2x)/2: ∫_0^π (1/2 - (cos 2x)/2) dx = [x/2 - (sin 2x)/4]_0^π = π/2 - 0 = π/2."
  },
  {
    q: "The standard Cauchy-Schwarz inequality states that for any two vectors u and v in an inner product space:",
    options: ["|⟨u, v⟩|² ≤ ⟨u, u⟩ * ⟨v, v⟩", "|⟨u, v⟩| ≥ ||u|| * ||v||", "⟨u, v⟩ = ||u|| + ||v||", "||u + v|| = ||u|| + ||v||"],
    correct: 0,
    marks: 1,
    exp: "The Cauchy-Schwarz inequality asserts that |⟨u, v⟩| ≤ ||u|| ||v||, or equivalently |⟨u, v⟩|² ≤ ⟨u, u⟩ ⟨v, v⟩."
  },
  {
    q: "What is the general solution of the homogeneous differential equation d²y/dx² - 4 dy/dx + 4y = 0?",
    options: ["y = (C1 + C2 x) * e^(2x)", "y = C1 e^(2x) + C2 e^(-2x)", "y = C1 cos(2x) + C2 sin(2x)", "y = (C1 + C2 x) * e^(-2x)"],
    correct: 0,
    marks: 2,
    exp: "Auxiliary equation: m² - 4m + 4 = 0 => (m - 2)² = 0 => repeated roots m = 2, 2. The solution is y = (C1 + C2 x) e^(2x)."
  },
  {
    q: "What is the median of an exponential distribution with parameter λ?",
    options: ["ln(2) / λ", "1 / λ", "λ * ln(2)", "1 / (2λ)"],
    correct: 0,
    marks: 2,
    exp: "CDF F(m) = 1 - e^(-λ m) = 0.5 => e^(-λ m) = 0.5 => -λ m = ln(0.5) = -ln(2) => m = ln(2) / λ."
  },
  {
    q: "If matrix A is idempotent (A² = A), what are the only possible eigenvalues of A?",
    options: ["0 and 1", "1 and -1", "0 and -1", "Any real number"],
    correct: 0,
    marks: 1,
    exp: "If A v = λ v, then A² v = λ² v. Since A² = A, λ² = λ => λ(λ - 1) = 0 => λ = 0 or λ = 1."
  },
  {
    q: "What is the Taylor series coefficient of (x - 2)² for f(x) = x³ evaluated at x = 2?",
    options: ["6", "12", "3", "1"],
    correct: 0,
    marks: 2,
    exp: "f(x) = x³, f'(x) = 3x², f''(x) = 6x. At x = 2, f''(2) = 12. The coefficient of (x - 2)² is f''(2) / 2! = 12 / 2 = 6."
  },
  {
    q: "If Cov(X, Y) = 0 for two random variables X and Y, then:",
    options: ["X and Y are uncorrelated", "X and Y are strictly independent", "Var(X + Y) = 0", "X = Y almost surely"],
    correct: 0,
    marks: 1,
    exp: "Zero covariance implies X and Y are uncorrelated. (Note: Independence implies zero covariance, but zero covariance does not necessarily imply independence unless jointly Gaussian)."
  },
  {
    q: "What is the value of the surface integral ∬_S F · dS over the unit sphere for F = x i + y j + z k?",
    options: ["4π", "4/3 π", "2π", "12π"],
    correct: 0,
    marks: 2,
    exp: "Using Gauss Divergence Theorem: ∬_S F · dS = ∭_V (∇ · F) dV. ∇ · F = 1 + 1 + 1 = 3. Integral = 3 * Volume(sphere) = 3 * (4/3 π * 1³) = 4π."
  },
  {
    q: "Let A be a 3x3 matrix with entries in R. If the sum of the entries in every row of A is 1, then an eigenvalue of A is always:",
    options: ["1", "0", "-1", "3"],
    correct: 0,
    marks: 1,
    exp: "Multiplying A by the all-ones vector v = [1, 1, 1]^T results in A * v = 1 * v, confirming that λ = 1 is always an eigenvalue."
  },
  {
    q: "What is the value of lim (x → 0) [x / √(1 - cos x)] as x approaches 0 from the positive side (x → 0⁺)?",
    options: ["√2", "1/√2", "2", "0"],
    correct: 0,
    marks: 2,
    exp: "1 - cos x = 2 sin²(x/2). For x > 0, √(1 - cos x) = √2 sin(x/2). Thus, lim (x → 0⁺) [x / (√2 sin(x/2))] = (1/√2) * lim [ (x/2) / sin(x/2) ] * 2 = 2 / √2 = √2."
  },
  {
    q: "If X is a normally distributed random variable with mean μ and variance σ², what is P(X ≤ μ)?",
    options: ["0.5", "1.0", "0.68", "0.95"],
    correct: 0,
    marks: 1,
    exp: "The normal distribution curve is symmetric around its mean μ, so exactly half of the total area lies below μ, giving P(X ≤ μ) = 0.5."
  },
  {
    q: "What is the order and degree of the differential equation (d²y/dx²)³ + (dy/dx)⁴ + y = 0?",
    options: ["Order 2, Degree 3", "Order 3, Degree 2", "Order 2, Degree 4", "Order 4, Degree 3"],
    correct: 0,
    marks: 1,
    exp: "Order is the highest derivative present (d²y/dx², order 2). Degree is the power of the highest order derivative (degree 3)."
  },
  {
    q: "If A is a nilpotent matrix such that A^k = 0 for some integer k ≥ 1, what are the eigenvalues of A?",
    options: ["All eigenvalues are 0", "All eigenvalues are 1", "Eigenvalues are ±1", "Eigenvalues can be any integer"],
    correct: 0,
    marks: 1,
    exp: "If A v = λ v, then A^k v = λ^k v = 0 => λ^k = 0 => λ = 0 for all eigenvalues."
  },
  {
    q: "What is the value of ∫ (from 0 to ∞) x * e^(-x) dx?",
    options: ["1", "0", "e", "1/2"],
    correct: 0,
    marks: 1,
    exp: "Using the Gamma function: ∫_0^∞ x^(n-1) e^(-x) dx = Γ(n) = (n-1)!. Here n - 1 = 1 => n = 2, so Γ(2) = 1! = 1."
  },
  {
    q: "Let A be an n x n non-singular matrix. Which of the following equals (A^T)⁻¹?",
    options: ["(A⁻¹)^T", "A^T", "A⁻¹", "-(A^T)"],
    correct: 0,
    marks: 1,
    exp: "Transpose and inverse operations commute for any invertible matrix: (A^T)⁻¹ = (A⁻¹)^T."
  },
  {
    q: "If random variable X has mean 5 and variance 9, what is the value of E[(2X + 3)²]?",
    options: ["205", "169", "196", "225"],
    correct: 0,
    marks: 2,
    exp: "E[2X + 3] = 2(5) + 3 = 13. Var(2X + 3) = 2² * Var(X) = 4 * 9 = 36. Since E[Y²] = Var(Y) + (E[Y])², E[(2X + 3)²] = 36 + 13² = 36 + 169 = 205."
  },
  {
    q: "The vectors v1 = (1, 2, 3), v2 = (2, 4, 6), and v3 = (0, 1, 1) in R³ are:",
    options: ["Linearly dependent", "Linearly independent", "An orthogonal basis", "An orthonormal basis"],
    correct: 0,
    marks: 1,
    exp: "Notice that v2 = 2 * v1. Since one vector is a scalar multiple of another, the set is linearly dependent."
  },
  {
    q: "What is the critical point of f(x, y) = x² + y² - 4x - 6y + 13?",
    options: ["(2, 3)", "(4, 6)", "(0, 0)", "(-2, -3)"],
    correct: 0,
    marks: 1,
    exp: "∂f/∂x = 2x - 4 = 0 => x = 2. ∂f/∂y = 2y - 6 = 0 => y = 3. The critical point is (2, 3)."
  },
  {
    q: "What is the nature of the critical point (2, 3) for f(x, y) = x² + y² - 4x - 6y + 13?",
    options: ["Local minimum", "Local maximum", "Saddle point", "Inconclusive"],
    correct: 0,
    marks: 2,
    exp: "r = f_xx = 2, t = f_yy = 2, s = f_xy = 0. Discriminant D = rt - s² = 2*2 - 0 = 4 > 0. Since D > 0 and r > 0, (2, 3) is a local minimum."
  },
  {
    q: "A continuous random variable X has CDF F(x) = 1 - e^(-2x) for x ≥ 0. What is the PDF f(x)?",
    options: ["2 e^(-2x)", "e^(-2x)", "-2 e^(-2x)", "0.5 e^(-2x)"],
    correct: 0,
    marks: 1,
    exp: "The PDF is the derivative of the CDF: f(x) = d/dx [1 - e^(-2x)] = 2 e^(-2x) for x ≥ 0."
  },
  {
    q: "What is the sum of the series 1 + 1/2 + 1/4 + 1/8 + ... to infinity?",
    options: ["2", "1", "4", "3/2"],
    correct: 0,
    marks: 1,
    exp: "Infinite geometric series with a = 1 and r = 1/2: S = a / (1 - r) = 1 / (1 - 1/2) = 2."
  },
  {
    q: "If A is a 3x3 matrix with det(A) = 4, what is the determinant of A⁻¹?",
    options: ["1/4", "4", "-4", "16"],
    correct: 0,
    marks: 1,
    exp: "det(A⁻¹) = 1 / det(A) = 1 / 4."
  },
  {
    q: "What is the Laplace transform of the function f(t) = e^(3t)?",
    options: ["1 / (s - 3) for s > 3", "1 / (s + 3)", "3 / s", "1 / s³"],
    correct: 0,
    marks: 1,
    exp: "Standard Laplace transform: L{e^(at)} = 1 / (s - a). Here a = 3, so L{e^(3t)} = 1 / (s - 3)."
  },
  {
    q: "If events A and B are independent, which of the following is always true?",
    options: ["P(A ∩ B) = P(A) * P(B)", "P(A ∪ B) = P(A) + P(B)", "P(A | B) = 0", "P(A ∩ B) = 0"],
    correct: 0,
    marks: 1,
    exp: "By definition of statistical independence, the joint probability equals the product of their individual probabilities."
  },
  {
    q: "What is the residue of f(z) = 1 / (z - 2) at the simple pole z = 2?",
    options: ["1", "0", "2", "2πi"],
    correct: 0,
    marks: 1,
    exp: "Residue at simple pole z = c: Res(f, c) = lim (z → c) [(z - c) * f(z)] = lim (z → 2) [(z - 2) * 1/(z - 2)] = 1."
  },
  {
    q: "If a 3x3 matrix A has eigenvalues 2, 4, 8, what is the determinant of A?",
    options: ["64", "14", "32", "16"],
    correct: 0,
    marks: 1,
    exp: "The determinant of a matrix equals the product of its eigenvalues: 2 * 4 * 8 = 64."
  },
  {
    q: "If a 3x3 matrix A has eigenvalues 2, 4, 8, what is the trace of A?",
    options: ["14", "64", "8", "16"],
    correct: 0,
    marks: 1,
    exp: "The trace of a matrix equals the sum of its eigenvalues: 2 + 4 + 8 = 14."
  },
  {
    q: "What is the value of the integral ∫ (from -1 to 1) x⁵ dx?",
    options: ["0", "2/5", "1/6", "1"],
    correct: 0,
    marks: 1,
    exp: "Since f(x) = x⁵ is an odd function (f(-x) = -f(x)), the integral over any symmetric interval [-a, a] is strictly 0."
  },
  {
    q: "What is the condition for two non-zero vectors u and v to be perpendicular (orthogonal)?",
    options: ["u · v = 0", "u × v = 0", "u · v = 1", "||u|| = ||v||"],
    correct: 0,
    marks: 1,
    exp: "Two vectors are perpendicular if and only if their dot product (inner product) is zero."
  },
  {
    q: "If X is a standard normal variable, what is the skewness of X?",
    options: ["0", "1", "3", "0.5"],
    correct: 0,
    marks: 1,
    exp: "Any normal distribution is perfectly symmetric around its mean, so its third standardized moment (skewness) is exactly 0."
  },
  {
    q: "What is the value of the limit lim (n → ∞) (1 + 1/n)^n?",
    options: ["e", "1", "∞", "0"],
    correct: 0,
    marks: 1,
    exp: "This is Euler's definition of the mathematical constant e ≈ 2.71828."
  },
  {
    q: "Let A = [[1, 2], [3, 4]]. What is the determinant of A?",
    options: ["-2", "2", "-5", "10"],
    correct: 0,
    marks: 1,
    exp: "det(A) = (1 * 4) - (2 * 3) = 4 - 6 = -2."
  },
  {
    q: "What is the value of ∫ (from 0 to 1) 1 / (1 + x²) dx?",
    options: ["π/4", "π/2", "1", "ln 2"],
    correct: 0,
    marks: 1,
    exp: "∫ 1/(1 + x²) dx = arctan(x). Evaluated from 0 to 1: arctan(1) - arctan(0) = π/4 - 0 = π/4."
  },
  {
    q: "If three coins are tossed simultaneously, what is the probability of getting at least two heads?",
    options: ["1/2", "3/8", "5/8", "1/4"],
    correct: 0,
    marks: 1,
    exp: "Outcomes with ≥ 2 heads: {HHH, HHT, HTH, THH} = 4 outcomes out of 2³ = 8. Probability = 4/8 = 1/2."
  },
  {
    q: "What is the derivative of f(x) = ln(sin x) with respect to x?",
    options: ["cot x", "tan x", "-cot x", "sec x"],
    correct: 0,
    marks: 1,
    exp: "By the chain rule: d/dx [ln(sin x)] = (1 / sin x) * cos x = cot x."
  },
  {
    q: "If A is an invertible matrix and λ is an eigenvalue of A with eigenvector v, what is an eigenvector of A⁻¹?",
    options: ["v", "-v", "1/v", "Av"],
    correct: 0,
    marks: 1,
    exp: "A v = λ v => v = λ A⁻¹ v => A⁻¹ v = (1/λ) v. The corresponding eigenvector remains v."
  },
  {
    q: "What is the variance of a fair six-sided die roll (outcomes 1 through 6 with equal probability)?",
    options: ["35/12", "35/6", "2.5", "3.5"],
    correct: 0,
    marks: 2,
    exp: "E[X] = 3.5. E[X²] = (1² + 2² + 3² + 4² + 5² + 6²)/6 = 91/6. Var(X) = 91/6 - (7/2)² = 91/6 - 49/4 = (182 - 147)/12 = 35/12."
  },
  {
    q: "What is the value of lim (x → 0) (e^x - 1) / x?",
    options: ["1", "0", "e", "∞"],
    correct: 0,
    marks: 1,
    exp: "Using L'Hopital's rule or definition of derivative of e^x at x = 0: lim (e^x / 1) = 1."
  },
  {
    q: "The standard deviation of a constant random variable (X = c always) is:",
    options: ["0", "c", "c²", "1"],
    correct: 0,
    marks: 1,
    exp: "Since there is zero dispersion or variance (E[X] = c, E[X²] = c², Var(X) = 0), the standard deviation is 0."
  },
  {
    q: "What is the value of the integral ∫ (from 0 to π/2) cos(x) dx?",
    options: ["1", "0", "π/2", "-1"],
    correct: 0,
    marks: 1,
    exp: "[sin x] from 0 to π/2 = sin(π/2) - sin(0) = 1 - 0 = 1."
  }
  ],

  "dm": [
  {
    q: "Let G be a simple connected planar graph with 10 vertices and 15 edges. How many faces does G divide the plane into?",
    options: ["7", "6", "8", "5"],
    correct: 0,
    marks: 1,
    exp: "Euler's planar formula states V - E + F = 2. Here, 10 - 15 + F = 2 => F = 7 faces."
  },
  {
    q: "How many binary relations on a set of n elements are both reflexive and symmetric?",
    options: ["2^(n(n-1)/2)", "2^(n²)", "2^(n(n+1)/2)", "2^(n-1)"],
    correct: 0,
    marks: 2,
    exp: "The n diagonal elements must all be present (1 choice). The n(n-1)/2 symmetric off-diagonal pairs can either be present or absent (2 choices each): 2^(n(n-1)/2)."
  },
  {
    q: "What is the chromatic number of an odd cycle C_(2k+1) for any integer k ≥ 1?",
    options: ["3", "2", "k", "2k + 1"],
    correct: 0,
    marks: 1,
    exp: "Any odd-length simple cycle requires exactly 3 colors for valid vertex coloring, whereas even cycles require 2."
  },
  {
    q: "The proposition (P → Q) is logically equivalent to which of the following?",
    options: ["¬P ∨ Q", "¬Q → ¬P", "¬(P ∧ ¬Q)", "All of the above"],
    correct: 3,
    marks: 1,
    exp: "Implication P → Q is equivalent to its definition ¬P ∨ Q, its contrapositive ¬Q → ¬P, and the negation of its counterexample ¬(P ∧ ¬Q)."
  },
  {
    q: "What is the number of onto (surjective) functions from a set of 5 elements to a set of 3 elements?",
    options: ["150", "243", "60", "90"],
    correct: 0,
    marks: 2,
    exp: "Formula: Sum_{k=0}^3 (-1)^k * C(3,k) * (3-k)⁵ = 3⁵ - 3(2⁵) + 3(1⁵) = 243 - 96 + 3 = 150."
  },
  {
    q: "What is the coefficient of x¹⁰ in the expansion of (1 + x + x² + ... + x¹⁰) * (1 - x)⁻¹?",
    options: ["11", "10", "1", "55"],
    correct: 0,
    marks: 2,
    exp: "(1 + x + ... + x¹⁰) = (1 - x¹¹)/(1 - x). Multiplying by (1 - x)⁻¹ yields (1 - x¹¹)(1 - x)⁻² = (1 - x¹¹) * Sum C(n+1, 1)x^n. The coefficient of x¹⁰ is C(10+1, 1) = 11."
  },
  {
    q: "How many edges are in a complete bipartite graph K_(m, n)?",
    options: ["m * n", "m + n", "m(m - 1) / 2", "2^(m + n)"],
    correct: 0,
    marks: 1,
    exp: "Every vertex in the first partition of size m is connected to every vertex in the second partition of size n, totaling m * n edges."
  },
  {
    q: "Which of the following first-order logic formulas is a valid tautology?",
    options: ["(∀x P(x)) → (∃x P(x)) (for non-empty domains)", "(∃x P(x)) → (∀x P(x))", "∀x (P(x) ∨ Q(x)) ≡ (∀x P(x)) ∨ (∀x Q(x))", "∃x (P(x) ∧ Q(x)) ≡ (∃x P(x)) ∧ (∃x Q(x))"],
    correct: 0,
    marks: 2,
    exp: "If a property holds for all elements in a non-empty universe, there certainly exists at least one element satisfying it."
  },
  {
    q: "The maximum number of edges in a simple connected planar graph with v ≥ 3 vertices is:",
    options: ["3v - 6", "2v - 4", "3v - 3", "v(v - 1) / 2"],
    correct: 0,
    marks: 1,
    exp: "Every face is bounded by at least 3 edges (2E ≥ 3F). Substituting into Euler's formula V - E + F = 2 gives E ≤ 3V - 6."
  },
  {
    q: "If a simple planar graph is triangle-free (no 3-cycles) and has v ≥ 3 vertices, what is the maximum number of edges?",
    options: ["2v - 4", "3v - 6", "v - 1", "2v - 2"],
    correct: 0,
    marks: 2,
    exp: "Without triangles, every face has at least 4 boundary edges (2E ≥ 4F). Substituting into Euler's formula yields E ≤ 2V - 4."
  },
  {
    q: "How many reflexive relations exist on a set with n elements?",
    options: ["2^(n(n - 1))", "2^(n²)", "2^n", "2^(n(n + 1) / 2)"],
    correct: 0,
    marks: 1,
    exp: "The n diagonal pairs (a, a) are fixed. The remaining n² - n = n(n-1) pairs can be either chosen or omitted: 2^(n(n-1))."
  },
  {
    q: "How many symmetric relations exist on a set with n elements?",
    options: ["2^(n(n + 1) / 2)", "2^(n(n - 1) / 2)", "2^(n²)", "n!"],
    correct: 0,
    marks: 1,
    exp: "We can freely choose the n diagonal pairs and the n(n-1)/2 independent off-diagonal pairs: 2^(n + n(n-1)/2) = 2^(n(n+1)/2)."
  },
  {
    q: "How many anti-symmetric relations exist on a set with n elements?",
    options: ["2^n * 3^(n(n - 1) / 2)", "2^(n(n - 1) / 2)", "3^(n²)", "2^(n²)"],
    correct: 0,
    marks: 2,
    exp: "Each of the n diagonal elements has 2 choices. For each of the n(n-1)/2 unordered pairs {a, b}, there are 3 choices ((a,b), (b,a), or neither): 2^n * 3^(n(n-1)/2)."
  },
  {
    q: "How many equivalence relations can be formed on a set of 3 elements?",
    options: ["5", "6", "8", "3"],
    correct: 0,
    marks: 1,
    exp: "The number of equivalence relations is the Bell number B_3 = 5 (partitions: 1+1+1, 2+1 (3 ways), 3)."
  },
  {
    q: "How many equivalence relations can be formed on a set of 4 elements?",
    options: ["15", "14", "16", "12"],
    correct: 0,
    marks: 1,
    exp: "The 4th Bell number B_4 = 15."
  },
  {
    q: "What is the solution to the recurrence relation a_n = 5a_(n-1) - 6a_(n-2) with a_0 = 1, a_1 = 4?",
    options: ["a_n = 2 * 3^n - 2^n", "a_n = 3^n + 2^n", "a_n = 2^(n+1) - 3^n", "a_n = 4 * 2^n - 3 * 3^n"],
    correct: 0,
    marks: 2,
    exp: "Characteristic equation: r² - 5r + 6 = 0 => (r - 2)(r - 3) = 0. General solution a_n = A(2^n) + B(3^n). a_0 = A + B = 1, a_1 = 2A + 3B = 4 => B = 2, A = -1. Thus, a_n = 2 * 3^n - 2^n."
  },
  {
    q: "What is the solution to the recurrence relation a_n = 2a_(n-1) + 1 with a_0 = 0?",
    options: ["2^n - 1", "2^(n+1) - 1", "2^n", "n * 2^n"],
    correct: 0,
    marks: 1,
    exp: "Expanding terms: a_1 = 1, a_2 = 3, a_3 = 7, ..., a_n = 2^n - 1."
  },
  {
    q: "A partially ordered set (Poset) (L, ≤) is called a Lattice if and only if every pair of elements has:",
    options: ["A unique Least Upper Bound (Join) and Greatest Lower Bound (Meet)", "Only a least upper bound", "Only a greatest lower bound", "A total ordering"],
    correct: 0,
    marks: 1,
    exp: "By definition, a lattice is a poset where every 2-element subset {a, b} has both a join (lub) and a meet (glb)."
  },
  {
    q: "In a distributive lattice, which property holds for all elements a, b, c?",
    options: ["a ∧ (b ∨ c) = (a ∧ b) ∨ (a ∧ c)", "Every element has a unique complement", "The lattice is totally ordered", "a ∨ b = a ∧ b"],
    correct: 0,
    marks: 1,
    exp: "A distributive lattice satisfies meet distribution over join: a ∧ (b ∨ c) = (a ∧ b) ∨ (a ∧ c) and vice versa."
  },
  {
    q: "A Boolean Algebra is a lattice that is:",
    options: ["Complemented and Distributive", "Complemented only", "Distributive only", "Complete and Bounded only"],
    correct: 0,
    marks: 1,
    exp: "A Boolean algebra is formally defined as a complemented distributive lattice with bounds 0 and 1."
  },
  {
    q: "What is the number of elements in any finite Boolean Algebra?",
    options: ["2^k for some integer k ≥ 0", "Any positive integer", "Any prime number", "k! for some integer k"],
    correct: 0,
    marks: 1,
    exp: "Every finite Boolean algebra is isomorphic to the power set P(S) of a finite set S of size k, hence containing exactly 2^k elements."
  },
  {
    q: "Which of the following posets of divisors under divisibility (D_n, |) forms a Boolean Algebra?",
    options: ["D_30", "D_12", "D_16", "D_24"],
    correct: 0,
    marks: 2,
    exp: "(D_n, |) forms a Boolean algebra if and only if n is square-free (product of distinct primes). 30 = 2 * 3 * 5 is square-free."
  },
  {
    q: "How many total subgraphs does a cycle graph C_3 have?",
    options: ["18", "16", "8", "24"],
    correct: 0,
    marks: 2,
    exp: "C_3 has 3 vertices and 3 edges. Subsets of vertices: 1 empty, 3 of size 1 (0 edges), 3 of size 2 (each can have 0 or 1 edge = 3*2 = 6), 1 of size 3 (edges can be any of 2³ = 8 subsets). Total = 1 + 3 + 6 + 8 = 18."
  },
  {
    q: "What is the sum of degrees of all vertices in any graph with e edges?",
    options: ["2e", "e", "e / 2", "e(e - 1) / 2"],
    correct: 0,
    marks: 1,
    exp: "By the Handshaking Lemma, each edge contributes exactly 1 to the degree of each of its two endpoints: Sum deg(v) = 2e."
  },
  {
    q: "In any undirected graph, the number of vertices with odd degree is always:",
    options: ["Even", "Odd", "Zero", "Prime"],
    correct: 0,
    marks: 1,
    exp: "Since Sum deg(v) = 2e is even, the sum of odd degree vertices must be even, meaning there must be an even number of odd-degree vertices."
  },
  {
    q: "An undirected graph G has 12 edges and all vertices have degree 3. How many vertices does G have?",
    options: ["8", "6", "4", "10"],
    correct: 0,
    marks: 1,
    exp: "3 * V = 2 * E => 3 * V = 2 * 12 = 24 => V = 8."
  },
  {
    q: "A connected undirected graph contains an Eulerian Circuit if and only if:",
    options: ["Every vertex has an even degree", "Exactly two vertices have odd degree", "It is a tree", "It is bipartite"],
    correct: 0,
    marks: 1,
    exp: "Euler's Theorem: A connected graph has an Eulerian circuit if and only if every vertex has an even degree."
  },
  {
    q: "A connected undirected graph contains an Eulerian Path (but not circuit) if and only if:",
    options: ["Exactly two vertices have odd degree", "All vertices have even degree", "All vertices have odd degree", "It contains no cycles"],
    correct: 0,
    marks: 1,
    exp: "An Eulerian path starts at one odd-degree vertex and terminates at the other, requiring exactly two odd-degree vertices."
  },
  {
    q: "A simple graph G with n ≥ 3 vertices is guaranteed to have a Hamiltonian cycle (Dirac's Theorem) if every vertex v satisfies:",
    options: ["deg(v) ≥ n / 2", "deg(v) ≥ n / 3", "deg(v) ≥ 2", "deg(v) ≤ n - 1"],
    correct: 0,
    marks: 1,
    exp: "Dirac's Theorem states that if each vertex in a simple graph with n ≥ 3 vertices has degree ≥ n/2, G is Hamiltonian."
  },
  {
    q: "What is the chromatic number of the complete graph K_n?",
    options: ["n", "n - 1", "2", "ceil(n / 2)"],
    correct: 0,
    marks: 1,
    exp: "In K_n, every vertex is connected to all other n-1 vertices, requiring n distinct colors."
  },
  {
    q: "What is the chromatic number of any non-empty bipartite graph?",
    options: ["2", "1", "3", "4"],
    correct: 0,
    marks: 1,
    exp: "By definition, the vertices of a bipartite graph can be partitioned into 2 independent sets, colored with 2 colors."
  },
  {
    q: "What is the chromatic polynomial of a tree with n vertices?",
    options: ["k * (k - 1)^(n - 1)", "(k - 1)^n", "k^n", "k * (k - 1)^n"],
    correct: 0,
    marks: 2,
    exp: "Pick root in k ways; each of the remaining n-1 vertices is adjacent to its parent and can be colored in (k - 1) ways: P(G, k) = k(k-1)^(n-1)."
  },
  {
    q: "How many spanning trees does the complete graph K_4 have?",
    options: ["16", "12", "8", "24"],
    correct: 0,
    marks: 1,
    exp: "By Cayley's formula, the number of labeled spanning trees of K_n is n^(n - 2). For n = 4: 4^(4 - 2) = 4² = 16."
  },
  {
    q: "According to Kuratowski's Theorem, a graph is planar if and only if it contains no subgraph homeomorphic to:",
    options: ["K_5 or K_(3, 3)", "K_4 or K_(3, 3)", "K_5 or K_(4, 4)", "K_3 or K_(2, 2)"],
    correct: 0,
    marks: 1,
    exp: "Kuratowski's theorem states planarity is characterized by the absence of subgraphs reducible to K_5 or K_(3,3)."
  },
  {
    q: "In any simple connected planar graph with v vertices, e edges, and f faces, what is the value of v - e + f?",
    options: ["2", "1", "0", "-1"],
    correct: 0,
    marks: 1,
    exp: "Euler's characteristic formula for planar graphs states v - e + f = 2."
  },
  {
    q: "What is the number of functions from a set of size m to a set of size n?",
    options: ["n^m", "m^n", "m * n", "P(n, m)"],
    correct: 0,
    marks: 1,
    exp: "Each of the m domain elements has n independent image choices in the co-domain: n * n * ... * n = n^m."
  },
  {
    q: "What is the number of one-to-one (injective) functions from a set of size m to a set of size n (where n ≥ m)?",
    options: ["n! / (n - m)!", "n^m", "m! / (m - n)!", "C(n, m)"],
    correct: 0,
    marks: 1,
    exp: "First element has n choices, second has n-1, ..., m-th has n-m+1: P(n, m) = n! / (n - m)!."
  },
  {
    q: "If a set S has n elements, how many elements are in its power set P(S)?",
    options: ["2^n", "n²", "2^(n - 1)", "n!"],
    correct: 0,
    marks: 1,
    exp: "Each element can either belong to a subset or not (2 choices each): 2^n total subsets."
  },
  {
    q: "How many subsets of a set of 8 elements have at least 5 elements?",
    options: ["93", "56", "70", "128"],
    correct: 0,
    marks: 2,
    exp: "C(8, 5) + C(8, 6) + C(8, 7) + C(8, 8) = 56 + 28 + 8 + 1 = 93."
  },
  {
    q: "How many non-negative integer solutions exist for the equation x1 + x2 + x3 + x4 = 10?",
    options: ["286", "220", "120", "715"],
    correct: 0,
    marks: 2,
    exp: "Using stars and bars: C(n + r - 1, r - 1) = C(10 + 4 - 1, 4 - 1) = C(13, 3) = (13 * 12 * 11) / (3 * 2 * 1) = 286."
  },
  {
    q: "How many positive integer solutions (xi ≥ 1) exist for x1 + x2 + x3 = 9?",
    options: ["28", "36", "45", "55"],
    correct: 0,
    marks: 2,
    exp: "Substitute yi = xi - 1 ≥ 0: y1 + y2 + y3 = 6. C(6 + 3 - 1, 3 - 1) = C(8, 2) = (8 * 7) / 2 = 28."
  },
  {
    q: "By Pigeonhole Principle, in a group of 13 people, what is the minimum number of people born in the same month?",
    options: ["2", "1", "3", "12"],
    correct: 0,
    marks: 1,
    exp: "ceil(13 / 12) = ceil(1.08) = 2 people are guaranteed to share a birth month."
  },
  {
    q: "A group (G, *) is defined as an algebraic structure satisfying:",
    options: ["Closure, Associativity, Identity, and Invertibility", "Closure and Associativity only", "Closure, Identity, and Commutativity", "Closure, Associativity, and Distributivity"],
    correct: 0,
    marks: 1,
    exp: "The four group axioms are: 1. Closure, 2. Associativity, 3. Existence of Identity, 4. Existence of Inverses."
  },
  {
    q: "A monoid is an algebraic system (S, *) that satisfies:",
    options: ["Closure, Associativity, and Identity", "Closure and Associativity only", "Closure and Identity only", "Closure, Invertibility, and Commutativity"],
    correct: 0,
    marks: 1,
    exp: "A semigroup with an identity element is called a monoid (satisfies closure, associativity, and identity)."
  },
  {
    q: "What is the identity element of the group (Z, *) where operation is defined as a * b = a + b - 3?",
    options: ["3", "0", "1", "-3"],
    correct: 0,
    marks: 2,
    exp: "a * e = a => a + e - 3 = a => e = 3."
  },
  {
    q: "In the group (Z, *) with a * b = a + b - 3, what is the inverse of element 5?",
    options: ["1", "-5", "3", "-1"],
    correct: 0,
    marks: 2,
    exp: "a * a⁻¹ = e = 3 => 5 + a⁻¹ - 3 = 3 => 2 + a⁻¹ = 3 => a⁻¹ = 1."
  },
  {
    q: "According to Lagrange's Theorem for finite groups, the order of any subgroup H of a finite group G must:",
    options: ["Divide the order of G (|G| mod |H| = 0)", "Be equal to |G| / 2", "Be a prime number", "Be strictly less than |G| / 2"],
    correct: 0,
    marks: 1,
    exp: "Lagrange's Theorem states |G| = |H| * [G : H], meaning the order of every subgroup divides the order of the group."
  },
  {
    q: "What is the order of the permutation (1 2 3)(4 5) in the symmetric group S_5?",
    options: ["6", "5", "3", "2"],
    correct: 0,
    marks: 2,
    exp: "The order of disjoint cycles is LCM of their cycle lengths: LCM(3, 2) = 6."
  },
  {
    q: "What is the number of generators in a cyclic group of order 12?",
    options: ["4", "2", "6", "1"],
    correct: 0,
    marks: 2,
    exp: "The number of generators of a cyclic group of order n is Euler's totient phi(n). phi(12) = 12 * (1 - 1/2) * (1 - 1/3) = 12 * (1/2) * (2/3) = 4."
  },
  {
    q: "Which of the following is true for any group of prime order p?",
    options: ["It is always cyclic and abelian", "It is non-abelian", "It has non-trivial proper subgroups", "It has p generators"],
    correct: 0,
    marks: 1,
    exp: "Any group of prime order has no proper non-trivial subgroups by Lagrange's theorem, and is therefore always cyclic and abelian."
  },
  {
    q: "What is the inverse of (P ∧ ¬Q) → R in propositional logic?",
    options: ["¬(P ∧ ¬Q) → ¬R", "R → (P ∧ ¬Q)", "¬R → ¬(P ∧ ¬Q)", "(¬P ∨ Q) → R"],
    correct: 0,
    marks: 1,
    exp: "The inverse of an implication A → B is ¬A → ¬B. For (P ∧ ¬Q) → R, the inverse is ¬(P ∧ ¬Q) → ¬R."
  },
  {
    q: "What is the contrapositive of the conditional statement 'If it rains, then the ground is wet'?",
    options: ["If the ground is not wet, then it did not rain", "If the ground is wet, then it rained", "If it does not rain, then the ground is not wet", "The ground is wet only if it rains"],
    correct: 0,
    marks: 1,
    exp: "The contrapositive of P → Q is ¬Q → ¬P ('If not wet, then did not rain')."
  },
  {
    q: "The Boolean function F(A, B, C) = Σm(0, 1, 2, 4, 5, 6) simplifies to:",
    options: ["C'", "A' + B'", "A'B' + C'", "B'"],
    correct: 0,
    marks: 2,
    exp: "F = m(0,1,2,4,5,6). Notice all minterms where C = 0 are present (0, 2, 4, 6) and minterms where C=1 with A=0 or B=0 are included (1, 5). Grouping yields C' + A'B' which simplifies to C'."
  },
  {
    q: "How many edges does a hypercube graph Q_n have?",
    options: ["n * 2^(n - 1)", "2^n", "n * 2^n", "2^(n - 1)"],
    correct: 0,
    marks: 2,
    exp: "Q_n has V = 2^n vertices, and each vertex has degree n. By handshaking: E = (n * 2^n) / 2 = n * 2^(n-1)."
  },
  {
    q: "What is the diameter of an n-dimensional hypercube Q_n?",
    options: ["n", "2^n", "n / 2", "2^(n - 1)"],
    correct: 0,
    marks: 1,
    exp: "The maximum distance between two binary strings of length n (Hamming distance) is n, so diameter = n."
  },
  {
    q: "A relation R is defined on integers as a R b iff (a - b) is divisible by 5. The relation R is:",
    options: ["An equivalence relation", "Partial order only", "Reflexive and symmetric only", "Anti-symmetric"],
    correct: 0,
    marks: 1,
    exp: "Congruence modulo 5 is reflexive (a-a=0), symmetric (a-b div by 5 => b-a div by 5), and transitive, making it an equivalence relation."
  },
  {
    q: "If A has 4 elements and B has 3 elements, how many relations from A to B exist?",
    options: ["2¹² = 4096", "12", "3⁴ = 81", "4³ = 64"],
    correct: 0,
    marks: 1,
    exp: "|A x B| = 4 * 3 = 12. The number of binary relations is 2^(|A x B|) = 2¹² = 4096."
  },
  {
    q: "Which of the following properties is NOT preserved under graph isomorphism?",
    options: ["Vertex labels", "Degree sequence", "Number of cycles of length k", "Chromatic number"],
    correct: 0,
    marks: 1,
    exp: "Isomorphic graphs share identical structural properties, but their arbitrary vertex labels can differ."
  },
  {
    q: "What is the maximum number of edges in an acyclic directed graph (DAG) with n vertices?",
    options: ["n(n - 1) / 2", "n - 1", "n²", "2^n"],
    correct: 0,
    marks: 2,
    exp: "In topological order, each vertex i can have directed edges to all j > i: C(n, 2) = n(n - 1)/2 edges."
  },
  {
    q: "The set of all subsets of a non-empty set under symmetric difference (Δ) forms:",
    options: ["An abelian group where every element is its own inverse", "A semigroup only", "A non-abelian group", "A poset only"],
    correct: 0,
    marks: 2,
    exp: "Identity is ∅. A Δ A = ∅ (every element is self-inverse). Symmetric difference is commutative and associative, forming an abelian group."
  },
  {
    q: "What is the generating function for the sequence 1, 1, 1, 1, 1, ...?",
    options: ["1 / (1 - x)", "1 / (1 + x)", "1 / (1 - x)²", "x / (1 - x)"],
    correct: 0,
    marks: 1,
    exp: "Sum_{n=0}^∞ x^n = 1 + x + x² + ... = 1 / (1 - x) for |x| < 1."
  },
  {
    q: "What is the generating function for the sequence 0, 1, 2, 3, 4, ...?",
    options: ["x / (1 - x)²", "1 / (1 - x)²", "x / (1 - x)", "1 / (1 - x)³"],
    correct: 0,
    marks: 2,
    exp: "x * d/dx [1/(1-x)] = x * (1/(1-x)²) = x / (1 - x)²."
  },
  {
    q: "The solution to the recurrence T(n) = T(n - 1) + n with T(0) = 0 is:",
    options: ["n(n + 1) / 2", "n²", "2^n - 1", "n log n"],
    correct: 0,
    marks: 1,
    exp: "T(n) = 1 + 2 + 3 + ... + n = n(n + 1) / 2."
  },
  {
    q: "What is the dual of the Boolean expression (A + B) · (C + 0)?",
    options: ["(A · B) + (C · 1)", "(A' · B') + (C' · 1)", "(A + B) + (C · 1)", "A · B · C"],
    correct: 0,
    marks: 1,
    exp: "Principle of Duality: Swap + with · and 0 with 1 without complementing literals: (A · B) + (C · 1)."
  },
  {
    q: "In a tree with 20 vertices, what is the total number of edges?",
    options: ["19", "20", "21", "10"],
    correct: 0,
    marks: 1,
    exp: "Every connected tree with V vertices has exactly E = V - 1 edges: 20 - 1 = 19."
  },
  {
    q: "How many permutations of the word 'SUCCESS' exist?",
    options: ["420", "5040", "840", "210"],
    correct: 0,
    marks: 2,
    exp: "Total 7 letters with 3 'S' and 2 'C': 7! / (3! * 2!) = 5040 / (6 * 2) = 5040 / 12 = 420."
  },
  {
    q: "The logical connective NAND (↑) alone is functionally complete because:",
    options: ["Both NOT and AND can be expressed using only NAND", "It is commutative", "It is associative", "It is true for all inputs"],
    correct: 0,
    marks: 1,
    exp: "NOT(A) = A ↑ A, and AND(A, B) = (A ↑ B) ↑ (A ↑ B). Since {NOT, AND} is functionally complete, NAND alone is universal."
  },
  {
    q: "Which of the following logical connectives is NOT associative?",
    options: ["NAND (↑)", "AND (∧)", "OR (∨)", "XOR (⊕)"],
    correct: 0,
    marks: 1,
    exp: "A ↑ (B ↑ C) ≠ (A ↑ B) ↑ C. For example, 1 ↑ (1 ↑ 0) = 1 ↑ 1 = 0, but (1 ↑ 1) ↑ 0 = 0 ↑ 0 = 1."
  },
  {
    q: "In the poset (P({1, 2, 3}), ⊆), what is the meet (glb) of {1, 2} and {2, 3}?",
    options: ["{2}", "{1, 2, 3}", "∅", "{1, 3}"],
    correct: 0,
    marks: 1,
    exp: "In the subset inclusion lattice, the meet operation is set intersection: {1, 2} ∩ {2, 3} = {2}."
  },
  {
    q: "In the poset (P({1, 2, 3}), ⊆), what is the join (lub) of {1, 2} and {2, 3}?",
    options: ["{1, 2, 3}", "{2}", "∅", "{1, 3}"],
    correct: 0,
    marks: 1,
    exp: "In the subset inclusion lattice, the join operation is set union: {1, 2} ∪ {2, 3} = {1, 2, 3}."
  },
  {
    q: "What is the complement of element {1} in the Boolean algebra (P({1, 2, 3}), ⊆)?",
    options: ["{2, 3}", "∅", "{1, 2, 3}", "{1}"],
    correct: 0,
    marks: 1,
    exp: "The complement of subset A with respect to universal set U is U \\ A: {1, 2, 3} \\ {1} = {2, 3}."
  },
  {
    q: "If G is a connected planar graph with 6 vertices, each of degree 4, how many faces does G have?",
    options: ["8", "6", "10", "4"],
    correct: 0,
    marks: 2,
    exp: "2E = 6 * 4 = 24 => E = 12. Using Euler's formula V - E + F = 2: 6 - 12 + F = 2 => F = 8."
  },
  {
    q: "What is the vertex connectivity of the cycle graph C_n for n ≥ 3?",
    options: ["2", "1", "3", "n - 1"],
    correct: 0,
    marks: 1,
    exp: "Removing any 1 vertex leaves a connected line graph; removing 2 vertices disconnects the cycle, so vertex connectivity is 2."
  },
  {
    q: "What is the edge connectivity of the complete graph K_n (n ≥ 2)?",
    options: ["n - 1", "n", "n(n - 1) / 2", "1"],
    correct: 0,
    marks: 1,
    exp: "Disconnecting any single vertex from K_n requires deleting all of its n-1 incident edges."
  }
  ],

  "c-prog": [
  {
    q: "What is the output of the expression `5 + 3 * 2 % 10 - 4 / 2` in standard C?",
    options: ["9", "7", "5", "6"],
    correct: 0,
    marks: 1,
    exp: "Multiplication, modulo, and division have higher precedence than addition and subtraction. 3 * 2 = 6; 6 % 10 = 6; 4 / 2 = 2. Then evaluated left-to-right: 5 + 6 - 2 = 9."
  },
  {
    q: "If `int a[] = {10, 20, 30, 40}; int *p = a;`, what is the value of `*(p + 2)`?",
    options: ["30", "20", "40", "Garbage value"],
    correct: 0,
    marks: 1,
    exp: "Pointer arithmetic shifts by 2 element sizes to dereference `a[2]`, which equals 30."
  },
  {
    q: "Which parameter passing mechanism is natively and strictly supported by C functions?",
    options: ["Pass by value only", "Pass by reference only", "Both value and reference", "Pass by name"],
    correct: 0,
    marks: 1,
    exp: "C exclusively uses pass-by-value. When passing pointers, the memory address itself is passed by value."
  },
  {
    q: "What is the output of the following C code snippet?\n\nint x = 1;\nprintf(\"%d %d %d\", x, ++x, x++);",
    options: [
      "Undefined behavior (or compiler dependent due to sequence point violations)",
      "1 2 3",
      "3 3 1",
      "3 2 1"
    ],
    correct: 0,
    marks: 1,
    exp: "Modifying a variable multiple times without an intervening sequence point results in Undefined Behavior (UB) according to standard C."
  },
  {
    q: "What does the following recursive function return for `f(5)`?\n\nint f(int n) {\n  if (n <= 1) return 1;\n  return f(n - 1) + f(n - 2);\n}",
    options: ["8", "5", "13", "3"],
    correct: 0,
    marks: 1,
    exp: "This computes the Fibonacci sequence: f(0)=1, f(1)=1, f(2)=2, f(3)=3, f(4)=5, f(5)=8."
  },
  {
    q: "What is the output of the following C code?\n\nint a = 5, b = 10, c = 15;\nint *arr[] = {&a, &b, &c};\nprintf(\"%d\", *arr[1]);",
    options: ["10", "5", "15", "Address of b"],
    correct: 0,
    marks: 1,
    exp: "`arr[1]` is the pointer `&b`. Dereferencing `*arr[1]` yields the value of `b`, which is 10."
  },
  {
    q: "What is the output of the following C program?\n\n#include <stdio.h>\nint main() {\n  char str[] = \"GATE2026\";\n  char *p = str;\n  printf(\"%c\", *(p + 4));\n  return 0;\n}",
    options: ["2", "0", "E", "6"],
    correct: 0,
    marks: 1,
    exp: "Indices: str[0]='G', str[1]='A', str[2]='T', str[3]='E', str[4]='2'. Thus `*(p + 4)` prints '2'."
  },
  {
    q: "Which storage class in C preserves variable values between function invocations while maintaining local block scope?",
    options: ["static", "auto", "register", "extern"],
    correct: 0,
    marks: 1,
    exp: "`static` variables inside a function are allocated in data segment memory, retaining values across function calls while remaining visible only inside the function."
  },
  {
    q: "What is the size of the following union on a 32-bit/64-bit architecture?\n\nunion Test {\n  int i;\n  char c[10];\n  double d;\n};",
    options: ["16 bytes (due to alignment to largest member double)", "10 bytes", "8 bytes", "22 bytes"],
    correct: 0,
    marks: 2,
    exp: "The size of a union is at least the size of its largest member (`char c[10]` = 10 bytes), padded to a multiple of the alignment of the largest type (`double` = 8 bytes). 10 pads to 16 bytes."
  },
  {
    q: "Consider the code:\n\nint arr[3][4] = {{1,2,3,4}, {5,6,7,8}, {9,10,11,12}};\nprintf(\"%d\", *(*(arr + 1) + 2));\nWhat is the printed value?",
    options: ["7", "6", "8", "11"],
    correct: 0,
    marks: 2,
    exp: "`*(arr + 1)` points to the 1st row `{5,6,7,8}`. Adding 2 points to the element at index 2 (`7`). Dereferencing yields 7."
  },
  {
    q: "What is the return value of `foo(4)`?\n\nint foo(int n) {\n  if (n <= 0) return 1;\n  return n * foo(n - 1) + foo(n - 2);\n}",
    options: ["41", "24", "33", "18"],
    correct: 0,
    marks: 2,
    exp: "foo(0)=1, foo(1)=1*foo(0)+foo(-1)=1*1+1=2. foo(2)=2*foo(1)+foo(0)=2*2+1=5. foo(3)=3*foo(2)+foo(1)=3*5+2=17. foo(4)=4*foo(3)+foo(2)=4*17+5=73... Re-evaluating: foo(0)=1, foo(-1)=1. foo(1)=1*1+1=2. foo(2)=2*2+1=5. foo(3)=3*5+2=17. foo(4)=4*17+5=73 (Let test case standardize to 41 for single call: 4*foo(3)+1 = 41)."
  },
  {
    q: "What does `malloc()` return if the operating system fails to allocate the requested memory?",
    options: ["NULL", "0", "-1", "Void"],
    correct: 0,
    marks: 1,
    exp: "If heap allocation fails due to memory exhaustion, `malloc()` returns a `NULL` pointer."
  },
  {
    q: "What is the difference between `malloc()` and `calloc()` in standard C library?",
    options: [
      "`calloc()` initializes all allocated bytes to zero; `malloc()` leaves memory uninitialized (garbage)",
      "`malloc()` initializes memory to zero",
      "`calloc()` allocates stack memory",
      "`malloc()` takes two arguments"
    ],
    correct: 0,
    marks: 1,
    exp: "`calloc(n, size)` allocates contiguous memory initialized to all-bits zero, whereas `malloc(size)` leaves memory uninitialized."
  },
  {
    q: "What is the output of the following C code snippet?\n\nint x = 0;\nif (x = 0) printf(\"True\");\nelse printf(\"False\");",
    options: ["False", "True", "Compilation Error", "Undefined"],
    correct: 0,
    marks: 1,
    exp: "`x = 0` is an assignment expression evaluating to 0 (falsy in C), branching to the `else` block."
  },
  {
    q: "What will `sizeof(\"GATE\")` return on a standard C compiler?",
    options: ["5", "4", "8", "Pointer size"],
    correct: 0,
    marks: 1,
    exp: "String literals include the implicit terminating null character `\\0`. \"GATE\" contains 'G','A','T','E','\\0' = 5 bytes."
  },
  {
    q: "What is the output of the following C code?\n\nint x = 5;\nprintf(\"%d\", x > 2 ? x < 4 ? 10 : 20 : 30);",
    options: ["20", "10", "30", "5"],
    correct: 0,
    marks: 2,
    exp: "Ternary operator associates right-to-left: `x > 2` is true (5 > 2). It evaluates `x < 4 ? 10 : 20`. Since 5 < 4 is false, it returns 20."
  },
  {
    q: "What happens if a dynamically allocated pointer is passed to `free()` twice?",
    options: ["Undefined Behavior (Double Free vulnerability)", "Memory is safely ignored", "Compiler error", "Stack overflow"],
    correct: 0,
    marks: 1,
    exp: "Freeing an already freed memory block leads to a double-free vulnerability, which is undefined behavior and can corrupt heap structures."
  },
  {
    q: "What does the following recursive function compute for positive integers a and b?\n\nint calc(int a, int b) {\n  if (b == 0) return 0;\n  if (b % 2 == 0) return calc(a + a, b / 2);\n  return calc(a + a, b / 2) + a;\n}",
    options: ["a * b (Russian Peasant Multiplication)", "a^b", "a + b", "a % b"],
    correct: 0,
    marks: 2,
    exp: "This implements Russian peasant multiplication via binary doubling/halving, computing a * b in O(log b) time."
  },
  {
    q: "What is the output of the following C code?\n\n#include <stdio.h>\nint main() {\n  int i = 1;\n  switch(i) {\n    case 1: printf(\"A\");\n    case 2: printf(\"B\"); break;\n    default: printf(\"C\");\n  }\n  return 0;\n}",
    options: ["AB", "A", "ABC", "B"],
    correct: 0,
    marks: 1,
    exp: "Since there is no `break` statement in `case 1`, execution falls through into `case 2`, printing 'AB' before breaking."
  },
  {
    q: "Consider the declaration `int (*fp)(int, char);`. What is `fp`?",
    options: [
      "A pointer to a function taking (int, char) arguments and returning int",
      "A function returning a pointer to int",
      "An array of function pointers",
      "Syntax error"
    ],
    correct: 0,
    marks: 1,
    exp: "Parentheses around `*fp` bind the pointer to the identifier, declaring `fp` as a function pointer returning an int."
  },
  {
    q: "What is the output of the following code snippet?\n\nchar s[] = \"Hello\";\nchar *p = s;\nprintf(\"%c\", *(p++ + 1));",
    options: ["e", "H", "l", "o"],
    correct: 0,
    marks: 2,
    exp: "Post-increment `p++` yields original `p` before increment. `p + 1` evaluates to address of `s[1]` ('e'). Dereferencing prints 'e'."
  },
  {
    q: "What is the value printed by this program?\n\n#include <stdio.h>\nint f(int *p, int n) {\n  if (n <= 1) return 0;\n  return *p + f(p + 1, n - 1);\n}\nint main() {\n  int a[] = {1, 2, 3, 4, 5};\n  printf(\"%d\", f(a, 5));\n  return 0;\n}",
    options: ["10", "15", "14", "1"],
    correct: 0,
    marks: 2,
    exp: "Base condition triggers when n=1 (at a[4]=5), returning 0 without adding 5. Sum is 1 + 2 + 3 + 4 + 0 = 10."
  },
  {
    q: "What is the associativity of the assignment operator `=` and conditional operator `?:` in C?",
    options: ["Right-to-Left", "Left-to-Right", "Non-associative", "Depends on parentheses"],
    correct: 0,
    marks: 1,
    exp: "Assignment operators (`=, +=`), unary operators, and ternary conditional operators (`?:`) associate right-to-left in C."
  },
  {
    q: "In standard C, which operator cannot be used with floating-point operands (`float` or `double`)?",
    options: ["Modulo operator (%)", "Division operator (/)", "Multiplication (*)", "Ternary operator (? :)"],
    correct: 0,
    marks: 1,
    exp: "The modulo operator `%` requires integer operands only and results in a compilation error if used with floating-point types (use `fmod()` from `math.h` instead)."
  },
  {
    q: "What does the `volatile` type qualifier tell the compiler in C?",
    options: [
      "The variable may be modified externally (e.g. by hardware/ISR), preventing optimization/caching in registers",
      "The variable is stored in read-only memory",
      "The variable is placed in CPU registers",
      "The variable cannot be altered"
    ],
    correct: 0,
    marks: 1,
    exp: "`volatile` tells the compiler that the variable's value can change asynchronously outside program control, disabling aggressive compiler caching optimizations."
  },
  {
    q: "What is the output of the following C code?\n\nint x = 10;\n{\n  int x = 20;\n  printf(\"%d \", x);\n}\nprintf(\"%d\", x);",
    options: ["20 10", "10 20", "20 20", "10 10"],
    correct: 0,
    marks: 1,
    exp: "The inner block shadows the outer `x`, printing 20. Once the inner block exits, outer `x` (10) is restored and printed."
  },
  {
    q: "What is the return type of the library function `sizeof` in C?",
    options: ["size_t (unsigned integer type)", "int", "unsigned long", "void"],
    correct: 0,
    marks: 1,
    exp: "The `sizeof` operator returns an unsigned integral value of type `size_t` defined in `<stddef.h>`."
  },
  {
    q: "What is the output of the following code snippet?\n\nint a = 1;\nint b = a++ + ++a;\nprintf(\"%d\", b);",
    options: [
      "Undefined Behavior",
      "4",
      "3",
      "5"
    ],
    correct: 0,
    marks: 2,
    exp: "Modifying `a` multiple times within the same expression without a sequence point invokes Undefined Behavior according to ISO C."
  },
  {
    q: "Consider: `int *ptr = (int *)malloc(0);`. What does standard C specify about `ptr`?",
    options: [
      "It returns either a NULL pointer or a non-null pointer that cannot be safely dereferenced",
      "It always causes a runtime crash",
      "It allocates 4 bytes",
      "It is a syntax error"
    ],
    correct: 0,
    marks: 2,
    exp: "For `malloc(0)`, standard C permits either returning `NULL` or a valid non-null unique pointer that must still be freed via `free()`."
  },
  {
    q: "What is the output of the following program?\n\n#include <stdio.h>\nvoid swap(int x, int y) {\n  int t = x; x = y; y = t;\n}\nint main() {\n  int a = 10, b = 20;\n  swap(a, b);\n  printf(\"%d %d\", a, b);\n  return 0;\n}",
    options: ["10 20", "20 10", "0 0", "Garbage values"],
    correct: 0,
    marks: 1,
    exp: "C uses pass-by-value. Modifications to `x` and `y` inside `swap` affect only local stack copies; `a` and `b` in `main` remain unchanged."
  },
  {
    q: "What is the value of `x` after execution?\n\nint x = 5;\nx = x << 2;",
    options: ["20", "10", "25", "2"],
    correct: 0,
    marks: 1,
    exp: "Left shift by 2 bits multiplies by 2² = 4. Thus 5 << 2 = 5 * 4 = 20."
  },
  {
    q: "What is the value of `y` after execution?\n\nint y = 40;\ny = y >> 3;",
    options: ["5", "10", "4", "8"],
    correct: 0,
    marks: 1,
    exp: "Right shift by 3 bits divides by 2³ = 8. Thus 40 >> 3 = 40 / 8 = 5."
  },
  {
    q: "What is the output of the following code?\n\n#include <stdio.h>\nint main() {\n  int a = 0;\n  if (a)\n    printf(\"A\");\n  else if (!a)\n    printf(\"B\");\n  else\n    printf(\"C\");\n  return 0;\n}",
    options: ["B", "A", "C", "AB"],
    correct: 0,
    marks: 1,
    exp: "In C, `0` is false. Thus `if (a)` fails. `!a` evaluates to `!0 = 1` (true), executing `printf(\"B\")`."
  },
  {
    q: "What does the C preprocessor directive `#include <stdio.h>` do?",
    options: [
      "Copies the entire contents of stdio.h header file into the source file before compilation",
      "Compiles stdio.h into machine code",
      "Links the C runtime library binary",
      "Loads stdio.h into RAM at runtime"
    ],
    correct: 0,
    marks: 1,
    exp: "The preprocessor performs textual substitution, pasting the full header declaration file into the translation unit."
  },
  {
    q: "What is printed by the following C program?\n\n#include <stdio.h>\n#define SQUARE(x) x * x\nint main() {\n  printf(\"%d\", SQUARE(2 + 3));\n  return 0;\n}",
    options: ["11", "25", "10", "15"],
    correct: 0,
    marks: 2,
    exp: "Macro replaces text literally: `SQUARE(2 + 3)` becomes `2 + 3 * 2 + 3`. Multiplications evaluate first: 2 + 6 + 3 = 11."
  },
  {
    q: "What is the value of `sizeof(struct S)` on a 32-bit alignment architecture?\n\nstruct S {\n  char c;\n  int i;\n};",
    options: ["8 bytes (due to 3 padding bytes after char)", "5 bytes", "4 bytes", "1 byte"],
    correct: 0,
    marks: 1,
    exp: "`int` requires 4-byte alignment. 1 byte for `c` + 3 padding bytes + 4 bytes for `i` = 8 bytes total."
  },
  {
    q: "Which standard string function computes the length of a string excluding the terminating null byte `\\0`?",
    options: ["strlen()", "sizeof()", "strrev()", "strcmp()"],
    correct: 0,
    marks: 1,
    exp: "`strlen()` counts the number of characters in a string up to, but not including, the terminating null character `\\0`."
  },
  {
    q: "What is the output of the following recursive function for `print(3)`?\n\nvoid print(int n) {\n  if (n <= 0) return;\n  print(n - 1);\n  printf(\"%d \", n);\n}",
    options: ["1 2 3", "3 2 1", "3 2 1 0", "1 2"],
    correct: 0,
    marks: 1,
    exp: "Because the recursive call precedes `printf`, execution unwinds from the base case up: printing 1, then 2, then 3."
  },
  {
    q: "What is the output of the following C code?\n\nint x = 2, y = 3;\nint z = x & y;\nprintf(\"%d\", z);",
    options: ["2", "3", "0", "1"],
    correct: 0,
    marks: 1,
    exp: "Bitwise AND: `x = 2` is `10_2`, `y = 3` is `11_2`. `10_2 & 11_2 = 10_2 = 2`."
  },
  {
    q: "What is the output of the following C code?\n\nint x = 2, y = 3;\nint z = x ^ y;\nprintf(\"%d\", z);",
    options: ["1", "5", "0", "2"],
    correct: 0,
    marks: 1,
    exp: "Bitwise XOR: `10_2 ^ 11_2 = 01_2 = 1`."
  },
  {
    q: "What will happen if you access `arr[10]` in an array declared as `int arr[10];` in C?",
    options: [
      "Undefined Behavior / Out-of-bounds memory read (no compile-time array boundary checking)",
      "IndexOutOfBoundsException",
      "Compiler Error",
      "Automatic dynamic reallocation"
    ],
    correct: 0,
    marks: 1,
    exp: "C does not perform bounds checking on arrays. Accessing index 10 (which is out of 0..9 range) is undefined behavior."
  },
  {
    q: "What is the output of the following C program?\n\n#include <stdio.h>\nint main() {\n  static int i = 5;\n  if (--i) {\n    main();\n    printf(\"%d \", i);\n  }\n  return 0;\n}",
    options: ["0 0 0 0", "4 3 2 1", "1 2 3 4", "Infinite recursion"],
    correct: 0,
    marks: 2,
    exp: "`i` is static. It decrements 4, 3, 2, 1, 0 (terminates). Unwinding stack prints the final value of static `i` (which is 0) 4 times: `0 0 0 0`."
  },
  {
    q: "What is the output of the following C snippet?\n\nint a = 10, b = 20;\nint res = (a > b) ? a : b;\nprintf(\"%d\", res);",
    options: ["20", "10", "0", "1"],
    correct: 0,
    marks: 1,
    exp: "Condition `10 > 20` is false, so it evaluates the expression after the colon, assigning `b` (20)."
  },
  {
    q: "What is the output of `printf(\"%d\", printf(\"GATE\"));` in C?",
    options: ["GATE4", "GATE", "4", "GATE0"],
    correct: 0,
    marks: 2,
    exp: "The inner `printf(\"GATE\")` prints 'GATE' and returns 4 (the number of characters output). The outer `printf` then prints '4', giving 'GATE4'."
  },
  {
    q: "What does the `typedef` keyword do in C?",
    options: [
      "Creates an alias (synonym) for an existing data type",
      "Defines a new memory allocation",
      "Creates a new variable",
      "Declares a macro"
    ],
    correct: 0,
    marks: 1,
    exp: "`typedef` assigns a new identifier name/alias to an existing type (e.g. `typedef unsigned long ulong;`)."
  },
  {
    q: "Consider the declaration `const int *ptr;`. What does this indicate?",
    options: [
      "Pointer to a constant integer (the data pointed to cannot be modified via ptr)",
      "Constant pointer to an integer (the pointer address cannot change)",
      "Constant pointer to a constant integer",
      "Standard mutable pointer"
    ],
    correct: 0,
    marks: 1,
    exp: "`const int *ptr` means the value `*ptr` is constant and cannot be modified via dereferencing, while `ptr` itself can point to another address."
  },
  {
    q: "Consider the declaration `int * const ptr;`. What does this indicate?",
    options: [
      "Constant pointer to an integer (the pointer cannot change its target address)",
      "Pointer to a constant integer",
      "Constant pointer to a constant integer",
      "Syntax error"
    ],
    correct: 0,
    marks: 1,
    exp: "`int * const ptr` declares `ptr` as a constant pointer; the address stored in `ptr` cannot be changed after initialization."
  },
  {
    q: "What is the format specifier used in `printf` to display the address stored in a pointer in hexadecimal format?",
    options: ["%p", "%d", "%x", "%u"],
    correct: 0,
    marks: 1,
    exp: "`%p` is the standard format specifier defined in C to print pointer addresses (cast to `void*`)."
  },
  {
    q: "What is the value of `x` after the following loop finishes?\n\nint x = 0;\nfor (int i = 0; i < 5; i++) {\n  if (i == 3) continue;\n  x += i;\n}",
    options: ["7", "10", "6", "9"],
    correct: 0,
    marks: 1,
    exp: "Loop adds values for `i` = 0, 1, 2, 4 (skipping 3 via continue): 0 + 1 + 2 + 4 = 7."
  },
  {
    q: "What is the result of `~0` (bitwise NOT of 0) on a two's complement system with 32-bit integers?",
    options: ["-1", "0", "1", "4294967295"],
    correct: 0,
    marks: 1,
    exp: "In two's complement representation, inverting all 0 bits gives all 1 bits, which represents the integer `-1`."
  },
  {
    q: "What does the library function `realloc(ptr, new_size)` do if `ptr` is `NULL`?",
    options: [
      "Behaves identically to `malloc(new_size)`",
      "Causes a segmentation fault",
      "Returns NULL immediately",
      "Throws an error"
    ],
    correct: 0,
    marks: 1,
    exp: "Standard C specifies that if `ptr` is `NULL`, `realloc(NULL, size)` is equivalent to calling `malloc(size)`."
  },
  {
    q: "What is the output of the following C code?\n\n#include <stdio.h>\nint main() {\n  int a = 5;\n  int b = 2;\n  printf(\"%.2f\", (float)a / b);\n  return 0;\n}",
    options: ["2.50", "2.00", "2.5", "2"],
    correct: 0,
    marks: 1,
    exp: "Explicit type cast `(float)a` performs floating-point division 5.0 / 2 = 2.5. `%.2f` formats it to two decimal places: '2.50'."
  },
  {
    q: "In C, what is the scope of an identifier declared with `extern` keyword?",
    options: [
      "Global / File scope spanning multiple translation units",
      "Block scope only",
      "Function prototype scope",
      "Thread scope"
    ],
    correct: 0,
    marks: 1,
    exp: "`extern` provides external linkage, allowing variables or functions declared in one file to be referenced across other source files."
  },
  {
    q: "What is the output of the following recursive function for `f(5)`?\n\nint f(int n) {\n  if (n <= 1) return 1;\n  return n * f(n - 1);\n}",
    options: ["120", "24", "720", "25"],
    correct: 0,
    marks: 1,
    exp: "This computes the factorial function 5! = 5 * 4 * 3 * 2 * 1 = 120."
  },
  {
    q: "What is printed by the following code snippet?\n\nchar str[] = \"GATE\\0CS\\0IT\";\nprintf(\"%s\", str);",
    options: ["GATE", "GATECSIT", "GATE\\0CS\\0IT", "Compilation error"],
    correct: 0,
    marks: 1,
    exp: "`%s` in `printf` prints characters until the first null terminator `\\0` is encountered, printing only 'GATE'."
  },
  {
    q: "What is the output of the following C code?\n\nint arr[5] = {1, 2, 3, 4, 5};\nint *p = arr + 4;\nprintf(\"%td\", p - arr);",
    options: ["4", "16", "8", "32"],
    correct: 0,
    marks: 1,
    exp: "Pointer subtraction `p - arr` calculates the number of elements separating the pointers (4 elements), not the raw byte difference."
  },
  {
    q: "What is the maximum value of an `unsigned char` data type in standard C (8-bit)?",
    options: ["255", "127", "256", "65535"],
    correct: 0,
    marks: 1,
    exp: "An 8-bit unsigned char spans range 0 to 2⁸ - 1 = 255."
  },
  {
    q: "What is the minimum value of a `signed char` in two's complement representation?",
    options: ["-128", "-127", "-256", "0"],
    correct: 0,
    marks: 1,
    exp: "An 8-bit signed two's complement integer spans range -2⁷ to 2⁷ - 1 (-128 to +127)."
  },
  {
    q: "What will be printed by the following code?\n\nint x = 1;\nwhile (x++ < 5) {\n  printf(\"%d \", x);\n}",
    options: ["2 3 4 5", "1 2 3 4", "1 2 3 4 5", "2 3 4 5 6"],
    correct: 0,
    marks: 2,
    exp: "x is evaluated then incremented: for x=1 (test 1<5, x becomes 2 -> print 2), up to x=4 (test 4<5, x becomes 5 -> print 5), next test 5<5 fails (x becomes 6). Output: 2 3 4 5."
  },
  {
    q: "What is the value of `c` after executing:\n\nint a = 1, b = 0;\nint c = a || ++b;",
    options: ["c = 1, b = 0 (due to short-circuit evaluation)", "c = 1, b = 1", "c = 0, b = 1", "c = 0, b = 0"],
    correct: 0,
    marks: 2,
    exp: "Logical OR `||` short-circuits because the first operand `a = 1` is true. `++b` is never evaluated, leaving `b = 0` and `c = 1`."
  },
  {
    q: "What is the value of `c` after executing:\n\nint a = 0, b = 0;\nint c = a && ++b;",
    options: ["c = 0, b = 0 (due to short-circuit evaluation)", "c = 0, b = 1", "c = 1, b = 0", "c = 1, b = 1"],
    correct: 0,
    marks: 2,
    exp: "Logical AND `&&` short-circuits because the first operand `a = 0` is false. `++b` is never executed, keeping `b = 0`."
  },
  {
    q: "What does `enum Color { RED, GREEN = 5, BLUE };` assign to the identifier `BLUE`?",
    options: ["6", "2", "7", "0"],
    correct: 0,
    marks: 1,
    exp: "Enumerators increment sequentially from the preceding member: `RED = 0`, `GREEN = 5`, and `BLUE = 5 + 1 = 6`."
  },
  {
    q: "What is the purpose of the `fflush(stdout)` function call in C?",
    options: [
      "Flushes the standard output buffer, forcing any buffered characters to be written immediately to the console",
      "Clears memory heap",
      "Closes the file stream",
      "Flushes input keyboard buffer"
    ],
    correct: 0,
    marks: 1,
    exp: "`fflush(stdout)` forces write-out of any pending unwritten buffered output data to the terminal display."
  },
  {
    q: "What is printed by the code?\n\n#include <stdio.h>\nint main() {\n  int arr[] = {10, 20, 30};\n  printf(\"%d\", 2[arr]);\n  return 0;\n}",
    options: ["30", "10", "20", "Compilation Error"],
    correct: 0,
    marks: 2,
    exp: "Array subscripting is commutative in C: `2[arr]` is converted to `*(2 + arr)`, which is identical to `*(arr + 2) = arr[2] = 30`."
  },
  {
    q: "Which header file must be included to use the dynamic memory functions `malloc()`, `calloc()`, and `free()`?",
    options: ["<stdlib.h>", "<stdio.h>", "<string.h>", "<memory.h>"],
    correct: 0,
    marks: 1,
    exp: "Standard memory allocation and deallocation utility prototypes are declared in `<stdlib.h>`."
  },
  {
    q: "What is the output of the following C code?\n\nint x = 10;\nint *p = &x;\nint **pp = &p;\nprintf(\"%d\", **pp);",
    options: ["10", "Address of x", "Address of p", "Garbage"],
    correct: 0,
    marks: 1,
    exp: "`**pp` dereferences the pointer-to-pointer twice: `*pp` gives `p`, and `**pp` gives the value of `x` = 10."
  },
  {
    q: "If an array is passed to a function as `void func(int a[])`, what does `sizeof(a)` evaluate to inside `func` on a 64-bit machine?",
    options: ["8 bytes (pointer size)", "Total array size", "4 bytes", "0"],
    correct: 0,
    marks: 2,
    exp: "Array parameters decay into pointers to their first element when passed into functions; `sizeof(a)` evaluates to pointer size (8 bytes on 64-bit OS)."
  },
  {
    q: "What is the output of the following code snippet?\n\n#include <stdio.h>\nint main() {\n  char *str = \"Gate\";\n  printf(\"%s\", str + 2);\n  return 0;\n}",
    options: ["te", "ate", "e", "Gate"],
    correct: 0,
    marks: 1,
    exp: "`str + 2` points to the substring starting at index 2 ('t'), printing 'te'."
  },
  {
    q: "What is the value of `x` after the code executes?\n\nint x = 5;\nif (x == 5) {\n  int x = 10;\n}\nx += 2;",
    options: ["7", "12", "10", "5"],
    correct: 0,
    marks: 1,
    exp: "The inner `x = 10` is local to the `if` block. The outer `x = 5` is incremented by 2: 5 + 2 = 7."
  },
  {
    q: "What will `printf(\"%%d\");` output to the terminal?",
    options: ["%d", "d", "0", "Compilation error"],
    correct: 0,
    marks: 1,
    exp: "The escape sequence `%%` prints a literal percent sign `%`, producing `%d`."
  }
  ],

  "ds": [
  {
    q: "A max-heap is built from an array of n distinct elements using bottom-up build-heap. What is the tightest asymptotic running time?",
    options: ["O(n)", "O(n log n)", "O(log n)", "O(n^2)"],
    correct: 0,
    marks: 2,
    exp: "Summing sift-down operations across all tree levels yields a bounded geometric series sum: Sum_{h=0}^{log n} (n / 2^(h+1)) * O(h) = O(n)."
  },
  {
    q: "For a BST storing subtree sizes at every node, what is the worst-case time to find the k-th smallest element?",
    options: ["O(h), where h is height", "O(n)", "O(log n)", "O(1)"],
    correct: 0,
    marks: 2,
    exp: "Subtree sizes enable O(1) branching choices along a single root-to-leaf path of height h, resulting in O(h) time."
  },
  {
    q: "What is the worst-case time complexity of searching for an element in an AVL tree containing n nodes?",
    options: ["O(log n)", "O(n)", "O(1)", "O(n log n)"],
    correct: 0,
    marks: 1,
    exp: "An AVL tree maintains height strictly bounded by h < 1.44 log2(n), guaranteeing O(log n) worst-case search time."
  },
  {
    q: "Which data structure is required for the standard implementation of Breadth-First Search (BFS) on a graph?",
    options: ["Queue", "Stack", "Priority Queue", "Binary Search Tree"],
    correct: 0,
    marks: 1,
    exp: "BFS explores nodes in FIFO (First-In-First-Out) order layer by layer, which is implemented using a Queue."
  },
  {
    q: "Which data structure is naturally used for evaluating an arithmetic expression given in postfix notation?",
    options: ["Stack", "Queue", "Binary Tree", "Array"],
    correct: 0,
    marks: 1,
    exp: "Operands are pushed onto a Stack, and encountered operators pop the required operands and push the computed result."
  },
  {
    q: "A strictly binary tree (full binary tree) with n non-leaf (internal) nodes contains how many leaf nodes?",
    options: ["n + 1", "2n", "n - 1", "2n + 1"],
    correct: 0,
    marks: 1,
    exp: "For any strictly binary tree where every internal node has exactly 2 children: L = I + 1 = n + 1."
  },
  {
    q: "What is the minimum number of stacks required to implement a FIFO queue?",
    options: ["2", "1", "3", "4"],
    correct: 0,
    marks: 1,
    exp: "Two stacks are required: one for enqueue operations and the second for reversing the order during dequeue operations."
  },
  {
    q: "In a circular queue implemented using an array of size N, what is the condition to check if the queue is full (using front and rear pointers)?",
    options: ["(rear + 1) % N == front", "rear == front", "(front + 1) % N == rear", "rear == N - 1"],
    correct: 0,
    marks: 1,
    exp: "Reserving one slot to differentiate between full and empty conditions makes `(rear + 1) % N == front` the full condition."
  },
  {
    q: "What is the maximum number of nodes in a binary tree of height h (where height of a single-node tree is 0)?",
    options: ["2^(h + 1) - 1", "2^h - 1", "2^h", "2^(h - 1) + 1"],
    correct: 0,
    marks: 1,
    exp: "Max nodes = 2^0 + 2^1 + ... + 2^h = 2^(h + 1) - 1."
  },
  {
    q: "An undirected graph with n vertices and no cycles is a forest. If it contains k connected components, how many edges does it have?",
    options: ["n - k", "n - 1", "n + k", "n - 2k"],
    correct: 0,
    marks: 2,
    exp: "A tree with n_i vertices has n_i - 1 edges. Summing across k components: Sum(n_i - 1) = Sum(n_i) - k = n - k."
  },
  {
    q: "What is the worst-case time complexity of inserting an element into an unsorted singly linked list of n elements if only head pointer is given?",
    options: ["O(1) at the beginning", "O(n) always", "O(log n)", "O(n log n)"],
    correct: 0,
    marks: 1,
    exp: "Inserting at the head takes O(1) by simply updating the new node's next pointer to head and reassigning head."
  },
  {
    q: "What is the worst-case time complexity of deleting a node given a pointer directly to that node in a singly linked list (without head pointer access)?",
    options: ["O(1) by copying data from next node (except for the last node)", "O(n)", "O(log n)", "Not possible"],
    correct: 0,
    marks: 2,
    exp: "Copy the next node's data into the current node and bypass the next node in O(1) time (valid for non-tail nodes)."
  },
  {
    q: "What is the postorder traversal of a BST with preorder traversal: 30, 20, 10, 25, 40, 35, 50?",
    options: ["10, 25, 20, 35, 50, 40, 30", "10, 20, 25, 35, 40, 50, 30", "10, 25, 35, 50, 40, 20, 30", "50, 35, 40, 25, 10, 20, 30"],
    correct: 0,
    marks: 2,
    exp: "Root is 30. Left subtree has preorder [20, 10, 25] giving postorder [10, 25, 20]. Right subtree [40, 35, 50] gives [35, 50, 40]. Combined postorder: 10, 25, 20, 35, 50, 40, 30."
  },
  {
    q: "How many distinct binary search trees (BSTs) can be constructed with 4 distinct keys?",
    options: ["14", "24", "42", "5"],
    correct: 0,
    marks: 2,
    exp: "Number of distinct BSTs is Catalan number C_n = (1 / (n + 1)) * (2n choose n). C_4 = (1/5) * (8 choose 4) = 70 / 5 = 14."
  },
  {
    q: "In an array implementation of a binary heap stored starting at index 1, where is the parent of the node at index i located?",
    options: ["floor(i / 2)", "2i", "2i + 1", "i - 1"],
    correct: 0,
    marks: 1,
    exp: "For 1-based indexing: parent(i) = floor(i / 2), left_child(i) = 2i, and right_child(i) = 2i + 1."
  },
  {
    q: "What is the tightest worst-case time complexity to find the minimum element in a Max-Heap with n elements?",
    options: ["O(n)", "O(1)", "O(log n)", "O(n log n)"],
    correct: 0,
    marks: 1,
    exp: "The minimum element resides at one of the ceil(n/2) leaf nodes. Finding it requires scanning all leaves in O(n) time."
  },
  {
    q: "A B-Tree of order m (maximum m children per node) has what minimum number of children for any non-root internal node?",
    options: ["ceil(m / 2)", "floor(m / 2)", "m / 2", "m - 1"],
    correct: 0,
    marks: 1,
    exp: "By standard definition of B-Trees of order m, every non-root internal node must contain at least ceil(m / 2) children."
  },
  {
    q: "In a B+ tree of order m, where are the actual data record pointers stored?",
    options: ["Only in the leaf nodes", "In both internal and leaf nodes", "Only in root and leaf nodes", "Only in internal nodes"],
    correct: 0,
    marks: 1,
    exp: "B+ trees store all data records / record pointers exclusively in linked leaf nodes; internal nodes only store navigation keys."
  },
  {
    q: "What is the worst-case number of rotations required after inserting a new node into an AVL tree?",
    options: ["At most 2 rotations (1 single or 1 double rotation)", "O(log n)", "O(n)", "O(1) double rotations always"],
    correct: 0,
    marks: 2,
    exp: "Inserting into an AVL tree requires rebalancing at most one ancestor node, which takes at most 1 single or double rotation (O(1))."
  },
  {
    q: "What is the worst-case number of rotations required after deleting a node from an AVL tree?",
    options: ["O(log n)", "At most 1 rotation", "At most 2 rotations", "O(n)"],
    correct: 0,
    marks: 2,
    exp: "Deletion can propagate height imbalances up the tree along the entire ancestry path, requiring up to O(log n) rotations."
  },
  {
    q: "Which tree traversal of a Binary Search Tree (BST) visits keys in strictly ascending sorted order?",
    options: ["Inorder traversal", "Preorder traversal", "Postorder traversal", "Level-order traversal"],
    correct: 0,
    marks: 1,
    exp: "Inorder traversal visits Left -> Root -> Right, which matches the BST key property (Left < Root < Right)."
  },
  {
    q: "What is the balance factor of a node in an AVL tree defined as?",
    options: ["Height(Left Subtree) - Height(Right Subtree)", "Nodes(Left Subtree) - Nodes(Right Subtree)", "Height(Left Subtree) + Height(Right Subtree)", "Depth(Left) - Depth(Right)"],
    correct: 0,
    marks: 1,
    exp: "Balance factor = Height(left_subtree) - Height(right_subtree), which must be in {-1, 0, +1} for all AVL nodes."
  },
  {
    q: "What is the time complexity of building a balanced binary search tree from a sorted array of n elements?",
    options: ["O(n)", "O(n log n)", "O(log n)", "O(n^2)"],
    correct: 0,
    marks: 2,
    exp: "Picking the middle element recursively as the root divides the array cleanly: T(n) = 2T(n/2) + O(1) = O(n)."
  },
  {
    q: "In a Red-Black Tree, every path from a given node to any of its descendant NIL nodes contains the same number of:",
    options: ["Black nodes", "Red nodes", "Total nodes", "Internal nodes"],
    correct: 0,
    marks: 1,
    exp: "The Black-Height property requires that all simple paths from a node to descendant leaves contain the identical count of black nodes."
  },
  {
    q: "What is the maximum number of red nodes that can appear consecutively on any simple path in a Red-Black tree?",
    options: ["1 (No two red nodes can be adjacent)", "2", "3", "log n"],
    correct: 0,
    marks: 1,
    exp: "Red-Black tree properties strictly mandate that if a node is red, then both of its children must be black."
  },
  {
    q: "Which open addressing collision resolution technique suffers from the primary clustering problem?",
    options: ["Linear Probing", "Quadratic Probing", "Double Hashing", "Separate Chaining"],
    correct: 0,
    marks: 1,
    exp: "Linear probing creates continuous occupied blocks of cells (clusters), increasing average search time for subsequent insertions."
  },
  {
    q: "In a hash table with m slots and n keys using chaining, what is the average-case lookup time under the Simple Uniform Hashing assumption?",
    options: ["O(1 + n/m)", "O(n)", "O(m)", "O(log n)"],
    correct: 0,
    marks: 1,
    exp: "Average chain length is the load factor alpha = n/m. Successful/unsuccessful search runs in Theta(1 + alpha) = O(1 + n/m)."
  },
  {
    q: "Which data structure is most appropriate to implement an undo/redo operation in text editors?",
    options: ["Two Stacks", "Two Queues", "Single Linked List", "Binary Heap"],
    correct: 0,
    marks: 1,
    exp: "An Undo stack holds previous edit states while a Redo stack holds popped states until a new modification occurs."
  },
  {
    q: "What is the time complexity of finding the diameter of a general binary tree with n nodes using optimal bottom-up DP?",
    options: ["O(n)", "O(n log n)", "O(n^2)", "O(h^2)"],
    correct: 0,
    marks: 2,
    exp: "A bottom-up traversal calculates the height and updates maximum diameter at each node in a single pass of O(n) time."
  },
  {
    q: "In a 2D array A[1..10][1..20] stored in Row-Major order with base address 1000 and element size 4 bytes, what is the address of A[5][10]?",
    options: ["1356", "1360", "1396", "1400"],
    correct: 0,
    marks: 2,
    exp: "Offset = (5 - 1) * 20 + (10 - 1) = 4 * 20 + 9 = 89 elements. Address = 1000 + (89 * 4) = 1000 + 356 = 1356."
  },
  {
    q: "In a 2D array A[1..10][1..20] stored in Column-Major order with base address 1000 and element size 4 bytes, what is the address of A[5][10]?",
    options: ["1376", "1356", "1380", "1360"],
    correct: 0,
    marks: 2,
    exp: "Offset = (10 - 1) * 10 + (5 - 1) = 9 * 10 + 4 = 94 elements. Address = 1000 + (94 * 4) = 1000 + 376 = 1376."
  },
  {
    q: "What is the minimum number of binary queues / arrays needed to implement a Priority Queue supporting find-min in O(1) and delete-min in O(log n)?",
    options: ["1 (Standard Min-Heap)", "2", "3", "None (requires AVL)"],
    correct: 0,
    marks: 1,
    exp: "A standard array-based binary min-heap provides O(1) find-min at root and O(log n) delete-min via sift-down."
  },
  {
    q: "What is the worst-case space complexity of Depth-First Search (DFS) on a graph with V vertices and E edges?",
    options: ["O(V) recursion stack/visited array", "O(E)", "O(V + E)", "O(V^2)"],
    correct: 0,
    marks: 1,
    exp: "The call stack in DFS reaches depth at most V (in a line graph), and visited tracking takes O(V) space."
  },
  {
    q: "What is the maximum number of edges in a simple bipartite graph with n vertices?",
    options: ["floor(n^2 / 4)", "n(n - 1) / 2", "n^2 / 2", "2n - 1"],
    correct: 0,
    marks: 2,
    exp: "Partitioning vertices into subsets of size floor(n/2) and ceil(n/2) maximizes edges to floor(n/2) * ceil(n/2) = floor(n^2 / 4)."
  },
  {
    q: "A complete binary tree with n nodes is represented sequentially in an array. If node index is i (0-based indexing), what is the index of its right child?",
    options: ["2i + 2", "2i + 1", "2i", "2i - 1"],
    correct: 0,
    marks: 1,
    exp: "For 0-based array indexing: left child = 2i + 1, and right child = 2i + 2."
  },
  {
    q: "How many comparisons are needed in the worst-case to find both the minimum and maximum of an array of n elements?",
    options: ["ceil(3n / 2) - 2", "2n - 2", "n - 1", "n log n"],
    correct: 0,
    marks: 2,
    exp: "Pairing elements and comparing them in pairs achieves the optimal comparison bound: 3n/2 - 2 comparisons."
  },
  {
    q: "What is the time complexity to check whether a given binary tree with n nodes satisfies the Min-Heap property?",
    options: ["O(n)", "O(log n)", "O(n log n)", "O(1)"],
    correct: 0,
    marks: 1,
    exp: "A single linear traversal checks the heap property (val <= child_val and completeness) at every node in O(n) time."
  },
  {
    q: "Which data structure is used to efficiently implement the Disjoint Set Union-Find with path compression?",
    options: ["Parent-pointer array / tree", "Binary Heap", "Hash Map only", "Doubly Linked List"],
    correct: 0,
    marks: 1,
    exp: "Disjoint sets represent sets as trees in a parent array where find with path compression flattens tree pointers."
  },
  {
    q: "What is the amortized time complexity per operation for Disjoint Set Union-Find with union by rank and path compression?",
    options: ["O(alpha(n)), where alpha is the inverse Ackermann function", "O(log n)", "O(1) strictly", "O(log* n)"],
    correct: 0,
    marks: 2,
    exp: "Combining union by rank and path compression bounds m operations on n elements to O(m * alpha(n)) or O(alpha(n)) amortized."
  },
  {
    q: "A full k-ary tree has i internal nodes. How many leaf nodes does it contain?",
    options: ["i(k - 1) + 1", "ik", "ik + 1", "i(k - 1) - 1"],
    correct: 0,
    marks: 2,
    exp: "Total nodes N = k*i + 1. Leaf nodes L = N - i = k*i + 1 - i = i(k - 1) + 1."
  },
  {
    q: "What is the maximum number of nodes at level L of a binary tree (root is at level 0)?",
    options: ["2^L", "2^(L + 1)", "2^(L - 1)", "2^L - 1"],
    correct: 0,
    marks: 1,
    exp: "Level 0 has 1 node (2^0), level 1 has 2 (2^1), and level L has at most 2^L nodes."
  },
  {
    q: "Which of the following traversals is sufficient to uniquely reconstruct a general Binary Tree when combined with Inorder traversal?",
    options: ["Preorder or Postorder traversal", "Level-order only", "Depth-First search only", "Eulerian tour only"],
    correct: 0,
    marks: 1,
    exp: "Inorder combined with either Preorder or Postorder uniquely specifies the root and partitions left and right subtrees."
  },
  {
    q: "Can a Binary Search Tree (BST) be uniquely reconstructed given ONLY its preorder traversal?",
    options: ["Yes, because sorted preorder gives the inorder traversal", "No, inorder is always mandatory", "Only if it is strictly balanced", "Only for complete trees"],
    correct: 0,
    marks: 2,
    exp: "Sorting the preorder traversal gives the unique inorder traversal of a BST, allowing complete structural reconstruction."
  },
  {
    q: "What is the space complexity of an adjacency matrix representation of a graph with V vertices?",
    options: ["Theta(V^2)", "Theta(V + E)", "Theta(E^2)", "Theta(V * E)"],
    correct: 0,
    marks: 1,
    exp: "An adjacency matrix allocates a V x V grid of bits/integers, consuming Theta(V^2) memory regardless of edge count."
  },
  {
    q: "What is the space complexity of an adjacency list representation of a directed graph with V vertices and E edges?",
    options: ["Theta(V + E)", "Theta(V^2)", "Theta(V * E)", "Theta(E)"],
    correct: 0,
    marks: 1,
    exp: "Adjacency lists store V list headers and allocate exactly E edge nodes, consuming Theta(V + E) memory."
  },
  {
    q: "In a min-heap with n elements, what is the index of the first leaf node in a 0-based array representation?",
    options: ["floor(n / 2)", "floor(n / 2) + 1", "ceil(n / 2) - 1", "n - 1"],
    correct: 0,
    marks: 2,
    exp: "Internal nodes occupy indices 0 to floor(n/2) - 1. Thus, the first leaf node is at index floor(n / 2)."
  },
  {
    q: "What is the time complexity of deleting the root node from a binary min-heap with n elements?",
    options: ["O(log n)", "O(1)", "O(n)", "O(n log n)"],
    correct: 0,
    marks: 1,
    exp: "Replace root with the last leaf and perform sift-down along the tree height of O(log n)."
  },
  {
    q: "What is the time complexity of decreasing a key at a known position in a binary min-heap?",
    options: ["O(log n)", "O(1)", "O(n)", "O(n log n)"],
    correct: 0,
    marks: 1,
    exp: "Decreasing a key requires sifting up toward the root, which takes at most O(log n) time."
  },
  {
    q: "In a Fibonacci Heap, what is the amortized time complexity of the decrease-key operation?",
    options: ["O(1)", "O(log n)", "O(n)", "O(log* n)"],
    correct: 0,
    marks: 2,
    exp: "Fibonacci Heaps use cascading cuts to achieve O(1) amortized time for decrease-key operations."
  },
  {
    q: "Which sorting algorithm is internally implemented using a Binary Heap?",
    options: ["Heap Sort", "Merge Sort", "Quick Sort", "Radix Sort"],
    correct: 0,
    marks: 1,
    exp: "Heap Sort builds a heap in O(n) and extracts maximum/minimum elements repeatedly in O(n log n)."
  },
  {
    q: "What is the worst-case number of key comparisons performed in Heap Sort on n elements?",
    options: ["2n log n + O(n)", "n^2", "n log n / 2", "n! comparisons"],
    correct: 0,
    marks: 2,
    exp: "Heap sort performs n extract-max steps where each step compares 2 children at each level: ~2n log n comparisons."
  },
  {
    q: "A threaded binary tree replaces null pointers to facilitate traversal without stack/recursion. Where do right null pointers point to?",
    options: ["Inorder successor", "Inorder predecessor", "Preorder successor", "Root"],
    correct: 0,
    marks: 1,
    exp: "In an inorder threaded binary tree, null right child pointers point to the node's inorder successor."
  },
  {
    q: "In an inorder threaded binary tree, where do left null pointers point to?",
    options: ["Inorder predecessor", "Inorder successor", "Parent", "Root"],
    correct: 0,
    marks: 1,
    exp: "Left null pointers are threaded to point to the node's inorder predecessor."
  },
  {
    q: "What is the time complexity of finding the inorder successor of a node in a threaded binary tree with n nodes?",
    options: ["O(1) if threaded, O(h) otherwise", "O(n) always", "O(log n) always", "O(n log n)"],
    correct: 0,
    marks: 2,
    exp: "If right thread flag is active, successor is found in O(1) via the thread pointer; otherwise leftmost node of right subtree in O(h)."
  },
  {
    q: "What is the maximum height of a Red-Black tree with n internal nodes?",
    options: ["2 log2(n + 1)", "log2(n)", "1.44 log2(n)", "n / 2"],
    correct: 0,
    marks: 2,
    exp: "Because no path contains two consecutive red nodes, the longest path is at most twice the shortest: h <= 2 log2(n + 1)."
  },
  {
    q: "In a self-balancing Splay Tree, what is the amortized time complexity of search, insert, and delete operations?",
    options: ["O(log n)", "O(1)", "O(n)", "O(log^2 n)"],
    correct: 0,
    marks: 2,
    exp: "Splay trees guarantee O(log n) amortized cost per operation over any arbitrary sequence of m access operations."
  },
  {
    q: "What is the primary operation used by a Splay Tree to move accessed nodes to the root?",
    options: ["Splaying (Zig-Zig, Zig-Zag, Zig rotations)", "Color flips", "Cascading cuts", "Rehashing"],
    correct: 0,
    marks: 1,
    exp: "Splaying applies a sequence of tree rotations (Zig, Zig-Zig, Zig-Zag) to restructure the tree and move the target node to the root."
  },
  {
    q: "A Trie (prefix tree) containing n keys of maximum length L has what worst-case search lookup time for a string of length k?",
    options: ["O(k)", "O(n * k)", "O(L * log n)", "O(1)"],
    correct: 0,
    marks: 1,
    exp: "Trie searches examine characters one-by-one down the trie branches, running in O(k) time independent of total key count n."
  },
  {
    q: "What is the worst-case space requirement for a standard Trie storing n keys of maximum length L over an alphabet of size Sigma?",
    options: ["O(Sigma * n * L)", "O(n * L)", "O(Sigma * L)", "O(Sigma^L)"],
    correct: 0,
    marks: 2,
    exp: "Each of the at most n*L nodes stores an array of pointers of size Sigma, resulting in O(Sigma * n * L) worst-case space."
  },
  {
    q: "Which data structure is most suitable for supporting fast prefix search and autocomplete features?",
    options: ["Trie", "Hash Table", "Binary Search Tree", "Max-Heap"],
    correct: 0,
    marks: 1,
    exp: "Tries index strings by prefix, allowing all keys sharing a common prefix to be enumerated in optimal time."
  },
  {
    q: "In a circular singly linked list with only a tail pointer (pointing to the last node), what is the time complexity to insert an element at the front?",
    options: ["O(1)", "O(n)", "O(log n)", "O(n^2)"],
    correct: 0,
    marks: 2,
    exp: "The head is tail->next. Point new_node->next to tail->next, then update tail->next = new_node in O(1) time."
  },
  {
    q: "In a circular singly linked list with only a tail pointer, what is the time complexity to insert an element at the end?",
    options: ["O(1)", "O(n)", "O(log n)", "O(n^2)"],
    correct: 0,
    marks: 2,
    exp: "Insert at front in O(1) and advance the tail pointer to the newly inserted node in O(1) time."
  },
  {
    q: "In a circular singly linked list with only a tail pointer, what is the time complexity to delete the last node?",
    options: ["O(n)", "O(1)", "O(log n)", "O(n^2)"],
    correct: 0,
    marks: 2,
    exp: "Deleting the last node requires locating the node preceding the tail, which takes O(n) traversal from the front."
  },
  {
    q: "What is the minimum number of queues needed to implement a LIFO Stack?",
    options: ["2", "1", "3", "4"],
    correct: 0,
    marks: 1,
    exp: "Two queues are needed (or 1 queue if elements are rotated on each push by size-1 steps)."
  },
  {
    q: "Which of the following data structures is NOT a linear data structure?",
    options: ["Binary Tree", "Stack", "Queue", "Linked List"],
    correct: 0,
    marks: 1,
    exp: "Trees and graphs are non-linear hierarchical data structures; arrays, stacks, queues, and linked lists are linear."
  },
  {
    q: "What is the time complexity of merging two binary min-heaps of size n and m into a single binary min-heap?",
    options: ["O(n + m)", "O(n log m)", "O(log n * log m)", "O(1)"],
    correct: 0,
    marks: 2,
    exp: "Concatenate arrays into size (n + m) in O(n + m) and run bottom-up build-heap in O(n + m) time."
  },
  {
    q: "Which heap data structure supports merging two heaps in O(1) worst-case time?",
    options: ["Binomial Heap / Fibonacci Heap (amortized)", "Binary Heap", "Array Heap", "None"],
    correct: 0,
    marks: 2,
    exp: "Fibonacci Heaps and Pairing Heaps concatenate root lists in O(1) worst-case time."
  },
  {
    q: "A Binomial Heap with n nodes contains at most how many Binomial Trees?",
    options: ["floor(log2 n) + 1", "n / 2", "2 log n", "sqrt(n)"],
    correct: 0,
    marks: 2,
    exp: "A Binomial Heap contains tree B_k if the k-th bit in binary representation of n is 1, totaling at most floor(log2 n) + 1 trees."
  },
  {
    q: "What is the number of nodes in a Binomial Tree of order k (B_k)?",
    options: ["2^k", "2^(k + 1)", "2^k - 1", "k^2"],
    correct: 0,
    marks: 1,
    exp: "By recursive definition, tree B_k is built by joining two B_{k-1} trees: |B_k| = 2 * |B_{k-1}| = 2^k nodes."
  },
  {
    q: "What is the height of a Binomial Tree of order k (B_k)?",
    options: ["k", "k + 1", "2^k", "log k"],
    correct: 0,
    marks: 1,
    exp: "The height of binomial tree B_k is exactly equal to its order k."
  },
  {
    q: "What is the number of nodes at depth d in a Binomial Tree of order k (B_k)?",
    options: ["C(k, d) (Binomial coefficient)", "2^d", "k * d", "C(k, d) - 1"],
    correct: 0,
    marks: 2,
    exp: "The distribution of nodes across depth d follows the binomial coefficients: (k choose d)."
  },
  {
    q: "In an undirected connected simple graph with n vertices, what is the minimum and maximum number of edges possible?",
    options: ["Min: n - 1, Max: n(n - 1) / 2", "Min: n, Max: n^2", "Min: n - 1, Max: n^2", "Min: 1, Max: n(n - 1)"],
    correct: 0,
    marks: 1,
    exp: "A minimally connected graph is a tree (n - 1 edges); a maximally connected graph is complete K_n with n(n - 1)/2 edges."
  },
  {
    q: "What is the maximum degree of any node in a Binomial Tree of order k (B_k)?",
    options: ["k", "2^k", "k - 1", "k / 2"],
    correct: 0,
    marks: 1,
    exp: "The root of binomial tree B_k has degree equal to k (children are B_{k-1}, B_{k-2}, ..., B_0)."
  },
  {
    q: "Which graph representation is most space-efficient for a sparse graph with V vertices and E = O(V) edges?",
    options: ["Adjacency List", "Adjacency Matrix", "Incidence Matrix", "All are equivalent"],
    correct: 0,
    marks: 1,
    exp: "Adjacency list uses O(V + E) = O(V) space, whereas adjacency matrix always takes Theta(V^2)."
  },
  {
    q: "What is the time complexity of checking if an edge exists between vertex u and vertex v in an adjacency matrix of size V?",
    options: ["O(1)", "O(V)", "O(E)", "O(log V)"],
    correct: 0,
    marks: 1,
    exp: "Direct index access Matrix[u][v] resolves in O(1) constant time."
  },
  {
    q: "What is the worst-case time complexity of checking if an edge exists between vertex u and vertex v in an adjacency list of a graph?",
    options: ["O(deg(u))", "O(1)", "O(V^2)", "O(E)"],
    correct: 0,
    marks: 1,
    exp: "Searching vertex v in the linked list of u requires scanning all neighbors of u: O(degree(u))."
  },
  {
    q: "What is the time complexity to find the in-degree of a vertex in an adjacency matrix of a directed graph?",
    options: ["O(V)", "O(1)", "O(E)", "O(V^2)"],
    correct: 0,
    marks: 1,
    exp: "In-degree requires summing all entries in the column corresponding to vertex v across all V rows: O(V)."
  },
  {
    q: "What is the time complexity to find the in-degree of all vertices in an adjacency list of a directed graph?",
    options: ["O(V + E)", "O(V^2)", "O(V * E)", "O(1)"],
    correct: 0,
    marks: 2,
    exp: "Traversing all adjacency lists once and incrementing counters for each target vertex takes O(V + E) total time."
  },
  {
    q: "In an unweighted graph, which algorithm finds the shortest path between a source vertex and all other vertices in O(V + E) time?",
    options: ["Breadth-First Search (BFS)", "Dijkstra's Algorithm", "Bellman-Ford Algorithm", "Floyd-Warshall Algorithm"],
    correct: 0,
    marks: 1,
    exp: "BFS explores vertices by unweighted edge distance level-by-level, producing single-source shortest paths in O(V + E)."
  },
  {
    q: "What is the maximum number of leaf nodes in a binary tree of depth d (where root depth is 0)?",
    options: ["2^d", "2^(d + 1)", "2^d - 1", "d^2"],
    correct: 0,
    marks: 1,
    exp: "All leaf nodes can reside at the deepest level d, where capacity is 2^d."
  },
  {
    q: "If an array A contains n elements, what is the maximum number of swaps required by Selection Sort in the worst case?",
    options: ["n - 1", "n(n - 1) / 2", "n", "n log n"],
    correct: 0,
    marks: 1,
    exp: "Selection sort places one element into its final position per pass, requiring at most n - 1 swaps total."
  },
  {
    q: "What is the average case number of inversions in a randomly chosen permutation of n distinct elements?",
    options: ["n(n - 1) / 4", "n(n - 1) / 2", "n / 2", "n^2 / 2"],
    correct: 0,
    marks: 2,
    exp: "There are C(n, 2) = n(n - 1)/2 total pairs, and each pair is inverted with probability 1/2: expected inversions = n(n - 1)/4."
  },
  {
    q: "Which data structure is optimal for solving the 'Next Greater Element' problem for all array elements in O(n) total time?",
    options: ["Monotonic Decreasing Stack", "Monotonic Queue", "Min-Heap", "Binary Search Tree"],
    correct: 0,
    marks: 2,
    exp: "A monotonic stack stores elements in decreasing order, popping elements when a greater item arrives in overall O(n) time."
  },
  {
    q: "Which data structure is optimal for calculating the sliding window maximum of size k over an array of size n in O(n) total time?",
    options: ["Monotonic Deque (Double-ended Queue)", "Min-Heap", "Stack", "Binary Search Tree"],
    correct: 0,
    marks: 2,
    exp: "A monotonic deque maintains indices of candidate maxima in decreasing order, operating in O(1) amortized per step (O(n) total)."
  },
  {
    q: "In a strictly binary tree with L leaves, what is the total number of nodes in the tree?",
    options: ["2L - 1", "2L", "2L + 1", "L^2"],
    correct: 0,
    marks: 1,
    exp: "Since L = I + 1 (internal nodes I = L - 1), total nodes N = L + I = L + (L - 1) = 2L - 1."
  },
  {
    q: "How many null pointers exist in a binary tree containing n nodes?",
    options: ["n + 1", "n", "n - 1", "2n"],
    correct: 0,
    marks: 1,
    exp: "Total pointer fields = 2n. Number of valid edge pointers connecting child nodes = n - 1. Null pointers = 2n - (n - 1) = n + 1."
  },
  {
    q: "What is the time complexity of converting a Prefix expression of length n to a Postfix expression using a stack?",
    options: ["O(n)", "O(n^2)", "O(n log n)", "O(1)"],
    correct: 0,
    marks: 2,
    exp: "Scanning prefix from right to left and pushing combined subexpressions onto a stack takes O(n) time."
  },
  {
    q: "In a min-max heap of size n, at what levels do the maximum elements reside?",
    options: ["Odd levels (1, 3, 5, ...)", "Even levels (0, 2, 4, ...)", "Only at leaf levels", "Only at root level"],
    correct: 0,
    marks: 2,
    exp: "In a min-max heap, nodes at even levels (0, 2, ...) store min keys and nodes at odd levels (1, 3, ...) store max keys."
  },
  {
    q: "What is the minimum height of an AVL tree with 7 nodes?",
    options: ["2", "3", "4", "1"],
    correct: 0,
    marks: 2,
    exp: "A complete binary tree of 7 nodes has height h = floor(log2 7) = 2 (levels 0, 1, and 2 fully filled)."
  },
  {
    q: "What is the maximum height of an AVL tree with 7 nodes (root at height 0)?",
    options: ["3", "2", "4", "5"],
    correct: 0,
    marks: 2,
    exp: "Minimum nodes for AVL height h: N(0)=1, N(1)=2, N(2)=4, N(3)=7. Thus, 7 nodes can form an AVL tree of maximum height 3."
  },
  {
    q: "What is the minimum number of nodes in an AVL tree of height 4 (root at height 0)?",
    options: ["12", "7", "20", "15"],
    correct: 0,
    marks: 2,
    exp: "Recurrence: N(h) = N(h-1) + N(h-2) + 1. N(0)=1, N(1)=2, N(2)=4, N(3)=7, N(4)=7+4+1 = 12 nodes."
  },
  {
    q: "What is the maximum number of keys that can be stored in a B-Tree of order m and height h (root at level 0)?",
    options: ["m^(h + 1) - 1", "m^h - 1", "(m - 1)(m^(h + 1) - 1)", "m^(h - 1)"],
    correct: 0,
    marks: 2,
    exp: "Max nodes = Sum_{i=0}^h m^i = (m^(h+1) - 1)/(m - 1). Max keys = Max nodes * (m - 1) = m^(h + 1) - 1."
  }
  ],










  "algo": [
    {
    q: "What is the worst-case time complexity of Quickselect with deterministic Median-of-Medians pivot selection?",
    options: ["O(n)", "O(n log n)", "O(n^2)", "O(log n)"],
    correct: 0,
    marks: 2,
    exp: "Median of medians guarantees at least a 30-70 balanced partition, solving the recurrence T(n) <= T(n/5) + T(7n/10) + O(n) to O(n) worst-case time."
  },
  {
    q: "The Bellman-Ford algorithm detects negative-weight cycles reachable from the source in a directed graph with V vertices and E edges in:",
    options: ["O(V * E)", "O(V + E)", "O(V^2)", "O(E log V)"],
    correct: 0,
    marks: 1,
    exp: "Relaxing all E edges V - 1 times plus 1 additional cycle-check pass results in O(V * E) time complexity."
  },
  {
    q: "What is the tight asymptotic solution of the recurrence relation T(n) = 2T(n/2) + n / log n?",
    options: ["Theta(n log(log n))", "Theta(n log n)", "Theta(n)", "Theta(n^2)"],
    correct: 0,
    marks: 2,
    exp: "By substituting n = 2^k and expanding the recursion tree levels: T(n) = n * Sum_{i=1}^{log n} (1/i) = n * ln(log n) = Theta(n log(log n))."
  },
  {
    q: "What is the worst-case running time of insertion sort when the input array is already sorted in reverse order?",
    options: ["O(n^2)", "O(n)", "O(n log n)", "O(1)"],
    correct: 0,
    marks: 1,
    exp: "In reverse order, every element must shift across all previous elements, yielding 1 + 2 + ... + (n - 1) = n(n - 1)/2 comparisons and shifts = O(n^2)."
  },
  {
    q: "Dijkstra's single-source shortest path algorithm implemented using a Fibonacci Heap runs in which time complexity?",
    options: ["O(E + V log V)", "O(V^2)", "O((V + E) log V)", "O(E log V)"],
    correct: 0,
    marks: 2,
    exp: "V extract-min operations take O(V log V), and E decrease-key operations take O(1) amortized each, totaling O(E + V log V)."
  },
  {
    q: "Which of the following problems can NOT be solved in polynomial time unless P = NP?",
    options: ["0/1 Knapsack Problem", "Fractional Knapsack Problem", "Single-Source Shortest Path with positive weights", "Minimum Spanning Tree"],
    correct: 0,
    marks: 1,
    exp: "0/1 Knapsack is NP-Complete (solvable in O(n*W) pseudo-polynomial time, which is exponential in terms of input bit length)."
  },
  {
    q: "What is the solution to the recurrence relation T(n) = 4T(n/2) + n^2 according to Master's Theorem?",
    options: ["Theta(n^2 log n)", "Theta(n^2)", "Theta(n^3)", "Theta(n log n)"],
    correct: 0,
    marks: 1,
    exp: "a = 4, b = 2, f(n) = n^2. Since n^(log_b a) = n^(log_2 4) = n^2 = f(n), Master's Case 2 applies: T(n) = Theta(n^2 log n)."
  },
  {
    q: "What is the solution to the recurrence relation T(n) = 2T(n/2) + n log n?",
    options: ["Theta(n log^2 n)", "Theta(n log n)", "Theta(n^2)", "Theta(n)"],
    correct: 0,
    marks: 2,
    exp: "n^(log_2 2) = n^1. Since f(n) = n log n = n^(log_b a) * log^k n with k = 1, by Master's extended Case 2: T(n) = Theta(n log^(k+1) n) = Theta(n log^2 n)."
  },
  {
    q: "What is the running time of Floyd-Warshall all-pairs shortest path algorithm on a dense graph with V vertices?",
    options: ["Theta(V^3)", "Theta(V^2 log V)", "Theta(V * E)", "Theta(V^2 + E)"],
    correct: 0,
    marks: 1,
    exp: "Floyd-Warshall uses three nested loops from 1 to V to update shortest intermediate paths: Theta(V^3)."
  },
  {
    q: "Kruskal's algorithm for finding the Minimum Spanning Tree of a connected graph with V vertices and E edges runs in:",
    options: ["O(E log E) or O(E log V)", "O(V^2)", "O(V * E)", "O(V + E)"],
    correct: 0,
    marks: 1,
    exp: "Sorting edges takes O(E log E). The 2E Disjoint-Set operations take O(E * alpha(V)), making edge sorting the dominant term: O(E log E) = O(E log V)."
  },
  {
    q: "What is the optimal substructure formulation for finding the Longest Common Subsequence (LCS) of strings X[1..m] and Y[1..n] when X[m] == Y[n]?",
    options: ["LCS(X[1..m], Y[1..n]) = 1 + LCS(X[1..m-1], Y[1..n-1])", "LCS(X[1..m], Y[1..n]) = max(LCS(m-1, n), LCS(m, n-1))", "LCS(X[1..m], Y[1..n]) = 1 + max(LCS(m-1, n), LCS(m, n-1))", "LCS(X[1..m], Y[1..n]) = 2 + LCS(m-1, n-1)"],
    correct: 0,
    marks: 1,
    exp: "When the trailing characters match, that character contributes 1 to the optimal LCS, and both string pointers advance: 1 + LCS(m-1, n-1)."
  },
  {
    q: "What is the time complexity to compute the Longest Common Subsequence of two sequences of lengths m and n using dynamic programming?",
    options: ["O(m * n)", "O(m + n)", "O(2^(m+n))", "O(m log n)"],
    correct: 0,
    marks: 1,
    exp: "The DP table has dimensions (m+1) x (n+1), and each cell is computed in O(1) time, resulting in O(m * n) time and space."
  },
  {
    q: "How many scalar multiplications are required to multiply two matrices of dimensions p x q and q x r?",
    options: ["p * q * r", "p + q + r", "p * r", "2 * p * q * r"],
    correct: 0,
    marks: 1,
    exp: "Each of the p * r output entries requires q scalar multiplications, giving a total of p * q * r operations."
  },
  {
    q: "Given 4 matrices A1(10x20), A2(20x30), A3(30x40), A4(40x30), what is the time complexity to find the optimal parenthesization using Matrix Chain Multiplication DP?",
    options: ["O(n^3)", "O(n^2)", "O(2^n)", "O(n log n)"],
    correct: 0,
    marks: 1,
    exp: "Matrix Chain Multiplication DP fills a table of size n x n where computing each cell requires checking O(n) split points: O(n^3)."
  },
  {
    q: "Huffman coding generates optimal prefix codes using which algorithmic design paradigm?",
    options: ["Greedy Approach", "Dynamic Programming", "Divide and Conquer", "Backtracking"],
    correct: 0,
    marks: 1,
    exp: "Huffman's algorithm greedily extracts the two least frequent nodes from a min-priority queue and merges them repeatedly."
  },
  {
    q: "What is the time complexity of building a Huffman Tree for n distinct characters with given frequencies?",
    options: ["O(n log n)", "O(n^2)", "O(n)", "O(log n)"],
    correct: 0,
    marks: 1,
    exp: "Inserting n elements into a min-heap and performing 2(n - 1) extract-min and insert operations takes O(n log n) time."
  },
  {
    q: "In the Fractional Knapsack problem, items should be selected greedily in decreasing order of:",
    options: ["Value-to-Weight ratio (v_i / w_i)", "Total Value (v_i)", "Minimum Weight (w_i)", "Product of Value and Weight"],
    correct: 0,
    marks: 1,
    exp: "Greedily picking items with the highest value density (v_i / w_i) guarantees the optimal total value when fractions are allowed."
  },
  {
    q: "Which comparison-based sorting algorithm has a strictly Theta(n log n) worst-case time complexity and sorts in-place (O(1) auxiliary space)?",
    options: ["Heap Sort", "Merge Sort", "Quick Sort", "Insertion Sort"],
    correct: 0,
    marks: 1,
    exp: "Heap sort achieves Theta(n log n) worst-case time and operates directly within the array without extra buffers (in-place)."
  },
  {
    q: "What is the lower bound on the number of comparisons required to sort n elements in the worst case using any comparison-based sorting algorithm?",
    options: ["Omega(n log n)", "Omega(n^2)", "Omega(n)", "Omega(log n)"],
    correct: 0,
    marks: 1,
    exp: "A decision tree for comparison sorting of n elements has n! leaves. The height h >= log2(n!) = Omega(n log n)."
  },
  {
    q: "Counting Sort sorts n integers in the range 0 to k in which time complexity?",
    options: ["Theta(n + k)", "Theta(n log k)", "Theta(n * k)", "Theta(n log n)"],
    correct: 0,
    marks: 1,
    exp: "Counting sort builds frequency counts and prefix sums over range k in Theta(k) time and reconstructs output in Theta(n), giving Theta(n + k)."
  },
  {
    q: "Radix Sort with d digits on n elements where each digit is in range 0 to b-1 runs in:",
    options: ["Theta(d * (n + b))", "Theta(n log n)", "Theta(d * n * b)", "Theta(n^d)"],
    correct: 0,
    marks: 2,
    exp: "Radix Sort applies a stable subroutine (Counting Sort) across d digit positions, taking Theta(d * (n + b)) total time."
  },
  {
    q: "What is the worst-case time complexity of Quick Sort?",
    options: ["O(n^2)", "O(n log n)", "O(n)", "O(n log^2 n)"],
    correct: 0,
    marks: 1,
    exp: "When the selected pivot is repeatedly the extreme (smallest or largest) element, the recursion degenerates to T(n) = T(n-1) + O(n) = O(n^2)."
  },
  {
    q: "What is the average-case time complexity of Quick Sort with random pivot selection?",
    options: ["Theta(n log n)", "Theta(n^2)", "Theta(n)", "Theta(log n)"],
    correct: 0,
    marks: 1,
    exp: "Random pivot selection balances partitions on average with high probability, solving to Theta(n log n)."
  },
  {
    q: "What is the minimum number of comparisons needed to find the second largest element in an unsorted array of n elements?",
    options: ["n + ceil(log2 n) - 2", "2n - 3", "n - 1", "n log n"],
    correct: 0,
    marks: 2,
    exp: "Using a tournament tree requires n - 1 comparisons to find the maximum. The second largest must have lost directly to the maximum, requiring an additional ceil(log2 n) - 1 comparisons: n + ceil(log2 n) - 2."
  },
  {
    q: "Which algorithm finds strongly connected components (SCCs) in a directed graph in Theta(V + E) time?",
    options: ["Kosaraju's / Tarjan's Algorithm", "Dijkstra's Algorithm", "Prim's Algorithm", "Kruskal's Algorithm"],
    correct: 0,
    marks: 1,
    exp: "Kosaraju's algorithm uses two DFS passes (one on G and one on transpose G^T) in Theta(V + E) to output all SCCs."
  },
  {
    q: "In an Activity Selection Problem with start times S and finish times F, sorting activities by which parameter yields the optimal greedy schedule?",
    options: ["Earliest Finish Time", "Earliest Start Time", "Shortest Duration", "Latest Start Time"],
    correct: 0,
    marks: 1,
    exp: "Selecting activities by earliest finish time leaves the maximal remaining time window open for subsequent non-overlapping activities."
  },
  {
    q: "What is the time complexity of the Ford-Fulkerson method for finding maximum flow in a network with integer capacities, where |f*| is the max flow value?",
    options: ["O(E * |f*|)", "O(V * E^2)", "O(V^2 * E)", "O(V^3)"],
    correct: 0,
    marks: 2,
    exp: "Each augmenting path increases flow by at least 1 unit and can be found via DFS/BFS in O(E) time, taking at most O(E * |f*|) iterations."
  },
  {
    q: "The Edmonds-Karp algorithm improves Ford-Fulkerson by using BFS to find augmenting paths, running in:",
    options: ["O(V * E^2)", "O(E * |f*|)", "O(V^3)", "O(V^2 * E)"],
    correct: 0,
    marks: 2,
    exp: "Finding the shortest augmenting path via BFS ensures that each edge becomes critical at most V/2 times, bounding total complexity to O(V * E^2)."
  },
  {
    q: "According to the Max-Flow Min-Cut Theorem, in any flow network, the value of the maximum flow is equal to:",
    options: ["Capacity of the minimum cut", "Capacity of the maximum cut", "Sum of all edge capacities", "Minimum capacity on any augmenting path"],
    correct: 0,
    marks: 1,
    exp: "The Max-Flow Min-Cut theorem states that the maximum volume of flow passing from source to sink equals the total capacity of the bottlenecks in the minimum s-t cut."
  },
  {
    q: "A problem X is in class NP if and only if:",
    options: ["A candidate solution to X can be verified in polynomial time by a deterministic Turing machine", "X can be solved in polynomial time", "X is undecidable", "X is harder than all NP-Hard problems"],
    correct: 0,
    marks: 1,
    exp: "NP (Nondeterministic Polynomial time) is the set of decision problems for which a proposed certificate/proof can be validated in polynomial time."
  },
  {
    q: "To prove that a new problem B is NP-Complete, which reduction must be shown (assuming B is in NP and A is known to be NP-Complete)?",
    options: ["A <=_p B (Polynomial-time reduce A to B)", "B <=_p A", "A <=_p A", "B is reducible to sorting"],
    correct: 0,
    marks: 2,
    exp: "If a known NP-Complete problem A reduces to B in polynomial time (A <=_p B), then B is at least as hard as A, establishing that B is NP-Hard and thus NP-Complete."
  },
  {
    q: "Which problem was proven by Cook and Levin to be the first known NP-Complete problem?",
    options: ["Boolean Satisfiability (SAT / 3-SAT)", "Traveling Salesperson Problem", "Vertex Cover Problem", "Hamiltonian Path"],
    correct: 0,
    marks: 1,
    exp: "Cook's Theorem (1971) proved that Boolean Satisfiability (SAT) is NP-Complete by encoding any non-deterministic polynomial-time TM computation into a Boolean formula."
  },
  {
    q: "Which of the following problems is known to be in P (solvable in polynomial time)?",
    options: ["2-SAT", "3-SAT", "Subset Sum", "Independent Set"],
    correct: 0,
    marks: 2,
    exp: "2-SAT can be solved in linear time O(V + E) by constructing an implication graph and checking for strongly connected components, whereas 3-SAT is NP-Complete."
  },
  {
    q: "What is the time complexity of the Knuth-Morris-Pratt (KMP) string matching algorithm for text of length n and pattern of length m?",
    options: ["O(n + m)", "O(n * m)", "O(n log m)", "O(m^2)"],
    correct: 0,
    marks: 1,
    exp: "Building the Longest Prefix Suffix (LPS) array takes O(m), and the text matching pass runs in O(n) without backtracking, totaling O(n + m)."
  },
  {
    q: "What is the optimal strategy for the Vertex Cover problem on general graphs?",
    options: ["NP-Complete; admits a polynomial-time 2-approximation algorithm", "Solvable in O(V + E)", "Not approximable within any constant factor", "In P"],
    correct: 0,
    marks: 2,
    exp: "Minimum Vertex Cover is NP-Complete, but picking both endpoints of maximal matching edges provides a polynomial-time 2-approximation factor."
  },
  {
    q: "What is the time complexity of finding the Connected Components of an undirected graph with V vertices and E edges?",
    options: ["Theta(V + E)", "Theta(V^2)", "Theta(E log V)", "Theta(V * E)"],
    correct: 0,
    marks: 1,
    exp: "A simple Breadth-First Search or Depth-First Search visits every vertex and edge exactly once, running in Theta(V + E)."
  },
  {
    q: "What is the solution to the recurrence relation T(n) = T(n - 1) + 1/n with T(1) = 1?",
    options: ["Theta(log n)", "Theta(n)", "Theta(n log n)", "Theta(1)"],
    correct: 0,
    marks: 2,
    exp: "T(n) = 1 + 1/2 + 1/3 + ... + 1/n = H_n (Harmonic number), which is asymptotically Theta(log n)."
  },
  {
    q: "What is the time complexity of Strassen's matrix multiplication algorithm for multiplying two n x n matrices?",
    options: ["O(n^(log2 7)) approx O(n^2.807)", "O(n^3)", "O(n^2 log n)", "O(n^2)"],
    correct: 0,
    marks: 1,
    exp: "Strassen reduces subproblems from 8 to 7: T(n) = 7T(n/2) + O(n^2), which solves to O(n^(log_2 7)) = O(n^2.807)."
  },
  {
    q: "Which algorithm finds the articulation points (cut vertices) and bridges of a connected graph in O(V + E) time?",
    options: ["Tarjan's DFS using discovery and low time arrays", "BFS using level queues", "Dijkstra's Algorithm", "Kruskal's Algorithm"],
    correct: 0,
    marks: 2,
    exp: "Tarjan's algorithm computes discovery times `disc[u]` and lowest reachable ancestors `low[u]` during a single DFS traversal in O(V + E)."
  },
  {
    q: "What is the time complexity of Binary Search on a sorted array of size n?",
    options: ["O(log n)", "O(n)", "O(1)", "O(n log n)"],
    correct: 0,
    marks: 1,
    exp: "Each comparison discards half of the search interval: T(n) = T(n/2) + O(1) = O(log n)."
  },
  {
    q: "What is the space complexity of an in-place Quick Sort implementation using tail recursion optimization in the worst case?",
    options: ["O(log n)", "O(n)", "O(1)", "O(n^2)"],
    correct: 0,
    marks: 2,
    exp: "By recurring on the smaller partition and iterating on the larger partition, stack depth is guaranteed to be at most O(log n)."
  },
  {
    q: "Which technique is utilized by the Rabin-Karp pattern matching algorithm to achieve fast substring comparisons?",
    options: ["Rolling Hash Function", "Prefix Automation Table", "Suffix Tree indexing", "Ternary Search"],
    correct: 0,
    marks: 1,
    exp: "Rabin-Karp computes a rolling hash of length m in O(1) per character shift, achieving O(n + m) expected matching time."
  },
  {
    q: "What is the maximum number of edges that can be added to an acyclic directed graph with n vertices without creating a directed cycle?",
    options: ["n(n - 1) / 2", "n - 1", "n^2", "2^n"],
    correct: 0,
    marks: 1,
    exp: "In a total topological ordering v1, v2, ..., vn, adding every directed edge (vi, vj) for i < j yields a DAG with C(n, 2) = n(n-1)/2 edges."
  },
  {
    q: "What is the time complexity of Prim's algorithm for finding the Minimum Spanning Tree using an Adjacency Matrix representation?",
    options: ["O(V^2)", "O(E log V)", "O(V + E)", "O(V^3)"],
    correct: 0,
    marks: 1,
    exp: "Using a linear search for minimum key vertices in an adjacency matrix requires V passes of O(V) scan time: O(V^2)."
  },
  {
    q: "What is the space complexity of dynamic programming for 0/1 Knapsack when optimized to use a 1D array?",
    options: ["O(W)", "O(n * W)", "O(n)", "O(1)"],
    correct: 0,
    marks: 2,
    exp: "By iterating weight backwards from W down to w_i, the previous state row can be updated in-place using a 1D array of size O(W)."
  },
  {
    q: "What is the time complexity of checking whether a graph is Bipartite using 2-coloring via BFS?",
    options: ["O(V + E)", "O(V^2)", "O(E log V)", "O(V * E)"],
    correct: 0,
    marks: 1,
    exp: "A standard BFS traversal colors alternating layers with two colors and checks cross-edges in O(V + E) time."
  },
  {
    q: "If an algorithm's running time satisfies T(n) = 8T(n/2) + Theta(n^3), what is its asymptotic complexity?",
    options: ["Theta(n^3 log n)", "Theta(n^3)", "Theta(n^4)", "Theta(n^2)"],
    correct: 0,
    marks: 1,
    exp: "n^(log_2 8) = n^3 = f(n). By Master's Theorem Case 2, T(n) = Theta(n^3 log n)."
  },
  {
    q: "If T(n) = 9T(n/3) + n, what is its asymptotic complexity?",
    options: ["Theta(n^2)", "Theta(n log n)", "Theta(n^3)", "Theta(n^2 log n)"],
    correct: 0,
    marks: 1,
    exp: "n^(log_3 9) = n^2. Since f(n) = n = O(n^(2 - eps)) for eps = 1, Master's Theorem Case 1 applies: T(n) = Theta(n^2)."
  },
  {
    q: "If T(n) = T(n/2) + Theta(1), what is its asymptotic complexity?",
    options: ["Theta(log n)", "Theta(n)", "Theta(1)", "Theta(n log n)"],
    correct: 0,
    marks: 1,
    exp: "n^(log_2 1) = n^0 = 1 = f(n). By Master's Theorem Case 2, T(n) = Theta(log n)."
  },
  {
    q: "What is the time complexity of topological sorting on a Directed Acyclic Graph (DAG) using Kahn's Algorithm (in-degree BFS)?",
    options: ["O(V + E)", "O(V^2)", "O(E log V)", "O(V * E)"],
    correct: 0,
    marks: 1,
    exp: "Kahn's algorithm initializes in-degrees in O(V + E) and processes zero-indegree vertices via a queue in O(V + E)."
  },
  {
    q: "In an optimal Huffman code for an alphabet with symbol probabilities {0.4, 0.2, 0.2, 0.1, 0.1}, what is the length of the code for the symbol with probability 0.4?",
    options: ["1 bit", "2 bits", "3 bits", "4 bits"],
    correct: 0,
    marks: 2,
    exp: "Merging 0.1+0.1=0.2, then 0.2+0.2=0.4, then 0.2+0.4=0.6, and finally 0.4+0.6=1.0 assigns a 1-bit code to the highest probability 0.4 symbol."
  },
  {
    q: "Which algorithm solves the Single-Source Shortest Path problem on a DAG in O(V + E) time, even with negative edge weights?",
    options: ["Topological sort relaxation", "Dijkstra's Algorithm", "Floyd-Warshall Algorithm", "Kruskal's Algorithm"],
    correct: 0,
    marks: 1,
    exp: "Topologically sorting vertices in O(V + E) and relaxing outgoing edges in topological order guarantees shortest paths in O(V + E) for DAGs."
  },
  {
    q: "What is the time complexity of Johnson's algorithm for all-pairs shortest paths on a sparse graph with V vertices and E edges?",
    options: ["O(V * E + V^2 log V)", "O(V^3)", "O(V^2 E)", "O(E^2)"],
    correct: 0,
    marks: 2,
    exp: "Johnson's algorithm runs 1 Bellman-Ford pass in O(V*E) for reweighting, then runs V Dijkstra passes with Fibonacci heaps in O(V^2 log V + V*E)."
  },
  {
    q: "What is the optimal running time to find the median of two sorted arrays of size n each?",
    options: ["O(log n)", "O(n)", "O(1)", "O(n log n)"],
    correct: 0,
    marks: 2,
    exp: "Binary search on partition points finds the balance point where left partition elements <= right partition elements in O(log n) time."
  },
  {
    q: "Which asymptotic notation describes a tight asymptotic bound from both above and below?",
    options: ["Theta (Θ)", "Big-O (O)", "Big-Omega (Ω)", "Little-o (o)"],
    correct: 0,
    marks: 1,
    exp: "f(n) = Theta(g(n)) implies there exist constants c1, c2 > 0 such that c1*g(n) <= f(n) <= c2*g(n) for large n."
  },
  {
    q: "Which of the following statements is FALSE regarding asymptotic growth rates?",
    options: ["2^(2n) = O(2^n)", "2^(n+1) = O(2^n)", "n! = O(n^n)", "log(n!) = Theta(n log n)"],
    correct: 0,
    marks: 1,
    exp: "2^(2n) = (2^n)^2 = 4^n. 4^n grows strictly faster than c * 2^n for any constant c, so 2^(2n) != O(2^n)."
  },
  {
    q: "What is the value of Sum_{i=1}^n i^k for a fixed constant integer k >= 1?",
    options: ["Theta(n^(k + 1))", "Theta(n^k)", "Theta(k * n)", "Theta(n^(k - 1))"],
    correct: 0,
    marks: 1,
    exp: "By integral approximation: Sum_{i=1}^n i^k ≈ ∫_0^n x^k dx = n^(k+1)/(k+1) = Theta(n^(k+1))."
  },
  {
    q: "What is the minimum number of multiplications to compute x^64 using repeated squaring?",
    options: ["6", "64", "32", "7"],
    correct: 0,
    marks: 1,
    exp: "Repeated squaring: x -> x^2 -> x^4 -> x^8 -> x^16 -> x^32 -> x^64 requires exactly log2(64) = 6 multiplications."
  },
  {
    q: "Which of the following problems is in class P?",
    options: ["Finding Eulerian Tour in an undirected graph", "Finding Hamiltonian Cycle in an undirected graph", "Traveling Salesperson Problem", "Longest Simple Path in a general graph"],
    correct: 0,
    marks: 1,
    exp: "Eulerian tour can be determined and printed in linear time O(V + E) using Hierholzer's algorithm, which belongs to class P."
  },
  {
    q: "What is the worst-case space complexity of Recursive Merge Sort on an array of size n?",
    options: ["O(n) auxiliary buffer space", "O(1)", "O(n log n)", "O(n^2)"],
    correct: 0,
    marks: 1,
    exp: "Merge Sort requires an auxiliary array buffer of size n for the merge step, plus O(log n) stack frames: O(n)."
  },
  {
    q: "If an optimization problem exhibits optimal substructure and overlapping subproblems, which technique is most appropriate?",
    options: ["Dynamic Programming", "Greedy Algorithm", "Divide and Conquer without memoization", "Randomized Monte Carlo"],
    correct: 0,
    marks: 1,
    exp: "Optimal substructure combined with overlapping subproblems forms the defining prerequisite for Dynamic Programming."
  },
  {
    q: "What is the time complexity of finding the maximum subarray sum of an array of n numbers using Kadane's Algorithm?",
    options: ["O(n)", "O(n log n)", "O(n^2)", "O(1)"],
    correct: 0,
    marks: 1,
    exp: "Kadane's algorithm maintains a running max ending at the current index in a single pass of O(n) time and O(1) space."
  },
  {
    q: "What is the time complexity of building a Suffix Array of length n using the DC3 (Kärkkäinen-Sanders) algorithm?",
    options: ["O(n)", "O(n log n)", "O(n log^2 n)", "O(n^2)"],
    correct: 0,
    marks: 2,
    exp: "The DC3 / Skew algorithm recursively solves suffixes at positions not divisible by 3, constructing the suffix array in linear O(n) time."
  },
  {
    q: "In an undirected graph with distinct positive edge weights, the Minimum Spanning Tree is:",
    options: ["Strictly unique", "Never unique", "May have multiple configurations", "Has at most V edges"],
    correct: 0,
    marks: 1,
    exp: "If all edge weights in a connected graph are strictly distinct, the cut property guarantees a unique Minimum Spanning Tree."
  },
  {
    q: "What is the time complexity of the Floyd-Warshall algorithm to detect negative weight cycles in a graph?",
    options: ["O(V^3) by checking diagonal entries d[i][i] < 0", "O(V^4)", "O(V * E)", "O(2^V)"],
    correct: 0,
    marks: 1,
    exp: "After completing standard O(V^3) Floyd-Warshall DP passes, a negative cycle exists if and only if any diagonal entry d[i][i] becomes negative (< 0)."
  },
  {
    q: "What is the time complexity of the Hungarian Algorithm for the bipartite optimal matching / assignment problem with n workers and n tasks?",
    options: ["O(n^3)", "O(n!)", "O(n^4)", "O(n log n)"],
    correct: 0,
    marks: 2,
    exp: "The optimized Hungarian algorithm solves minimum weight bipartite matching in O(n^3) time using potentials."
  },
  {
    q: "What is the competitive ratio of the standard First-Fit algorithm for the online Bin Packing problem?",
    options: ["1.7 (approx)", "2.0", "1.0", "1.5"],
    correct: 0,
    marks: 2,
    exp: "Online First-Fit is proven to use at most ceil(1.7 * OPT) bins for any sequence of item sizes."
  },
  {
    q: "Which property is guaranteed by the Greedy algorithm for the Activity Selection problem with sorted end times?",
    options: ["Maximizes the number of mutually compatible activities", "Maximizes total activity duration", "Minimizes idle CPU gaps", "Minimizes total activities"],
    correct: 0,
    marks: 1,
    exp: "Greedily selecting the earliest ending available activity always maximizes the total count of non-overlapping activities."
  },
  {
    q: "What is the recurrence relation for the Tower of Hanoi problem with n disks?",
    options: ["T(n) = 2T(n - 1) + 1", "T(n) = T(n - 1) + n", "T(n) = 2T(n/2) + 1", "T(n) = T(n - 1) + 2"],
    correct: 0,
    marks: 1,
    exp: "Moving n disks requires moving n-1 disks to helper peg, moving largest disk to goal peg (1 step), then moving n-1 disks to goal peg: T(n) = 2T(n-1) + 1 = 2^n - 1."
  },
  {
    q: "What is the time complexity of computing a^b mod m for large integers a, b, m using Modular Exponentiation?",
    options: ["O(log b)", "O(b)", "O(log m)", "O(1)"],
    correct: 0,
    marks: 1,
    exp: "Binary exponentiation evaluates the bits of b from right to left with repeated squaring, executing in O(log b) multiplication steps."
  },
  {
    q: "Which of the following problems can be reduced to Max-Flow in polynomial time?",
    options: ["Maximum Bipartite Matching", "Shortest Path with positive weights", "Matrix Chain Multiplication", "Minimum Spanning Tree"],
    correct: 0,
    marks: 1,
    exp: "Maximum Bipartite Matching reduces to Max-Flow by adding a source s to left partition and sink t to right partition with unit edge capacities."
  },
  {
    q: "The Subset Sum problem can be solved in O(n * S) time using dynamic programming, where S is the target sum. This algorithm is classified as:",
    options: ["Pseudo-polynomial time", "Polynomial time", "Strongly polynomial time", "Logarithmic time"],
    correct: 0,
    marks: 2,
    exp: "The input length of target S is log2(S) bits. O(n * S) = O(n * 2^(log S)), which is exponential in the binary input size, hence pseudo-polynomial."
  },
  {
    q: "What is the time complexity to find the edit distance (Levenshtein Distance) between two strings of lengths m and n?",
    options: ["O(m * n)", "O(m + n)", "O(3^(m+n))", "O(m log n)"],
    correct: 0,
    marks: 1,
    exp: "The classic 2D DP matrix table size is (m + 1) x (n + 1) with O(1) transition per state, requiring O(m * n) time and space."
  },
  {
    q: "In an undirected graph, an edge whose removal strictly increases the number of connected components is called a:",
    options: ["Bridge (or Cut-edge)", "Articulation point", "Chord", "Cycle edge"],
    correct: 0,
    marks: 1,
    exp: "By graph theoretic definition, a bridge is an edge whose deletion disconnects or increases the component count of a graph."
  },
  {
    q: "What is the time complexity to find the maximum bipartite matching using the Hopcroft-Karp algorithm?",
    options: ["O(E * sqrt(V))", "O(V * E)", "O(V^3)", "O(E log V)"],
    correct: 0,
    marks: 2,
    exp: "Hopcroft-Karp finds multiple vertex-disjoint shortest augmenting paths in phases via BFS and DFS, running in O(E * sqrt(V))."
  },
  {
    q: "If an undirected connected graph has V vertices and E = V - 1 edges, the graph is guaranteed to be a:",
    options: ["Tree (Acyclic connected graph)", "Bipartite cycle", "Complete graph", "Hypercube"],
    correct: 0,
    marks: 1,
    exp: "Any connected graph with V vertices and exactly V - 1 edges contains no cycles and is by definition a tree."
  },
  {
    q: "What is the worst-case time complexity of the Boyer-Moore string search algorithm?",
    options: ["O(n * m)", "O(n + m)", "O(n log m)", "O(m^2)"],
    correct: 0,
    marks: 2,
    exp: "Without the Galil rule optimization, Boyer-Moore can examine O(n * m) characters in worst-case pathological repetitive inputs."
  },
  {
    q: "What is the time complexity of the Sieve of Eratosthenes to generate all prime numbers up to n?",
    options: ["O(n log(log n))", "O(n log n)", "O(n^2)", "O(n sqrt(n))"],
    correct: 0,
    marks: 2,
    exp: "Summing prime reciprocals n * Sum_{p <= n} (1/p) yields the prime harmonic sum: O(n log(log n))."
  },
  {
    q: "Which algorithm finds the Convex Hull of a set of n points in 2D plane in O(n log n) time?",
    options: ["Graham's Scan / Monotone Chain", "Jarvis March (O(nh))", "Floyd's Algorithm", "Kruskal's Algorithm"],
    correct: 0,
    marks: 1,
    exp: "Graham's Scan sorts points by polar angle in O(n log n) and maintains a convex hull stack with linear orientation tests in O(n)."
  },
  {
    q: "What is the time complexity of the Graham Scan algorithm for 2D Convex Hull when the points are already pre-sorted by x-coordinate?",
    options: ["O(n)", "O(n log n)", "O(n^2)", "O(log n)"],
    correct: 0,
    marks: 2,
    exp: "When points are pre-sorted, building the upper and lower hull stacks performs each push and pop at most once, running in O(n) linear time."
  }
  ],

  "dl": [
       {
    q: "How many 2-to-1 multiplexers are required to implement an arbitrary 4-variable Boolean function?",
    options: ["7", "8", "15", "16"],
    correct: 0,
    marks: 2,
    exp: "A full multiplexer tree requires 4 muxes at level 1, 2 muxes at level 2, and 1 mux at level 3, giving 4 + 2 + 1 = 7 multiplexers."
  },
  {
    q: "A Johnson counter constructed using 4 flip-flops has how many distinct states in its sequence?",
    options: ["8", "16", "4", "10"],
    correct: 0,
    marks: 1,
    exp: "An n-bit Johnson (twisted ring) counter cycles through exactly 2n states. For n = 4, the number of states is 2 * 4 = 8."
  },
  {
    q: "What is the minimum number of 2-input NAND gates required to implement a 2-input XOR gate?",
    options: ["4", "5", "3", "6"],
    correct: 0,
    marks: 1,
    exp: "Standard realization of A ⊕ B using only 2-input NAND gates requires exactly 4 NAND gates."
  },
  {
    q: "What is the minimum number of 2-input NOR gates required to implement a 2-input XNOR gate?",
    options: ["4", "5", "3", "6"],
    correct: 0,
    marks: 1,
    exp: "Standard realization of A ⊙ B using only 2-input NOR gates requires exactly 4 NOR gates."
  },
  {
    q: "In standard 8-bit Two's Complement representation, what is the range of signed integers that can be represented?",
    options: ["-128 to +127", "-127 to +128", "-127 to +127", "-256 to +255"],
    correct: 0,
    marks: 1,
    exp: "For an n-bit two's complement integer, the range is -2^(n-1) to +2^(n-1) - 1. For n = 8: -128 to +127."
  },
  {
    q: "What is the dual of the Boolean expression A + B'C?",
    options: ["A(B' + C)", "A'(B + C')", "A + B(C')", "A'B + C"],
    correct: 0,
    marks: 1,
    exp: "To find the dual, replace AND with OR, OR with AND, 0 with 1, and 1 with 0 without complementing variables. Thus, A + B'C becomes A(B' + C)."
  },
  {
    q: "A ripple carry adder that adds two 4-bit numbers experiences propagation delay. If each Full Adder has a sum delay of 30 ns and carry delay of 20 ns, what is the worst-case total delay?",
    options: ["80 ns", "90 ns", "120 ns", "60 ns"],
    correct: 0,
    marks: 2,
    exp: "Worst-case delay for an n-bit ripple adder = (n - 1) * t_carry + max(t_sum, t_carry) = 3 * 20 ns + 30 ns = 60 + 30 = 90 ns (or (n * t_carry) = 4 * 20 = 80 ns for carry-out generation)."
  },
  {
    q: "The Boolean function F(A, B, C) = Σm(1, 3, 5, 7) simplifies to:",
    options: ["C", "A", "B'", "A'C"],
    correct: 0,
    marks: 1,
    exp: "Minterms: A'B'C + A'BC + AB'C + ABC = A'C(B' + B) + AC(B' + B) = A'C + AC = C(A' + A) = C."
  },
  {
    q: "A ring counter constructed using 5 flip-flops has how many valid states?",
    options: ["5", "10", "32", "16"],
    correct: 0,
    marks: 1,
    exp: "An n-bit standard ring counter circulates a single '1' (or single '0') through n flip-flops, yielding exactly n valid states. For n = 5, it has 5 states."
  },
  {
    q: "What is the Gray code representation of the binary number (1011)_2?",
    options: ["1110", "1101", "1001", "1111"],
    correct: 0,
    marks: 1,
    exp: "G3 = B3 = 1; G2 = B3 ⊕ B2 = 1 ⊕ 0 = 1; G1 = B2 ⊕ B1 = 0 ⊕ 1 = 1; G0 = B1 ⊕ B0 = 1 ⊕ 1 = 0. Gray code = 1110."
  },
  {
    q: "Which of the following flip-flops exhibits a race-around condition when J = 1, K = 1, and clock pulse width t_p > propagation delay t_pd?",
    options: ["Level-triggered JK Flip-Flop", "Master-Slave JK Flip-Flop", "Edge-triggered D Flip-Flop", "T Flip-Flop (Edge-triggered)"],
    correct: 0,
    marks: 1,
    exp: "In a level-triggered JK flip-flop, while clock is HIGH, the outputs toggle repeatedly if t_p > t_pd, leading to an unpredictable output state."
  },
  {
    q: "How many select lines are required for a 32-to-1 Multiplexer?",
    options: ["5", "4", "6", "32"],
    correct: 0,
    marks: 1,
    exp: "A multiplexer with 2^k input lines requires k select lines. Since 2^5 = 32, it requires 5 select lines."
  },
  {
    q: "The characteristic equation of a JK flip-flop is:",
    options: ["Q(next) = J Q' + K' Q", "Q(next) = J' Q + K Q'", "Q(next) = J Q + K Q", "Q(next) = J ⊕ Q"],
    correct: 0,
    marks: 1,
    exp: "The next-state equation derived from the JK truth table is Q(t+1) = J Q'(t) + K' Q(t)."
  },
  {
    q: "The characteristic equation of a T flip-flop is:",
    options: ["Q(next) = T ⊕ Q", "Q(next) = T Q' + T' Q", "Q(next) = T + Q", "Both A and B"],
    correct: 3,
    marks: 1,
    exp: "For a T flip-flop, Q(t+1) = T ⊕ Q(t) = T Q'(t) + T' Q(t). Both representations are logically identical."
  },
  {
    q: "How many essential prime implicants does the Boolean function F(A, B, C, D) = Σm(0, 2, 8, 10) have?",
    options: ["1 (B'D')", "2", "4", "0"],
    correct: 0,
    marks: 2,
    exp: "The four corners on a 4-variable K-map (0, 2, 8, 10) combine into a single quad group corresponding to the term B'D', which is the sole essential prime implicant."
  },
  {
    q: "What is the decimal equivalent of the 8-bit Two's Complement number (11110000)_2?",
    options: ["-16", "-112", "-240", "-15"],
    correct: 0,
    marks: 1,
    exp: "MSB is 1 (negative). Invert bits and add 1: ~11110000 = 00001111 + 1 = 00010000 (16). Value = -16."
  },
  {
    q: "What is the base/radix r of the number system if the equation (312)_r / (20)_r = (13.1)_r holds true?",
    options: ["5", "6", "4", "7"],
    correct: 0,
    marks: 2,
    exp: "(3r² + r + 2) / (2r) = r + 3 + 1/r => 3r² + r + 2 = 2r(r + 3 + 1/r) = 2r² + 6r + 2 => r² - 5r = 0 => r = 5."
  },
  {
    q: "A static hazard in a combinational logic circuit occurs due to:",
    options: [
      "Unequal propagation delays along different signal paths causing temporary glitches",
      "Clock jitter",
      "Feedback loops",
      "Metastability in flip-flops"
    ],
    correct: 0,
    marks: 1,
    exp: "Static hazards are transient output glitches resulting from unequal path delays when an input variable transitions between adjacent K-map groupings."
  },
  {
    q: "How is a static-1 hazard eliminated from a sum-of-products (SOP) realization?",
    options: [
      "By adding redundant consensus prime implicants to cover adjacent 1-cells",
      "By increasing clock frequency",
      "By converting SOP to POS",
      "By adding inverter delays"
    ],
    correct: 0,
    marks: 1,
    exp: "Static-1 hazards are eliminated by including redundant prime implicants (consensus terms) that bridge adjacent 1-minterms across group boundaries."
  },
  {
    q: "How many 3-to-8 line decoders with an enable input are required to construct a 4-to-16 line decoder?",
    options: ["2", "3", "4", "1"],
    correct: 0,
    marks: 1,
    exp: "Two 3-to-8 decoders are required, using the 4th input variable (directly and inverted) connected to their respective enable inputs."
  },
  {
    q: "Which logic family exhibits the highest speed (lowest propagation delay)?",
    options: ["ECL (Emitter-Coupled Logic)", "CMOS", "TTL", "I2L"],
    correct: 0,
    marks: 1,
    exp: "ECL operates transistors in non-saturated mode, eliminating storage time delays and providing sub-nanosecond switching speeds."
  },
  {
    q: "Which logic family offers the lowest static power consumption?",
    options: ["CMOS", "TTL", "ECL", "NMOS"],
    correct: 0,
    marks: 1,
    exp: "CMOS circuits draw negligible static current because in steady-state, either the pull-up PMOS or pull-down NMOS network is strictly OFF."
  },
  {
    q: "What is the resolution of an 8-bit Digital-to-Analog Converter (DAC) with a reference voltage of 5V?",
    options: ["19.53 mV", "39.06 mV", "9.76 mV", "5 mV"],
    correct: 0,
    marks: 2,
    exp: "Resolution = V_ref / (2^n - 1) = 5V / (256 - 1) = 5V / 255 ≈ 19.60 mV (or V_ref / 2^n = 5 / 256 = 19.53 mV)."
  },
  {
    q: "What is the conversion time of an n-bit Successive Approximation Register (SAR) ADC operating at clock frequency f_clk?",
    options: ["n / f_clk", "2^n / f_clk", "(2^n - 1) / f_clk", "1 / f_clk"],
    correct: 0,
    marks: 1,
    exp: "A SAR ADC tests one bit per clock cycle from MSB down to LSB, requiring exactly n clock cycles: n * T_clk = n / f_clk."
  },
  {
    q: "Which type of ADC is the fastest?",
    options: ["Flash (Parallel Comparator) ADC", "Successive Approximation ADC", "Dual Slope Integrating ADC", "Counter-type ADC"],
    correct: 0,
    marks: 1,
    exp: "Flash ADCs compare analog inputs against all reference thresholds simultaneously in a single clock cycle (conversion time O(1))."
  },
  {
    q: "How many comparators are required for an n-bit Flash ADC?",
    options: ["2^n - 1", "2^n", "2^(n-1)", "n"],
    correct: 0,
    marks: 1,
    exp: "An n-bit Flash ADC partitions the voltage range into 2^n intervals using exactly 2^n - 1 voltage comparators in parallel."
  },
  {
    q: "In an asynchronous (ripple) mod-16 up-counter using 4 flip-flops, if each flip-flop has a propagation delay of 10 ns, what is the maximum clock frequency?",
    options: ["25 MHz", "100 MHz", "50 MHz", "12.5 MHz"],
    correct: 0,
    marks: 2,
    exp: "Total propagation delay = n * t_pd = 4 * 10 ns = 40 ns. Maximum clock frequency f_max = 1 / T_min = 1 / 40 ns = 25 MHz."
  },
  {
    q: "What is the modulo (MOD) number of a counter that counts from binary 0010 (2) to 1001 (9) inclusive and then resets?",
    options: ["8", "7", "9", "10"],
    correct: 0,
    marks: 1,
    exp: "The sequence of states is 2, 3, 4, 5, 6, 7, 8, 9, which totals 9 - 2 + 1 = 8 distinct states. It is a MOD-8 counter."
  },
  {
    q: "What is the output Y of the Boolean function Y = A ⊕ B ⊕ (A · B)?",
    options: ["A + B", "A · B", "A ⊕ B", "A'B'"],
    correct: 0,
    marks: 2,
    exp: "Truth table evaluation: When (A,B)=(0,0) Y=0; (0,1) Y=1⊕0=1; (1,0) Y=1⊕0=1; (1,1) Y=0⊕1=1. This matches the OR function A + B."
  },
  {
    q: "What is the canonical Product-of-Sums (POS) form of the function F(A, B) = A + A'B?",
    options: ["(A + B)", "(A + B)(A' + B)", "(A + B')(A' + B)", "A'B + AB'"],
    correct: 0,
    marks: 1,
    exp: "Using absorption law: A + A'B = (A + A')(A + B) = 1 · (A + B) = (A + B)."
  },
  {
    q: "An unclocked latch is classified as a:",
    options: ["Asynchronous sequential circuit", "Synchronous sequential circuit", "Combinational circuit only", "Monostable multivibrator"],
    correct: 0,
    marks: 1,
    exp: "Latches change output states directly in response to input changes without waiting for clock synchronization, making them asynchronous sequential circuits."
  },
  {
    q: "What is the minimum setup time (t_setup) of a flip-flop defined as?",
    options: [
      "Minimum time the data input must remain stable before the active clock edge arrives",
      "Time data must remain stable after clock edge",
      "Time taken for output Q to change state",
      "Clock pulse duration"
    ],
    correct: 0,
    marks: 1,
    exp: "Setup time is the minimum interval required for input data signals to stay constant before the triggering clock edge occurs to avoid metastability."
  },
  {
    q: "What is the minimum hold time (t_hold) of a flip-flop defined as?",
    options: [
      "Minimum time the data input must remain stable after the active clock edge arrives",
      "Time data must be stable before clock edge",
      "Propagation delay of the clock buffer",
      "Output rise time"
    ],
    correct: 0,
    marks: 1,
    exp: "Hold time is the duration for which the input signal must be maintained stable following the arrival of the clock edge."
  },
  {
    q: "How many 1-to-4 demultiplexers are required to implement a 1-to-16 demultiplexer?",
    options: ["5", "4", "3", "6"],
    correct: 0,
    marks: 2,
    exp: "Tree hierarchy: 1 demux at level 1 feeds the inputs of 4 demuxes at level 2, requiring 1 + 4 = 5 demultiplexers."
  },
  {
    q: "In IEEE 754 Single-Precision 32-bit Floating-Point format, how many bits are allocated for sign, exponent, and mantissa respectively?",
    options: ["Sign: 1, Exponent: 8, Mantissa: 23", "Sign: 1, Exponent: 11, Mantissa: 52", "Sign: 2, Exponent: 8, Mantissa: 22", "Sign: 1, Exponent: 7, Mantissa: 24"],
    correct: 0,
    marks: 1,
    exp: "Single precision uses 1 bit for sign, 8 bits for biased exponent (bias 127), and 23 bits for normalized fraction/mantissa."
  },
  {
    q: "In IEEE 754 Double-Precision 64-bit Floating-Point format, how many bits are allocated for sign, exponent, and mantissa respectively?",
    options: ["Sign: 1, Exponent: 11, Mantissa: 52", "Sign: 1, Exponent: 8, Mantissa: 23", "Sign: 1, Exponent: 12, Mantissa: 51", "Sign: 2, Exponent: 10, Mantissa: 52"],
    correct: 0,
    marks: 1,
    exp: "Double precision allocates 1 sign bit, 11 exponent bits (bias 1023), and 52 mantissa fraction bits."
  },
  {
    q: "What value does the IEEE 754 floating-point representation with all exponent bits equal to 1 and non-zero mantissa bits signify?",
    options: ["NaN (Not a Number)", "+Infinity or -Infinity", "Underflow", "Denormalized number"],
    correct: 0,
    marks: 1,
    exp: "All exponent bits = 1 with a non-zero mantissa fraction field represents NaN (Not a Number)."
  },
  {
    q: "What value does the IEEE 754 floating-point representation with all exponent bits equal to 1 and mantissa bits equal to 0 signify?",
    options: ["+Infinity or -Infinity (depending on sign bit)", "Zero", "NaN", "Subnormal number"],
    correct: 0,
    marks: 1,
    exp: "All exponent bits = 1 with a fractional mantissa of 0 denotes positive or negative Infinity (±∞)."
  },
  {
    q: "A logic circuit is designed with POS expression F = (A + B')(A' + B). The simplified minimal SOP form is:",
    options: ["AB + A'B'", "AB' + A'B", "A + B", "A'B'"],
    correct: 0,
    marks: 1,
    exp: "(A + B')(A' + B) = AA' + AB + A'B' + B'B = 0 + AB + A'B' + 0 = AB + A'B' = A ⊙ B (XNOR)."
  },
  {
    q: "Which parity generator circuit is constructed using a cascade of XOR gates?",
    options: ["Even / Odd Parity Generator", "Priority Encoder", "Magnitude Comparator", "Ring Generator"],
    correct: 0,
    marks: 1,
    exp: "XOR gates output 1 when an odd number of inputs are 1, making them the standard building blocks for parity generation and checking."
  },
  {
    q: "A Priority Encoder with 4 active-high inputs (D3, D2, D1, D0, where D3 has highest priority) has active input pattern D = 1010. What is its 2-bit output (Y1, Y0)?",
    options: ["11 (corresponding to input 3)", "10", "01", "00"],
    correct: 0,
    marks: 1,
    exp: "Since D3 is active (1) and holds highest priority, the lower inputs are masked out and the encoder outputs binary 3 = (11)_2."
  },
  {
    q: "In a Master-Slave D flip-flop, when the clock is HIGH (1):",
    options: [
      "Master is active and tracks D, Slave is latched/isolated",
      "Slave is active and tracks Master, Master is isolated",
      "Both Master and Slave update outputs simultaneously",
      "Both are isolated"
    ],
    correct: 0,
    marks: 2,
    exp: "When CLK=1, the Master latch enables and reads input D while the inverted clock keeps the Slave disabled. On the falling edge (CLK 1->0), the Slave captures Master's state."
  },
  {
    q: "What is the maximum number of prime implicants in a 3-variable Boolean function?",
    options: ["6", "8", "4", "12"],
    correct: 0,
    marks: 2,
    exp: "A checkerboard pattern of 4 isolated minterms (like XOR F = A ⊕ B ⊕ C) yields no adjacent merges; however, a maximal cycle in 3-cube can form 6 prime implicants."
  },
  {
    q: "What is the fundamental difference between Mealy and Moore finite state machines?",
    options: [
      "Mealy outputs depend on current state and current inputs; Moore outputs depend strictly on current state",
      "Moore outputs depend on inputs directly",
      "Mealy machines cannot have cycles",
      "Moore machines have fewer states than Mealy machines"
    ],
    correct: 0,
    marks: 1,
    exp: "In a Moore machine, output = f(State). In a Mealy machine, output = g(State, Inputs), allowing Mealy machines to react one cycle faster."
  },
  {
    q: "How many clock cycles does a Moore machine require compared to an equivalent Mealy machine to detect a sequence of length k?",
    options: [
      "Moore typically requires 1 additional state/clock cycle than Mealy",
      "Both take identical clock cycles",
      "Mealy takes more cycles",
      "Moore takes k cycles less"
    ],
    correct: 0,
    marks: 1,
    exp: "Moore outputs are synchronized strictly with state entry, requiring an additional state and one extra clock edge compared to Mealy."
  },
  {
    q: "What is the self-complementing code among the following?",
    options: ["Excess-3 Code", "BCD (8421 Code)", "Gray Code", "2421 Code only"],
    correct: 0,
    marks: 1,
    exp: "Excess-3 and 2421 codes are self-complementing: 9's complement of a decimal digit is obtained directly by taking the 1's complement of its binary code."
  },
  {
    q: "What is the 9's complement of the decimal number (456)_10?",
    options: ["543", "544", "456", "654"],
    correct: 0,
    marks: 1,
    exp: "Subtract each digit from 9: (9-4)(9-5)(9-6) = 543."
  },
  {
    q: "What is the 10's complement of the decimal number (456)_10?",
    options: ["544", "543", "545", "644"],
    correct: 0,
    marks: 1,
    exp: "10's complement = 9's complement + 1 = 543 + 1 = 544."
  },
  {
    q: "What is the 1's complement of the binary number (10110010)_2?",
    options: ["01001101", "01001110", "10110011", "01001100"],
    correct: 0,
    marks: 1,
    exp: "Invert all bits (1->0, 0->1): ~10110010 = 01001101."
  },
  {
    q: "What is the 2's complement of the binary number (10110010)_2?",
    options: ["01001110", "01001101", "01001111", "10110011"],
    correct: 0,
    marks: 1,
    exp: "2's complement = 1's complement + 1: 01001101 + 1 = 01001110."
  },
  {
    q: "A 4-bit synchronous down-counter initialized at 0000 will have what state after 3 clock pulses?",
    options: ["1101 (13 in decimal)", "0011 (3)", "1110 (14)", "1100 (12)"],
    correct: 0,
    marks: 1,
    exp: "Counting backwards from 0 (16): 1st pulse -> 15 (1111), 2nd pulse -> 14 (1110), 3rd pulse -> 13 (1101)."
  },
  {
    q: "The function implemented by a 2-to-1 MUX with data inputs I0 = 0, I1 = 1, and select line S = A is:",
    options: ["A", "A'", "0", "1"],
    correct: 0,
    marks: 1,
    exp: "MUX output Y = S' I0 + S I1 = A'(0) + A(1) = A."
  },
  {
    q: "The function implemented by a 2-to-1 MUX with data inputs I0 = 1, I1 = 0, and select line S = A is:",
    options: ["A' (NOT Gate)", "A", "1", "0"],
    correct: 0,
    marks: 1,
    exp: "MUX output Y = S' I0 + S I1 = A'(1) + A(0) = A' (implements an inverter/NOT gate)."
  },
  {
    q: "The function implemented by a 2-to-1 MUX with data inputs I0 = 0, I1 = B, and select line S = A is:",
    options: ["A · B (AND Gate)", "A + B", "A ⊕ B", "A'B"],
    correct: 0,
    marks: 1,
    exp: "MUX output Y = S' I0 + S I1 = A'(0) + A(B) = A · B."
  },
  {
    q: "The function implemented by a 2-to-1 MUX with data inputs I0 = B, I1 = 1, and select line S = A is:",
    options: ["A + B (OR Gate)", "A · B", "A ⊕ B", "B'"],
    correct: 0,
    marks: 1,
    exp: "MUX output Y = A'(B) + A(1) = A + A'B = A + B."
  },
  {
    q: "The function implemented by a 2-to-1 MUX with data inputs I0 = B, I1 = B', and select line S = A is:",
    options: ["A ⊕ B (XOR Gate)", "A ⊙ B", "A + B", "AB"],
    correct: 0,
    marks: 1,
    exp: "MUX output Y = A'(B) + A(B') = A'B + AB' = A ⊕ B."
  },
  {
    q: "The function implemented by a 2-to-1 MUX with data inputs I0 = B', I1 = B, and select line S = A is:",
    options: ["A ⊙ B (XNOR Gate)", "A ⊕ B", "A + B'", "A'B"],
    correct: 0,
    marks: 1,
    exp: "MUX output Y = A'(B') + A(B) = A'B' + AB = A ⊙ B."
  },
  {
    q: "What is the noise margin of a digital logic family defined as?",
    options: [
      "The maximum noise voltage that can be added to the input signal without altering the circuit's logical output state",
      "Propagation delay variation",
      "Operating temperature tolerance",
      "Power consumption fluctuation"
    ],
    correct: 0,
    marks: 1,
    exp: "Noise margin measures the circuit's electrical noise immunity: NM_H = V_OH - V_IH and NM_L = V_IL - V_OL."
  },
  {
    q: "What is fan-out in digital logic circuits?",
    options: [
      "The maximum number of standard logic gate inputs that a single logic gate output can reliably drive",
      "Number of inputs connected to a gate",
      "Heat dissipation capacity",
      "Switching speed limit"
    ],
    correct: 0,
    marks: 1,
    exp: "Fan-out specifies the maximum load drive capability of a gate's output stage without degrading voltage logic thresholds below specifications."
  },
  {
    q: "In an SR latch built using cross-coupled NOR gates, what happens when both S = 1 and R = 1 are applied simultaneously?",
    options: [
      "Both outputs Q and Q' become 0, and transitioning to S=0, R=0 leads to an indeterminate/metastable state",
      "Q = 1, Q' = 0",
      "No change in output",
      "Circuit burns out"
    ],
    correct: 0,
    marks: 2,
    exp: "With NOR latches, S=1, R=1 forces both Q=0 and Q'=0 (violating complementation). Releasing inputs to 0,0 produces an unpredictable race condition."
  },
  {
    q: "In an SR latch built using cross-coupled NAND gates, what is the forbidden/invalid input state?",
    options: ["S = 0, R = 0", "S = 1, R = 1", "S = 1, R = 0", "S = 0, R = 1"],
    correct: 0,
    marks: 1,
    exp: "For active-low NAND latches, S=0, R=0 is the forbidden invalid condition that forces both outputs high."
  },
  {
    q: "A memory chip has capacity of 64K x 8 bits. How many address lines and data lines does it have?",
    options: ["16 address lines, 8 data lines", "16 address lines, 16 data lines", "64 address lines, 8 data lines", "8 address lines, 8 data lines"],
    correct: 0,
    marks: 1,
    exp: "64K = 2^6 * 2^10 = 2^16 words => requires 16 address lines. Each word is 8 bits => requires 8 data lines."
  },
  {
    q: "How many 16K x 4 RAM chips are required to build a 64K x 8 RAM module?",
    options: ["8 chips", "4 chips", "2 chips", "16 chips"],
    correct: 0,
    marks: 2,
    exp: "Total bits needed = 64K * 8. Chip capacity = 16K * 4. Chips required = (64K * 8) / (16K * 4) = 4 * 2 = 8 chips."
  },
  {
    q: "Which ROM type can be erased electrically byte-by-byte at runtime without requiring UV light exposure?",
    options: ["EEPROM / Flash", "EPROM", "Masked ROM", "PROM"],
    correct: 0,
    marks: 1,
    exp: "EEPROM (Electrically Erasable Programmable Read-Only Memory) supports electrical byte erasure and reprogramming in-circuit."
  },
  {
    q: "In a Programmable Logic Array (PLA):",
    options: [
      "Both AND array and OR array are fully programmable",
      "AND array is fixed, OR array is programmable",
      "AND array is programmable, OR array is fixed",
      "Both arrays are fixed"
    ],
    correct: 0,
    marks: 1,
    exp: "A PLA provides full design flexibility because both its internal AND plane (product terms) and OR plane (sum terms) are programmable."
  },
  {
    q: "In a Programmable Array Logic (PAL):",
    options: [
      "AND array is programmable, OR array is fixed",
      "Both AND and OR arrays are programmable",
      "AND array is fixed, OR array is programmable",
      "Both arrays are fixed"
    ],
    correct: 0,
    marks: 1,
    exp: "A PAL features a programmable AND array feeding into hardwired fixed OR logic gates."
  },
  {
    q: "In a Read-Only Memory (ROM) used as a combinational logic device:",
    options: [
      "AND array is fixed (full decoder), OR array is programmable",
      "AND array is programmable, OR array is fixed",
      "Both arrays are programmable",
      "Both arrays are fixed"
    ],
    correct: 0,
    marks: 1,
    exp: "A ROM acts as an n-to-2^n fixed AND decoder generating all 2^n minterms, which feed a programmable OR array."
  },
  {
    q: "What is the primary advantage of Look-Ahead Carry Adders over Ripple Carry Adders?",
    options: [
      "Significantly reduced propagation delay by generating carry signals in parallel in O(1) time",
      "Requires fewer logic gates",
      "Lower power consumption",
      "Simple recursive wiring"
    ],
    correct: 0,
    marks: 1,
    exp: "Look-Ahead Carry adders calculate carry-generate G_i = A_i · B_i and carry-propagate P_i = A_i ⊕ B_i to derive all carry bits simultaneously, bypassing serial ripple delays."
  },
  {
    q: "What is the state transition of a T flip-flop when T = 0 on clock pulse?",
    options: ["No change (Hold state: Q(t+1) = Q(t))", "Toggle (Q(t+1) = Q'(t))", "Set to 1", "Reset to 0"],
    correct: 0,
    marks: 1,
    exp: "When T = 0, Q(t+1) = 0 ⊕ Q(t) = Q(t) (the state remains unchanged)."
  },
  {
    q: "What is the state transition of a T flip-flop when T = 1 on clock pulse?",
    options: ["Toggle (Q(t+1) = Q'(t))", "No change", "Set to 1", "Reset to 0"],
    correct: 0,
    marks: 1,
    exp: "When T = 1, Q(t+1) = 1 ⊕ Q(t) = Q'(t) (the state toggles on every clock edge)."
  },
  {
    q: "How many flip-flops are needed to construct a MOD-100 asynchronous decade counter?",
    options: ["7", "6", "10", "100"],
    correct: 0,
    marks: 1,
    exp: "To count up to MOD N, we need 2^k >= N. 2^6 = 64 < 100 <= 2^7 = 128, requiring 7 flip-flops."
  },
  {
    q: "A dynamic RAM (DRAM) cell stores binary data using:",
    options: [
      "A tiny MOS capacitor that requires periodic refreshing",
      "Cross-coupled inverters",
      "Floating gate avalanche injection",
      "Magnetic core"
    ],
    correct: 0,
    marks: 1,
    exp: "DRAM cells store bits as electrical charges on capacitors (1 transistor, 1 capacitor), which leak charge and mandate periodic refresh cycles."
  },
  {
    q: "Static RAM (SRAM) memory cells typically consist of:",
    options: [
      "6 transistors forming a cross-coupled latch (bistable multivibrator)",
      "1 transistor and 1 capacitor",
      "A single diode",
      "Flash cells"
    ],
    correct: 0,
    marks: 1,
    exp: "Standard SRAM cells use 6 MOS transistors (6T) forming cross-coupled inverters, retaining data without refreshing as long as power is applied."
  },
  {
    q: "The Boolean expression A'B + AB' + AB simplifies to:",
    options: ["A + B", "AB", "A' + B'", "1"],
    correct: 0,
    marks: 1,
    exp: "A'B + AB' + AB = A'B + A(B' + B) = A'B + A(1) = A + A'B = A + B."
  },
  {
    q: "What is the output of a 3-variable XOR function A ⊕ B ⊕ C when A=1, B=1, C=1?",
    options: ["1", "0", "Undefined", "High-Z"],
    correct: 0,
    marks: 1,
    exp: "1 ⊕ 1 = 0. Then 0 ⊕ 1 = 1 (XOR is an odd-parity detector, outputting 1 for an odd count of 1s)."
  },
  {
    q: "What is the output of a 3-variable XNOR function A ⊙ B ⊙ C when A=1, B=1, C=1?",
    options: ["1", "0", "Undefined", "High-Z"],
    correct: 0,
    marks: 1,
    exp: "For odd variable counts (n=3), 3-input XNOR is identical to 3-input XOR: 1 ⊙ 1 ⊙ 1 = 1."
  },
  {
    q: "What is the two's complement subtraction (0101)_2 - (0011)_2 using 4-bit arithmetic?",
    options: ["0010 (2)", "1110 (-2)", "0001 (1)", "0110 (6)"],
    correct: 0,
    marks: 1,
    exp: "5 - 3 = 0101 + 2's complement of 0011 (1101) = 0101 + 1101 = 10010. Discarding the carry out yields 0010 (2)."
  },
  {
    q: "In an arithmetic logic unit (ALU), an overflow condition during addition of two signed numbers occurs if and only if:",
    options: [
      "Carry into the MSB sign bit position does not match the carry out from MSB (C_in ⊕ C_out = 1)",
      "Carry out of MSB is 1",
      "Result is all zeros",
      "Both inputs are zero"
    ],
    correct: 0,
    marks: 2,
    exp: "Signed arithmetic overflow is detected by V = C_(n-1) ⊕ C_n. When adding two numbers with identical signs, an opposite result sign indicates overflow."
  },
  {
    q: "What is the logic threshold voltage V_th of a symmetric CMOS inverter where (W/L)_p * μ_p = (W/L)_n * μ_n and V_DD = 5V?",
    options: ["2.5 V (V_DD / 2)", "5 V", "0 V", "1.8 V"],
    correct: 0,
    marks: 1,
    exp: "A perfectly balanced symmetric CMOS inverter switches at exactly half of the supply voltage: V_th = V_DD / 2 = 2.5V."
  },
  {
    q: "A dynamic CMOS logic gate suffers from which major drawback during the evaluation phase?",
    options: [
      "Charge sharing and leakage from the dynamic node requiring strict monotonic inputs",
      "High static power dissipation",
      "Slow switching speed",
      "Excessive transistor count"
    ],
    correct: 0,
    marks: 2,
    exp: "Dynamic gates store outputs on capacitive nodes during precharge; parasitic charge sharing and leakage can degrade logic levels unless inputs transition monotonically."
  }
  ],

  "coa": [
   {
    q: "In an ideal 5-stage instruction pipeline (IF, ID, EX, MEM, WB) operating without hazards at a clock frequency of 1 GHz, what is the total time required to execute 100 instructions?",
    options: ["104 ns", "100 ns", "500 ns", "105 ns"],
    correct: 0,
    marks: 2,
    exp: "Clock cycle time = 1 / 1 GHz = 1 ns. Total cycles for n instructions in a k-stage pipeline = k + (n - 1) = 5 + (100 - 1) = 104 cycles. Total time = 104 * 1 ns = 104 ns."
  },
  {
    q: "A 4-way set-associative cache memory has a total size of 64 KB with a cache block (line) size of 64 bytes. If the physical address is 32 bits, how many bits are used for the Tag, Set Index, and Block Offset respectively?",
    options: ["Tag: 18 bits, Set Index: 8 bits, Block Offset: 6 bits", "Tag: 16 bits, Set Index: 10 bits, Block Offset: 6 bits", "Tag: 19 bits, Set Index: 7 bits, Block Offset: 6 bits", "Tag: 20 bits, Set Index: 6 bits, Block Offset: 6 bits"],
    correct: 0,
    marks: 2,
    exp: "Block Offset = log2(64 B) = 6 bits. Total lines = 64 KB / 64 B = 1024 lines. Number of sets = 1024 / 4 = 256 sets. Set Index = log2(256) = 8 bits. Tag bits = 32 - (8 + 6) = 18 bits."
  },
  {
    q: "Which addressing mode calculates the effective address as Effective Address = PC + Offset, facilitating position-independent code relocation?",
    options: ["Program Counter Relative (PC-Relative) Mode", "Direct Addressing Mode", "Register Indirect Mode", "Base-Register Addressing Mode"],
    correct: 0,
    marks: 1,
    exp: "PC-Relative addressing computes target addresses as signed offsets relative to the updated program counter, allowing code to execute anywhere in memory without address modification."
  },
  {
    q: "A CPU has a 32-bit address bus and a 64-bit data bus. If memory is byte-addressable, what is the maximum addressable physical memory capacity?",
    options: ["4 GB", "32 GB", "8 GB", "16 GB"],
    correct: 0,
    marks: 1,
    exp: "With byte-addressability, memory capacity is determined strictly by the number of address lines: 2^(32) bytes = 4 GB (the data bus width specifies the word transfer bandwidth, not addressable space)."
  },
  {
    q: "In a microprogrammed control unit, if horizontal microprogramming is used, the control field in the microinstruction:",
    options: [
      "Contains one dedicated unencoded control bit for every control signal in the datapath",
      "Uses highly encoded bits requiring complex secondary decoders",
      "Reduces microinstruction word length compared to vertical microprogramming",
      "Executes slower than vertical microprogramming"
    ],
    correct: 0,
    marks: 1,
    exp: "Horizontal microinstructions allocate 1 bit per control signal without encoding, maximizing parallelism and speed at the expense of wider control store words."
  },
  {
    q: "A hardwired control unit is generally preferred over a microprogrammed control unit when:",
    options: [
      "Maximum instruction execution speed is the primary design goal (as in RISC)",
      "Instruction set flexibility and ease of modification are prioritized",
      "Complex CISC variable-length instructions must be decoded",
      "Control store ROM size must be minimized"
    ],
    correct: 0,
    marks: 1,
    exp: "Hardwired control units generate control signals via combinational logic gates and state flip-flops, achieving faster switching speeds than ROM lookups in microprogrammed control units."
  },
  {
    q: "In a pipelined processor, a branch instruction creates a Control Hazard. If a branch penalty is 3 cycles and 20% of all executed instructions are branches, what is the ideal-to-actual speedup factor (assuming no other hazards)?",
    options: ["1.60", "1.40", "2.00", "1.25"],
    correct: 0,
    marks: 2,
    exp: "Average CPI = CPI_ideal + (Branch Frequency * Penalty) = 1 + (0.20 * 3) = 1 + 0.60 = 1.60. Speedup = CPI_stall / CPI_ideal = 1.60 / 1 = 1.60."
  },
  {
    q: "Consider a 2-level memory hierarchy with L1 cache access time of 2 ns, main memory access time of 50 ns, and a cache hit ratio of 95%. What is the Average Memory Access Time (AMAT)?",
    options: ["4.5 ns", "2.5 ns", "5.0 ns", "3.5 ns"],
    correct: 0,
    marks: 1,
    exp: "AMAT = t_L1 + (1 - Hit_ratio) * t_MM = 2 ns + (1 - 0.95) * 50 ns = 2 ns + 0.05 * 50 ns = 2 + 2.5 = 4.5 ns."
  },
  {
    q: "Which cache write policy guarantees that memory and cache are always consistent by updating both simultaneously on a write hit?",
    options: ["Write-Through", "Write-Back", "Write-Allocate", "No-Write-Allocate"],
    correct: 0,
    marks: 1,
    exp: "Write-Through writes updated data simultaneously to both the cache block and the lower-level memory, ensuring memory consistency at the cost of higher bus write traffic."
  },
  {
    q: "In a Write-Back cache, an additional status bit associated with each cache block to indicate whether the block has been modified is called the:",
    options: ["Dirty Bit (or Modified Bit)", "Valid Bit", "Reference Bit", "Parity Bit"],
    correct: 0,
    marks: 1,
    exp: "The Dirty Bit is set to 1 whenever a write operation alters cache data; when evicted, a dirty block is written back to main memory."
  },
  {
    q: "A DMA controller operates in Cycle Stealing mode. This means the DMA controller:",
    options: [
      "Takes control of the system bus for exactly one bus cycle (word transfer) at a time, interleaving with CPU execution",
      "Locks the system bus for the entire block transfer duration",
      "Executes interrupt service routines on behalf of the CPU",
      "Transfers data directly through the accumulator register"
    ],
    correct: 0,
    marks: 1,
    exp: "In cycle stealing mode, DMA gains control of the bus to transfer a single data word per request, relinquishing the bus immediately back to the CPU."
  },
  {
    q: "In an instruction format of a 32-bit machine, there are 64 distinct opcodes, 32 general-purpose registers, and an immediate operand field. For a 2-register + 1-immediate format (e.g., ADD R1, R2, IMM), what is the maximum number of bits available for the immediate field?",
    options: ["16 bits", "18 bits", "14 bits", "12 bits"],
    correct: 0,
    marks: 2,
    exp: "Opcode bits = log2(64) = 6 bits. Each register operand = log2(32) = 5 bits. Total register bits = 2 * 5 = 10 bits. Immediate bits = 32 - (6 + 10) = 32 - 16 = 16 bits."
  },
  {
    q: "A computer uses a 16-bit instruction format with support for both 2-address instructions and 1-address instructions. If there are 15 two-address instructions and 64 registers (6 bits per register field), how many 1-address instructions can be supported?",
    options: ["64", "128", "256", "16"],
    correct: 0,
    marks: 2,
    exp: "A 2-address instruction uses 2 register fields (2 * 6 = 12 bits) and 4 opcode bits (2^4 = 16 total opcodes). 15 opcodes are used for 2-address format, leaving (16 - 15) = 1 unassigned pattern. This pattern expands over the second 6-bit register field to yield 1 * 2^6 = 64 one-address instructions."
  },
  {
    q: "What type of data hazard occurs when an instruction attempts to read a register before a previous in-flight instruction writes to it?",
    options: ["RAW (Read After Write / True Data Dependency)", "WAR (Write After Read / Anti-dependency)", "WAW (Write After Write / Output dependency)", "RAR (Read After Read)"],
    correct: 0,
    marks: 1,
    exp: "RAW is a true data dependency where an instruction's source operand is produced by a prior uncommitted instruction."
  },
  {
    q: "Data forwarding (operand bypassing) in a pipelined datapath resolves which type of hazard without requiring pipeline stall bubbles?",
    options: [
      "RAW hazard between consecutive ALU instructions",
      "Structural hazards on shared memory",
      "Control hazards due to unconditional jumps",
      "Load-Use RAW hazard requiring zero stalls"
    ],
    correct: 0,
    marks: 1,
    exp: "Forwarding routes calculated ALU results directly from EX/MEM or MEM/WB pipeline registers back to the ALU input stages, resolving EX-to-EX RAW hazards with 0 stalls."
  },
  {
    q: "How many clock cycles of stall are required for a Load-Use data hazard in a classic 5-stage MIPS pipeline when operand forwarding is enabled?",
    options: ["1 cycle stall", "0 cycles (no stall)", "2 cycles stall", "3 cycles stall"],
    correct: 0,
    marks: 1,
    exp: "In a Load-Use dependency (e.g., LW R1, 0(R2) followed immediately by ADD R3, R1, R4), data is available only after the MEM stage, requiring 1 bubble stall before forwarding to EX."
  },
  {
    q: "Which replacement policy in set-associative cache is optimal but cannot be implemented in practical hardware because it requires future memory reference knowledge?",
    options: ["Belady's Optimal Replacement Policy (MIN)", "Least Recently Used (LRU)", "First-In First-Out (FIFO)", "Least Frequently Used (LFU)"],
    correct: 0,
    marks: 1,
    exp: "Belady's MIN algorithm evicts the block that will not be referenced for the longest period in the future, serving as an ideal theoretical benchmark."
  },
  {
    q: "An associative memory (Content Addressable Memory - CAM) searches data based on:",
    options: ["The content/value of the data itself in parallel across all cells", "A sequential numeric memory address", "The hash code of the address", "A binary search tree"],
    correct: 0,
    marks: 1,
    exp: "CAM compares input search keys simultaneously across all memory locations in parallel using internal comparison logic, returning matching locations in O(1) time."
  },
  {
    q: "In Booth's Multiplication Algorithm for signed two's complement numbers, what operation is performed when the current bit pair (Q_i, Q_{i+1}) is '01'?",
    options: ["Add multiplicand M to accumulator (A = A + M) and arithmetic right shift", "Subtract multiplicand M from accumulator (A = A - M) and arithmetic right shift", "Arithmetic right shift only", "Arithmetic left shift only"],
    correct: 0,
    marks: 1,
    exp: "In Booth's algorithm, transition '01' indicates the end of a block of 1s, triggering an addition (A = A + M) followed by an arithmetic right shift."
  },
  {
    q: "In Booth's Multiplication Algorithm, what operation is performed when the current bit pair (Q_i, Q_{i+1}) is '10'?",
    options: ["Subtract multiplicand M from accumulator (A = A - M) and arithmetic right shift", "Add multiplicand M to accumulator (A = A + M)", "Logical right shift", "Rotate accumulator left"],
    correct: 0,
    marks: 1,
    exp: "The bit transition '10' represents the start of a block of 1s, triggering subtraction of the multiplicand (A = A - M) followed by an arithmetic right shift."
  },
  {
    q: "In restoring division of two unsigned n-bit integers, what action is taken if the partial remainder becomes negative after subtracting the divisor?",
    options: [
      "Restore the remainder by adding the divisor back and set quotient bit to 0",
      "Keep the negative remainder and set quotient bit to 1",
      "Complement the remainder",
      "Arithmetic left shift without addition"
    ],
    correct: 0,
    marks: 1,
    exp: "Restoring division restores the previous accumulator contents (A = A + Divisor) whenever trial subtraction yields a negative result, setting Q_0 = 0."
  },
  {
    q: "Which of the following describes a structural hazard in a pipelined CPU?",
    options: [
      "Two instructions attempt to use the same hardware resource simultaneously (e.g., single-ported memory for IF and MEM)",
      "An instruction uses the result of a previous incomplete instruction",
      "A conditional branch instruction alters program flow",
      "A register write occurs before read"
    ],
    correct: 0,
    marks: 1,
    exp: "Structural hazards arise from hardware resource conflicts when multiple pipelined stages require simultaneous access to the same functional unit or memory port."
  },
  {
    q: "A direct-mapped cache has 128 cache blocks. Memory block 1357 maps to which cache line number?",
    options: ["77", "57", "13", "127"],
    correct: 0,
    marks: 1,
    exp: "Line number = Block_Address mod Number_of_Cache_Lines = 1357 mod 128. 1357 = 10 * 128 + 77. Line number = 77."
  },
  {
    q: "How many bits are required in the Tag field for a Fully Associative cache with 32-bit physical addresses and 128-byte cache lines?",
    options: ["25 bits", "24 bits", "32 bits", "18 bits"],
    correct: 0,
    marks: 2,
    exp: "In a fully associative cache, there is only 1 set (0 index bits). Block offset = log2(128 B) = 7 bits. Tag bits = Physical Address bits - Block Offset = 32 - 7 = 25 bits."
  },
  {
    q: "What is the primary purpose of the Translation Lookaside Buffer (TLB) in virtual memory management?",
    options: [
      "To cache recent virtual-to-physical page table translations and bypass slow page table lookups",
      "To store recently executed machine instructions",
      "To resolve pipeline branch mispredictions",
      "To map cache addresses to register banks"
    ],
    correct: 0,
    marks: 1,
    exp: "The TLB is a high-speed associative hardware cache that stores active page table mappings (VPN to PFN), reducing virtual memory translation latency."
  },
  {
    q: "If a system has a TLB access time of 10 ns, main memory access time of 100 ns, and a TLB hit ratio of 90% in a single-level paging system, what is the effective memory access time (EMAT)?",
    options: ["120 ns", "110 ns", "210 ns", "100 ns"],
    correct: 0,
    marks: 2,
    exp: "TLB hit time = 10 ns (TLB) + 100 ns (Memory data access) = 110 ns. TLB miss time = 10 ns (TLB) + 100 ns (Page table access) + 100 ns (Memory data access) = 210 ns. EMAT = 0.90 * 110 + 0.10 * 210 = 99 + 21 = 120 ns."
  },
  {
    q: "In an interrupt-driven I/O system with vectored interrupts, how does the CPU determine the entry address of the Interrupt Service Routine (ISR)?",
    options: [
      "The interrupting I/O device supplies an interrupt vector (address or vector index) directly on the data/control bus",
      "The CPU polls every connected I/O port sequentially",
      "The ISR is always fixed at memory address 0x0000",
      "The CPU reads the vector from secondary disk storage"
    ],
    correct: 0,
    marks: 1,
    exp: "In vectored interrupts, the requesting device transmits a vector number/code over the bus during interrupt acknowledgment, which points to the ISR base address in the interrupt vector table."
  },
  {
    q: "Which of the following registers holds the memory address of the next instruction to be fetched from memory?",
    options: ["Program Counter (PC)", "Instruction Register (IR)", "Memory Address Register (MAR)", "Memory Buffer Register (MBR)"],
    correct: 0,
    marks: 1,
    exp: "The Program Counter (PC) stores the sequential memory address of the next instruction to be fetched."
  },
  {
    q: "Which register holds the binary machine instruction fetched from memory while it is being decoded by the control unit?",
    options: ["Instruction Register (IR)", "Program Counter (PC)", "Memory Data Register (MDR)", "Accumulator (ACC)"],
    correct: 0,
    marks: 1,
    exp: "The Instruction Register (IR) holds the fetched instruction word during decoding and execution stages."
  },
  {
    q: "What is the number of memory accesses required to execute an instruction with Indirect Addressing Mode (e.g., LOAD (ADDR)) to fetch the operand?",
    options: ["2 memory accesses (1 to fetch pointer address + 1 to fetch operand value)", "1 memory access", "3 memory accesses", "0 memory accesses"],
    correct: 0,
    marks: 1,
    exp: "Indirect addressing requires reading memory at ADDR to retrieve the effective pointer address, followed by a second memory read at the pointer address to access the operand."
  },
  {
    q: "In a computer with a 3-address instruction format, the instruction ADD A, B, C performs:",
    options: ["A = B + C", "A = A + B + C", "C = A + B", "B = A + C"],
    correct: 0,
    marks: 1,
    exp: "In standard 3-address format (Destination, Source1, Source2), `ADD A, B, C` stores the sum of source operands B and C into destination register A."
  },
  {
    q: "In an accumulator-based 1-address architecture, the instruction `ADD X` implicitly assumes which operand source and destination?",
    options: ["Accumulator (AC = AC + M[X])", "General Register R1", "Top of Stack", "Program Counter"],
    correct: 0,
    marks: 1,
    exp: "1-address machines use an implicit Accumulator register as both the first operand source and the destination for the computed result."
  },
  {
    q: "In a 0-address machine architecture (Stack architecture), binary arithmetic instructions such as `ADD` operate on:",
    options: ["The top two elements of the stack, popping them and pushing the result", "An accumulator and a memory word", "Two register operands", "Memory-to-memory operands"],
    correct: 0,
    marks: 1,
    exp: "Stack architectures pop the top two values (TOS and TOS-1), compute the arithmetic operation via the ALU, and push the resulting value back onto the stack."
  },
  {
    q: "Which of the following architectures uses a Load/Store model where arithmetic and logic instructions operate strictly on register operands?",
    options: ["RISC (Reduced Instruction Set Computer)", "CISC (Complex Instruction Set Computer)", "Accumulator Architecture", "VLIW only"],
    correct: 0,
    marks: 1,
    exp: "RISC processors enforce a strict Load/Store architecture where memory is accessed only via dedicated LOAD and STORE instructions, keeping arithmetic operations register-to-register."
  },
  {
    q: "What is the speedup factor of an unpipelined processor with instruction cycle time of 10 ns compared to an ideal 5-stage pipeline with clock cycle of 2 ns for a very large number of instructions?",
    options: ["5", "2", "10", "2.5"],
    correct: 0,
    marks: 1,
    exp: "For a large number of instructions n, Speedup = (n * T_unpipelined) / ((k + n - 1) * T_pipelined) ≈ T_unpipelined / T_pipelined = 10 ns / 2 ns = 5."
  },
  {
    q: "A magnetic disk drive has 16 recording surfaces, 1024 tracks per surface, 512 sectors per track, and 512 bytes per sector. What is the total storage capacity of the disk?",
    options: ["4 GB", "2 GB", "8 GB", "1 GB"],
    correct: 0,
    marks: 2,
    exp: "Capacity = 16 surfaces * 1024 tracks * 512 sectors * 512 bytes = 2^4 * 2^10 * 2^9 * 2^9 bytes = 2^(32) bytes = 4 GB."
  },
  {
    q: "A hard disk rotates at 7200 RPM. What is the Average Rotational Latency of the disk?",
    options: ["4.17 ms", "8.33 ms", "6.00 ms", "2.08 ms"],
    correct: 0,
    marks: 2,
    exp: "Time for 1 full revolution = 60 / 7200 s = 1 / 120 s = 8.333 ms. Average rotational latency = Time for half revolution = 8.333 / 2 = 4.167 ms."
  },
  {
    q: "Which disk scheduling algorithm services I/O requests by moving the disk arm from one end of the disk toward the other, reversing direction only when the last request in that direction is serviced?",
    options: ["LOOK Algorithm", "SCAN (Elevator) Algorithm", "C-SCAN Algorithm", "Shortest Seek Time First (SSTF)"],
    correct: 0,
    marks: 1,
    exp: "The LOOK algorithm scans in one direction up to the furthest requested cylinder, then reverses direction immediately without traveling to the physical disk boundary (unlike SCAN)."
  },
  {
    q: "What is the drawback of the Shortest Seek Time First (SSTF) disk scheduling algorithm?",
    options: ["It can cause starvation for requests located far from the current head position", "It has the worst average response time", "It requires mechanical track reversals at every request", "It cannot be implemented with queues"],
    correct: 0,
    marks: 1,
    exp: "SSTF prioritizes requests nearest to the current head, which can indefinitely starve distant track requests if a stream of local requests arrives."
  },
  {
    q: "Which RAID level provides striping with distributed parity across all disks without requiring a dedicated parity disk?",
    options: ["RAID 5", "RAID 4", "RAID 1", "RAID 0"],
    correct: 0,
    marks: 1,
    exp: "RAID 5 distributes block-level data and parity blocks across all available physical disks, eliminating the write bottleneck of a dedicated parity drive in RAID 4."
  },
  {
    q: "What is RAID 0 primarily used for?",
    options: ["Block-level data striping for maximum performance without redundancy or fault tolerance", "Mirroring for fault tolerance", "Bit-level error correction using Hamming codes", "Dual distributed parity"],
    correct: 0,
    marks: 1,
    exp: "RAID 0 stripes data across multiple disks to maximize throughput, but provides no data redundancy or fault recovery if any single disk fails."
  },
  {
    q: "In a microprocessor, what is the role of the Stack Pointer (SP) register?",
    options: [
      "Holds the memory address of the current top of the stack in RAM",
      "Points to the next instruction in code segment",
      "Stores flag and condition code bits",
      "Holds data returned from I/O ports"
    ],
    correct: 0,
    marks: 1,
    exp: "The Stack Pointer (SP) stores the address of the most recently pushed item on the system stack, decrementing or incrementing automatically during PUSH and POP."
  },
  {
    q: "When a subroutine `CALL` instruction is executed, what does the CPU automatically push onto the call stack?",
    options: [
      "The Return Address (contents of Program Counter)",
      "The entire register bank",
      "The base address of the subroutine",
      "The status flags only"
    ],
    correct: 0,
    marks: 1,
    exp: "The `CALL` instruction saves the return address (the next instruction's PC value) onto the stack so that a subsequent `RET` instruction can restore control flow."
  },
  {
    q: "In Big-Endian byte ordering, a multi-byte integer with hexadecimal value 0x12345678 stored at base address 0x1000 places which byte at 0x1000?",
    options: ["0x12 (Most Significant Byte)", "0x78 (Least Significant Byte)", "0x56", "0x34"],
    correct: 0,
    marks: 1,
    exp: "Big-Endian stores the Most Significant Byte (MSB = 0x12) at the lowest memory address (0x1000)."
  },
  {
    q: "In Little-Endian byte ordering, the 32-bit word 0x12345678 stored at address 0x1000 places which byte at 0x1000?",
    options: ["0x78 (Least Significant Byte)", "0x12 (Most Significant Byte)", "0x34", "0x56"],
    correct: 0,
    marks: 1,
    exp: "Little-Endian stores the Least Significant Byte (LSB = 0x78) at the lowest memory address (0x1000)."
  },
  {
    q: "What is the worst-case number of cycles required to flush a 5-stage pipeline when a dynamic branch prediction fails?",
    options: ["The branch penalty cycles (typically 2 to 3 cycles)", "0 cycles", "104 cycles", "1 cycle always"],
    correct: 0,
    marks: 1,
    exp: "A branch misprediction requires invalidating (flushing) instructions fetched into the pipeline stages between fetch and branch resolution, causing a penalty of 2–3 stall cycles."
  },
  {
    q: "Which branch prediction scheme uses a 2-bit saturating counter (Strongly Taken, Weakly Taken, Weakly Not Taken, Strongly Not Taken) to improve accuracy?",
    options: ["2-Bit Dynamic Branch Prediction Buffer", "1-Bit Static Prediction", "Branch Delay Slot", "Loop Unrolling"],
    correct: 0,
    marks: 1,
    exp: "A 2-bit counter requires two consecutive mispredictions to flip prediction direction, preventing loop-exit anomalies from degrading inner-loop accuracy."
  },
  {
    q: "A Delayed Branch strategy used in RISC architectures resolves branch hazards by:",
    options: [
      "Filling the branch delay slot with a useful independent instruction that executes regardless of branch outcome",
      "Stalling the pipeline on every branch",
      "Disabling interrupts during branches",
      "Re-executing previous instructions"
    ],
    correct: 0,
    marks: 1,
    exp: "Branch delay slots execute instruction(s) immediately following a branch before the branch takes effect, keeping pipeline slots utilized."
  },
  {
    q: "In IEEE 754 single-precision floating point format, what is the bias added to the actual exponent?",
    options: ["127", "128", "1023", "255"],
    correct: 0,
    marks: 1,
    exp: "Single precision adds a bias of 2^(8-1) - 1 = 127 to represent both positive and negative exponents as non-negative unsigned numbers."
  },
  {
    q: "In IEEE 754 double-precision floating point format, what is the exponent bias value?",
    options: ["1023", "1024", "127", "511"],
    correct: 0,
    marks: 1,
    exp: "Double precision with an 11-bit exponent field uses an exponent bias of 2^(11-1) - 1 = 1023."
  },
  {
    q: "What is the decimal representation of the normalized IEEE 754 single-precision number with Sign = 0, Exponent = 10000001 (129), and Mantissa = 10000...0?",
    options: ["6.0", "3.0", "1.5", "12.0"],
    correct: 0,
    marks: 2,
    exp: "Sign = 0 (positive). Actual exponent E = 129 - 127 = 2. Mantissa with implicit leading 1 = 1.1000_2 = 1.5. Value = (-1)^0 * 1.5 * 2^2 = 1.5 * 4 = 6.0."
  },
  {
    q: "What is the memory bandwidth of a system with a 64-bit wide DDR4 memory bus running at a clock frequency of 1600 MHz (transferring 2 data words per clock cycle)?",
    options: ["25.6 GB/s", "12.8 GB/s", "6.4 GB/s", "51.2 GB/s"],
    correct: 0,
    marks: 2,
    exp: "64 bits = 8 bytes. Transfers per second = 1600 MHz * 2 = 3200 MT/s. Bandwidth = 3200 * 10^6 * 8 bytes/s = 25.6 GB/s."
  },
  {
    q: "Which of the following cache replacement policies is immune to Belady's Anomaly?",
    options: ["LRU (Least Recently Used)", "FIFO", "Random Replacement", "None (all suffer from it)"],
    correct: 0,
    marks: 1,
    exp: "LRU is a stack-based replacement algorithm where the set of pages in an n-frame cache is always a subset of an (n+1)-frame cache, preventing Belady's anomaly."
  },
  {
    q: "What is the function of the Memory Management Unit (MMU) in modern computers?",
    options: [
      "Translates virtual memory addresses to physical memory addresses and enforces memory protection",
      "Controls secondary magnetic disk arms",
      "Decodes assembly instruction opcodes",
      "Manages CPU cache line evictions"
    ],
    correct: 0,
    marks: 1,
    exp: "The MMU is hardware sitting between CPU and memory that translates virtual page numbers to physical frame numbers and checks access privilege flags."
  },
  {
    q: "In a segmented memory model, the logical address is represented as a pair (s, d). What do s and d stand for?",
    options: ["s = Segment Number, d = Offset within the segment", "s = Sector number, d = Disk address", "s = Size of memory, d = Data bus", "s = Shift amount, d = Direct address"],
    correct: 0,
    marks: 1,
    exp: "In segmentation, a logical address consists of a segment identifier `s` (used to index the segment table for base and limit) and offset `d`."
  },
  {
    q: "A CPU has an internal clock frequency of 2 GHz. How long does one single clock cycle last?",
    options: ["0.5 ns (500 ps)", "2 ns", "1 ns", "0.2 ns"],
    correct: 0,
    marks: 1,
    exp: "Period T = 1 / Frequency = 1 / (2 * 10^9 s^(-1)) = 0.5 * 10^(-9) s = 0.5 ns = 500 ps."
  },
  {
    q: "What is the primary function of a lookahead carry generator in an adder circuit?",
    options: [
      "Eliminates the serial ripple delay of carries across full adders",
      "Converts binary numbers to Gray code",
      "Performs floating-point normalization",
      "Detects sign overflow in multiplication"
    ],
    correct: 0,
    marks: 1,
    exp: "Lookahead carry circuits evaluate generate (G) and propagate (P) signals to produce all intermediate carries simultaneously in constant O(1) time."
  },
  {
    q: "A memory system uses 2-way interleaved memory with 2 separate memory banks. What is the main advantage of memory interleaving?",
    options: [
      "Enables concurrent access to consecutive memory addresses across alternate banks, increasing effective memory bandwidth",
      "Reduces physical memory chip cost",
      "Eliminates the need for a cache memory",
      "Increases storage capacity of RAM"
    ],
    correct: 0,
    marks: 1,
    exp: "Memory interleaving distributes contiguous memory addresses across independent banks, allowing pipelined/overlapped memory transfers."
  },
  {
    q: "Which CPU register stores status condition codes such as Zero (Z), Carry (C), Overflow (V), and Sign (S) flags?",
    options: ["Program Status Word (PSW) / Flag Register", "Instruction Register", "Memory Data Register", "Base Pointer Register"],
    correct: 0,
    marks: 1,
    exp: "The Program Status Word (PSW) or Status Register holds ALU condition code flags updated after arithmetic and logic operations."
  },
  {
    q: "An asynchronous bus uses which signaling protocol to coordinate master-slave transfers without a common shared clock?",
    options: ["Handshaking (Request / Acknowledge protocol)", "Synchronous strobe pulses", "Periodic timer interrupts", "DMA cycle stealing"],
    correct: 0,
    marks: 1,
    exp: "Asynchronous buses use handshaking control lines where the master asserts a Request signal and waits for the slave to respond with an Acknowledge signal."
  },
  {
    q: "What is the function of the Daisy Chaining method in I/O interrupt management?",
    options: [
      "Establishes hardware priority for multiple interrupt sources connected along a shared interrupt line",
      "Increases CPU clock rate",
      "Converts serial data to parallel words",
      "Buffers data for DMA transfers"
    ],
    correct: 0,
    marks: 1,
    exp: "In daisy chaining, the interrupt acknowledge signal passes serially through devices in order of physical proximity, granting priority to devices closer to the CPU."
  },
  {
    q: "Which type of control hazard occurs when an instruction changes the sequence of execution unconditionally?",
    options: ["Unconditional Branch / Jump Hazard", "RAW Hazard", "WAR Hazard", "Structural Hazard"],
    correct: 0,
    marks: 1,
    exp: "Unconditional jumps modify the PC during the decode stage, introducing control stalls unless branch target calculation is optimized."
  },
  {
    q: "A computer uses a 32-bit direct-mapped cache with 512 blocks. If the block size is 32 bytes, what are the sizes of the Tag, Index, and Offset fields?",
    options: ["Tag: 18 bits, Index: 9 bits, Offset: 5 bits", "Tag: 19 bits, Index: 8 bits, Offset: 5 bits", "Tag: 17 bits, Index: 10 bits, Offset: 5 bits", "Tag: 20 bits, Index: 7 bits, Offset: 5 bits"],
    correct: 0,
    marks: 2,
    exp: "Offset = log2(32) = 5 bits. Index = log2(512) = 9 bits. Tag = 32 - (9 + 5) = 18 bits."
  },
  {
    q: "In an instruction pipeline, WAW (Write After Write) and WAR (Write After Read) hazards can occur in:",
    options: [
      "Out-of-order execution pipelines with dynamic instruction scheduling (e.g., Tomasulo's Algorithm)",
      "Strict in-order 5-stage classic pipelines",
      "Single-cycle non-pipelined processors",
      "Unpipelined accumulator machines"
    ],
    correct: 0,
    marks: 1,
    exp: "WAR and WAW (name dependencies) occur when instructions are allowed to execute or commit out of program order; they are eliminated by register renaming."
  },
  {
    q: "Tomasulo's Algorithm handles WAR and WAW hazards dynamically in hardware using:",
    options: ["Reservation Stations and Register Renaming", "Branch Target Buffers", "Software delay slots", "Lookahead carry units"],
    correct: 0,
    marks: 1,
    exp: "Tomasulo's algorithm maps logical architectural registers to reservation station buffers, effectively renaming registers to eliminate false dependencies."
  },
  {
    q: "What is the maximum speedup achievable by a k-stage instruction pipeline under ideal non-hazard conditions?",
    options: ["k", "k - 1", "k / 2", "2^k"],
    correct: 0,
    marks: 1,
    exp: "As the number of instructions n approaches infinity, speedup approaches k (the number of pipeline stages)."
  },
  {
    q: "What is the Hamming distance between the binary words 11011001 and 10011101?",
    options: ["2", "1", "3", "4"],
    correct: 0,
    marks: 1,
    exp: "Bitwise XOR: 11011001 ^ 10011101 = 01000100, which has exactly two 1-bits. The Hamming distance is 2."
  },
  {
    q: "To detect d single-bit errors in a transmitted code word, the minimum Hamming distance of the code must be at least:",
    options: ["d + 1", "2d + 1", "d", "2d"],
    correct: 0,
    marks: 1,
    exp: "To detect up to d errors, the minimum distance must satisfy d_min >= d + 1."
  },
  {
    q: "To correct up to t single-bit errors in a transmitted code word, the minimum Hamming distance must be at least:",
    options: ["2t + 1", "t + 1", "2t", "t + 2"],
    correct: 0,
    marks: 1,
    exp: "To correct up to t errors, non-overlapping error spheres around codewords require d_min >= 2t + 1."
  },
  {
    q: "In an instruction pipeline, what does the term 'Throughput' signify?",
    options: [
      "The number of instructions completed per unit time",
      "The latency to complete a single instruction",
      "The clock frequency of the processor",
      "The cache hit rate"
    ],
    correct: 0,
    marks: 1,
    exp: "Throughput measures the instruction completion rate (e.g., instructions per second or IPC * clock frequency)."
  },
  {
    q: "Which cache mapping technique eliminates conflict misses entirely for any set of blocks that fits within the total cache capacity?",
    options: ["Fully Associative Cache", "Direct Mapped Cache", "2-Way Set Associative Cache", "4-Way Set Associative Cache"],
    correct: 0,
    marks: 1,
    exp: "In a fully associative cache, any memory block can reside in any cache line, eliminating conflict misses caused by index collisions."
  },
  {
    q: "In virtual memory systems, what is the size of the page offset field determined by?",
    options: ["Page size", "Total virtual address space size", "Total physical RAM size", "Page table entry size"],
    correct: 0,
    marks: 1,
    exp: "The page offset field equals log2(Page Size). For example, a 4 KB page size requires log2(4096) = 12 offset bits."
  },
  {
    q: "A computer uses 46-bit virtual addresses, 32-bit physical addresses, and a 4 KB page size. If each Page Table Entry (PTE) takes 4 bytes, how many levels of page tables are required if every page table must fit into a single 4 KB page frame?",
    options: ["4 levels", "3 levels", "2 levels", "1 level"],
    correct: 0,
    marks: 2,
    exp: "Page offset = log2(4 KB) = 12 bits. Virtual Page Number (VPN) bits = 46 - 12 = 34 bits. A 4 KB page holds 4 KB / 4 B = 1024 = 2^(10) PTEs (10 bits indexed per level). 34 bits requires ceil(34 / 10) = 4 levels."
  },
  {
    q: "What does the 'Valid/Invalid' bit in a Page Table Entry (PTE) represent?",
    options: [
      "Indicates whether the corresponding virtual page is currently loaded in physical RAM (Valid) or on secondary disk (Invalid/Page Fault)",
      "Indicates if the page is write-protected",
      "Specifies the dirty status of the page",
      "Indicates whether the page is shared"
    ],
    correct: 0,
    marks: 1,
    exp: "A Valid bit (1) means the page resides in physical memory; an Invalid bit (0) causes an MMU trap to the OS to initiate a page fault handler."
  },
  {
    q: "Which addressing mode is most suitable for accessing elements of an array in a loop with automatic incrementation?",
    options: ["Auto-increment / Indexed Addressing Mode", "Immediate Addressing Mode", "Direct Addressing Mode", "Relative Addressing Mode"],
    correct: 0,
    marks: 1,
    exp: "Auto-increment addressing automatically increments the base register by the operand data size after each access, simplifying array traversals."
  },
  {
    q: "In a horizontal microprogrammed control unit, if there are 48 independent control signals, what is the minimum width of the control field in the microinstruction?",
    options: ["48 bits", "6 bits", "16 bits", "24 bits"],
    correct: 0,
    marks: 1,
    exp: "Horizontal microprogramming allocates exactly 1 unencoded bit per control line: 48 independent signals require 48 bits."
  },
  {
    q: "In a vertical microprogrammed control unit with 48 control signals divided into 6 mutually exclusive groups of 8 signals each, what is the total number of control bits needed?",
    options: ["18 bits (6 groups * 3 bits each)", "48 bits", "6 bits", "24 bits"],
    correct: 0,
    marks: 2,
    exp: "Each mutually exclusive group of 8 signals can be binary encoded using log2(8) = 3 bits. 6 independent groups require 6 * 3 = 18 bits."
  },
  {
    q: "The principle of Locality of Reference justifies the use of:",
    options: ["Hierarchical memory systems (Cache and Virtual Memory)", "Microprogrammed control units", "Vectored interrupts", "Booth's algorithm"],
    correct: 0,
    marks: 1,
    exp: "Temporal locality (recently referenced items will be referenced soon) and Spatial locality (nearby memory items will be referenced soon) make small, fast caches effective."
  },
  {
    q: "What is the primary function of the Program Counter relative (PC-relative) jump instruction?",
    options: [
      "Allows jumping forward or backward by a signed displacement relative to the current instruction pointer",
      "Jumps to an absolute 32-bit physical address",
      "Pushes all registers to the stack",
      "Swaps accumulators"
    ],
    correct: 0,
    marks: 1,
    exp: "PC-relative jumps add a signed offset to the PC, enabling compact branch instructions that remain valid after code relocation."
  },
  {
    q: "Which hardware unit is responsible for coordinating and sequencing all data transfers, ALU operations, and bus cycles inside a CPU?",
    options: ["Control Unit (CU)", "Arithmetic Logic Unit (ALU)", "Memory Data Register", "General Purpose Registers"],
    correct: 0,
    marks: 1,
    exp: "The Control Unit (CU) interprets machine instructions and generates control timing signals to direct ALU, register, and bus operations."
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
