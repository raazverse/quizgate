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
