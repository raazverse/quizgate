// data/ds.js - Data Structures
window.QUESTION_BANK = window.QUESTION_BANK || {};
window.QUESTION_BANK["ds"] = [
  {
    q: "A max-heap is built from an array of n distinct elements using bottom-up build-heap. What is the tightest asymptotic running time?",
    options: ["O(n log n)", "O(n)", "O(log n)", "O(n^2)"],
    correct: 1,
    marks: 1,
    exp: "Summing sift-down costs over all levels yields a geometric series bounded by O(n)."
  },
  {
    q: "For a BST storing subtree sizes at every node, what is the worst-case time to find the k-th smallest element?",
    options: ["O(n)", "O(log n)", "O(h), where h is height", "O(1)"],
    correct: 2,
    marks: 2,
    exp: "Subtree sizes enable O(1) branching choices along a single tree path of height h."
  }
];
