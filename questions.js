// questions.js - Quiz Gate Dynamic Question Bank
const QUESTION_BANK = {
  // General Aptitude Bank
  "ga": [
    {
      q: "If 'P ⊕ Q' means 'P is father of Q' and 'P * Q' means 'P is sister of Q', which expression represents 'N is aunt of M'?",
      options: [
        "N * J ⊕ M",
        "M ⊕ J * N",
        "J ⊕ N * M",
        "N ⊕ J * M"
      ],
      correct: 0,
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
      exp: "Using Set formula: n(M ∪ P) = n(M) + n(P) - n(M ∩ P) = 40 + 30 - 20 = 50. Neither = 60 - 50 = 10."
    },
    {
      q: "Find the odd one out: 27, 64, 125, 216, 343, 512, 729, 1000",
      options: [
        "729",
        "64",
        "27",
        "All are perfect cubes"
      ],
      correct: 3,
      exp: "All numbers in the sequence are cubes of consecutive integers (3³ to 10³)."
    }
  ]
};
