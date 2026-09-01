// data/ga.js - General Aptitude
window.QUESTION_BANK = window.QUESTION_BANK || {};
window.QUESTION_BANK["ga"] = [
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
    exp: "The n-th term pattern is n(n + 1). For n = 10, term = 10 * 11 = 110."
  },
  {
    q: "A train running at 72 km/h crosses a 200 m long platform in 22 seconds. What is the length of the train?",
    options: ["240 m", "220 m", "200 m", "180 m"],
    correct: 0,
    marks: 2,
    exp: "Speed = 72 * (5/18) = 20 m/s. Total distance = 20 * 22 = 440 m. Train length = 440 - 200 = 240 m."
  }
];
