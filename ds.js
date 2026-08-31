// data/ds.js
window.CURRENT_TOPIC_BANK = [
  {
    q: "A max-heap is built from an array of n distinct elements using the standard bottom-up build-heap procedure. What is the tightest asymptotic running time?",
    options: ["O(n log n)", "O(n)", "O(log n)", "O(n^2)"],
    correct: 1,
    exp: "Summing sift-down operations over all levels forms a geometric series bounded by O(n)."
  },
  {
    q: "For a binary search tree with n nodes storing distinct keys, what is the worst-case time to find the k-th smallest element if each node stores the size of its subtree?",
    options: ["O(n)", "O(log n)", "O(h), where h is height", "O(1)"],
    correct: 2,
    exp: "Subtree sizes allow O(1) branching decisions down a single path of height h, taking O(h)."
  },
  {
    q: "What is the worst-case time complexity of lookup in an AVL tree containing n elements?",
    options: ["O(log n)", "O(n)", "O(1)", "O(n log n)"],
    correct: 0,
    exp: "AVL trees strictly balance heights, keeping lookup at O(log n)."
  }
  // ... continue adding up to 150+ questions here
];
