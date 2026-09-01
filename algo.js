// data/algo.js - Algorithms
window.QUESTION_BANK = window.QUESTION_BANK || {};
window.QUESTION_BANK["algo"] = [
  {
    q: "What is the worst-case time complexity of Quickselect with deterministic Median-of-Medians?",
    options: ["O(n)", "O(n log n)", "O(n^2)", "O(log n)"],
    correct: 0,
    marks: 2,
    exp: "Median of medians guarantees balanced partitions, solving to T(n) = O(n)."
  },
  {
    q: "The Bellman-Ford algorithm detects negative weight cycles in a graph with V vertices and E edges in:",
    options: ["O(V * E)", "O(V + E)", "O(V^2)", "O(E log V)"],
    correct: 0,
    marks: 1,
    exp: "Relaxing all edges V times gives an asymptotic time complexity of O(V * E)."
  }
];
