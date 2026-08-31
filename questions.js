// questions.js - Quiz Gate GATE CSE Question Bank
const TOPICS = [
  {
    id: "ga",
    title: "General Aptitude",
    questions: [
      {
        q: "If 'P ⊕ Q' means 'P is father of Q' and 'P * Q' means 'P is sister of Q', which expression represents 'N is aunt of M'?",
        options: ["N * J ⊕ M", "M ⊕ J * N", "J ⊕ N * M", "N ⊕ J * M"],
        correct: 0,
        exp: "N * J indicates N is sister of J. J ⊕ M indicates J is father of M. Thus, N is the paternal aunt of M."
      },
      {
        q: "A sequence of numbers starts 2, 6, 12, 20, 30, ... What is the 10th term in this sequence?",
        options: ["110", "90", "132", "100"],
        correct: 0,
        exp: "The n-th term is defined by n(n + 1). For n = 10, the term is 10 * 11 = 110."
      },
      {
        q: "Which word is nearest in meaning to 'EPHEMERAL'?",
        options: ["Transient", "Permanent", "Eternal", "Immutable"],
        correct: 0,
        exp: "Ephemeral means lasting for a very short duration; transient is its direct synonym."
      }
    ]
  },
  {
    id: "em",
    title: "Engineering Mathematics",
    questions: [
      {
        q: "The eigenvalues of a 2x2 matrix A are 3 and -2. What is the determinant of matrix (A² + 3I)?",
        options: ["84", "48", "72", "12"],
        correct: 0,
        exp: "Eigenvalues of (A² + 3I) are (3² + 3) = 12 and ((-2)² + 3) = 7. The determinant is the product: 12 * 7 = 84."
      },
      {
        q: "What is the value of lim (x → 0) [(sin x - x) / x³]?",
        options: ["-1/6", "1/6", "-1/3", "0"],
        correct: 0,
        exp: "Using Taylor expansion: sin x = x - x³/6 + O(x⁵). Thus (sin x - x)/x³ evaluates to -1/6."
      },
      {
        q: "If a fair coin is tossed 4 times, what is the probability of getting exactly 2 heads?",
        options: ["3/8", "1/2", "5/16", "1/4"],
        correct: 0,
        exp: "P(X = 2) = C(4, 2) * (1/2)⁴ = 6 / 16 = 3/8."
      }
    ]
  },
  {
    id: "dm",
    title: "Discrete Mathematics",
    questions: [
      {
        q: "Let G be a simple connected planar graph with 10 vertices and 15 edges. How many faces does G divide the plane into?",
        options: ["7", "6", "8", "5"],
        correct: 0,
        exp: "Using Euler's planar formula: V - E + F = 2 => 10 - 15 + F = 2 => F = 7 faces."
      },
      {
        q: "How many relations on a set of n elements are both reflexive and symmetric?",
        options: ["2^(n(n-1)/2)", "2^(n²)", "2^(n(n+1)/2)", "2^(n-1)"],
        correct: 0,
        exp: "The n diagonal pairs must be present (1 choice). The n(n-1)/2 off-diagonal pairs can each be either included or excluded (2 choices each)."
      },
      {
        q: "What is the chromatic number of an odd cycle graph C_2k+1 (k ≥ 1)?",
        options: ["3", "2", "k", "2k+1"],
        correct: 0,
        exp: "All odd-length cycle graphs require 3 colors for proper vertex coloring."
      }
    ]
  },
  {
    id: "c-prog",
    title: "Programming in C",
    questions: [
      {
        q: "What is the output of the expression `5 + 3 * 2 % 10 - 4 / 2` in standard C?",
        options: ["9", "7", "5", "6"],
        correct: 0,
        exp: "Operator precedence evaluates * and % left to right: (3*2)=6, 6%10=6, 4/2=2. Then 5 + 6 - 2 = 9."
      },
      {
        q: "If `int a[] = {10, 20, 30, 40}; int *p = a;`, what is the value of `*(p + 2)`?",
        options: ["30", "20", "40", "Garbage value"],
        correct: 0,
        exp: "Pointer arithmetic shifts by 2 element widths to access a[2], which is 30."
      },
      {
        q: "Which parameter passing mechanism is natively supported in pure standard C?",
        options: ["Pass by value only", "Pass by reference only", "Both value and reference", "Pass by name"],
        correct: 0,
        exp: "C natively supports pass-by-value only. Pointers pass memory addresses by value."
      }
    ]
  },
  {
    id: "ds",
    title: "Data Structures",
    questions: [
      {
        q: "A max-heap is built from an array of n distinct elements using the bottom-up build-heap procedure. What is the tightest asymptotic running time?",
        options: ["O(n)", "O(n log n)", "O(log n)", "O(n²)"],
        correct: 0,
        exp: "Summing sift-down operations across all heights forms a bounded geometric series evaluated to O(n)."
      },
      {
        q: "For a BST storing subtree sizes at every node, what is the worst-case time to find the k-th smallest element?",
        options: ["O(h), where h is height", "O(n)", "O(log n)", "O(1)"],
        correct: 0,
        exp: "Subtree sizes allow O(1) branching decisions down a single root-to-node path of height h."
      },
      {
        q: "What is the amortized cost per operation on a dynamic array that doubles its capacity when full?",
        options: ["O(1) amortized", "O(n) amortized", "O(log n)", "O(n²)"],
        correct: 0,
        exp: "The doubling cost is amortized across all preceding insertions, resulting in O(1) amortized."
      }
    ]
  },
  {
    id: "algo",
    title: "Algorithms",
    questions: [
      {
        q: "What is the worst-case time complexity of finding the k-th smallest element using Median-of-Medians?",
        options: ["O(n)", "O(n log n)", "O(n²)", "O(log n)"],
        correct: 0,
        exp: "Median of medians guarantees balanced partitions, yielding T(n) ≤ T(n/5) + T(7n/10) + O(n) = O(n)."
      },
      {
        q: "The Bellman-Ford algorithm detects negative weight cycles in a graph with V vertices and E edges in:",
        options: ["O(V * E)", "O(V + E)", "O(V²)", "O(E log V)"],
        correct: 0,
        exp: "Relaxing all edges V times gives an asymptotic time complexity of O(V * E)."
      },
      {
        q: "The standard 0/1 Knapsack problem with capacity W and n items can be solved via DP in:",
        options: ["O(n * W) pseudo-polynomial time", "O(n log n)", "O(2ⁿ) strictly", "O(W log n)"],
        correct: 0,
        exp: "The dynamic programming table computation runs in O(n*W), which is pseudo-polynomial."
      }
    ]
  },
  {
    id: "dl",
    title: "Digital Logic",
    questions: [
      {
        q: "How many 2-to-1 multiplexers are required to implement a 4-variable Boolean function?",
        options: ["7", "8", "15", "16"],
        correct: 0,
        exp: "A full multiplexer tree requires 4 (stage 1) + 2 (stage 2) + 1 (stage 3) = 7 multiplexers."
      },
      {
        q: "A Johnson counter constructed with 4 flip-flops has how many distinct states?",
        options: ["8", "16", "4", "10"],
        correct: 0,
        exp: "An n-bit Johnson counter cycles through 2n states. For n = 4, the number of states is 2 * 4 = 8."
      },
      {
        q: "What is the minimum number of 2-input NAND gates required to build an XOR gate?",
        options: ["4", "5", "3", "6"],
        correct: 0,
        exp: "A standard NAND implementation of A ⊕ B requires exactly 4 two-input NAND gates."
      }
    ]
  },
  {
    id: "coa",
    title: "Computer Organization & Architecture",
    questions: [
      {
        q: "In an ideal 5-stage pipeline without hazards, how many clock cycles are needed to execute 100 instructions?",
        options: ["104", "100", "500", "105"],
        correct: 0,
        exp: "Total cycles = k + (n - 1) = 5 + (100 - 1) = 104 cycles."
      },
      {
        q: "A 4-way set associative cache has 64 KB total size and 64-byte blocks. How many sets are there?",
        options: ["256", "512", "1024", "128"],
        correct: 0,
        exp: "Total lines = 64 KB / 64 B = 1024. Number of sets = 1024 / 4 = 256 sets."
      },
      {
        q: "Which addressing mode facilitates runtime program relocation?",
        options: ["PC-Relative / Base Register", "Direct", "Immediate", "Absolute"],
        correct: 0,
        exp: "PC-relative and base register addressing calculate targets as offsets, allowing code relocation without modification."
      }
    ]
  },
  {
    id: "toc",
    title: "Theory of Computation",
    questions: [
      {
        q: "The language L = {aⁿ bⁿ cⁿ | n ≥ 1} is classified as:",
        options: ["Context-Sensitive (Not CFL)", "Context-Free", "Regular", "Unrestricted only"],
        correct: 0,
        exp: "Matching three dependent symbols simultaneously exceeds PDA stack limits and requires a context-sensitive grammar."
      },
      {
        q: "Which of the following problems is decidable for Turing machines?",
        options: ["None of these (Undecidable by Rice's Theorem)", "Halting problem", "Emptiness problem", "Equivalence of two TMs"],
        correct: 0,
        exp: "By Rice's Theorem, every non-trivial semantic property of Turing machine languages is undecidable."
      },
      {
        q: "The class of regular languages is NOT closed under:",
        options: ["Subset operation", "Union", "Intersection", "Complement"],
        correct: 0,
        exp: "A subset of a regular language is not necessarily regular (e.g., {aⁿ bⁿ} ⊂ a*b*)."
      }
    ]
  },
  {
    id: "cd",
    title: "Compiler Design",
    questions: [
      {
        q: "Which bottom-up parser is strictly the most powerful among deterministic shift-reduce parsers?",
        options: ["Canonical LR(1)", "LALR(1)", "SLR(1)", "Operator Precedence"],
        correct: 0,
        exp: "CLR(1) retains complete lookahead sets without state merging, making it strictly the most powerful."
      },
      {
        q: "Static Single Assignment (SSA) form guarantees that:",
        options: ["Every variable is defined exactly once", "No loops exist", "Registers are globally allocated", "Dead code is eliminated"],
        correct: 0,
        exp: "SSA requires that every variable in the intermediate representation has exactly one assignment."
      },
      {
        q: "Left recursion in a grammar causes infinite recursion in which type of parser?",
        options: ["Top-Down (LL(1))", "Bottom-Up (LR(1))", "Shift-Reduce", "CLR(1)"],
        correct: 0,
        exp: "Top-down predictive recursive descent parsers loop infinitely when expanding left-recursive non-terminals."
      }
    ]
  },
  {
    id: "os",
    title: "Operating Systems",
    questions: [
      {
        q: "Belady's Anomaly can occur in which page replacement algorithm?",
        options: ["FIFO", "LRU", "Optimal", "LFU (pure stack based)"],
        correct: 0,
        exp: "FIFO does not satisfy the inclusion property of stack algorithms, making it susceptible to Belady's Anomaly."
      },
      {
        q: "Which condition is NOT strictly required for a deadlock to occur?",
        options: ["Preemption", "Mutual Exclusion", "Hold and Wait", "Circular Wait"],
        correct: 0,
        exp: "Deadlock requires No Preemption. Allowing resource preemption breaks the deadlock condition."
      },
      {
        q: "In Unix, what does `fork()` return to the child process?",
        options: ["0", "Child PID", "Parent PID", "-1"],
        correct: 0,
        exp: "fork() returns 0 to the child process and the child's PID to the parent process."
      }
    ]
  },
  {
    id: "dbms",
    title: "Database Management Systems",
    questions: [
      {
        q: "A transaction schedule is conflict serializable if and only if its precedence graph is:",
        options: ["Acyclic (contains no cycles)", "Cyclic", "Fully connected", "Bipartite"],
        correct: 0,
        exp: "An acyclic serialization graph guarantees that transactions can be topologically ordered into an equivalent serial schedule."
      },
      {
        q: "A relation in BCNF is guaranteed to eliminate all anomalies caused by:",
        options: ["Functional dependencies", "Join dependencies", "Multivalued dependencies", "Foreign keys"],
        correct: 0,
        exp: "In BCNF, every non-trivial determinant is a superkey, eliminating all FD-based redundancy."
      },
      {
        q: "In a B+ tree index, leaf nodes contain data record pointers while internal nodes store:",
        options: ["Search keys and child pointers", "Full data records", "Only hash buckets", "Parent pointers only"],
        correct: 0,
        exp: "Internal nodes only store router keys and subtree pointers for fast traversal."
      }
    ]
  },
  {
    id: "cn",
    title: "Computer Networks",
    questions: [
      {
        q: "In IPv4 packets, which field prevents packets from circulating endlessly inside routing loops?",
        options: ["TTL (Time To Live)", "Checksum", "Identification", "Window Size"],
        correct: 0,
        exp: "Routers decrement TTL by 1 at each hop. Packets reaching TTL = 0 are dropped."
      },
      {
        q: "What is the maximum data payload size in a standard IEEE 802.3 Ethernet frame?",
        options: ["1500 bytes", "64 bytes", "1518 bytes", "65535 bytes"],
        correct: 0,
        exp: "The standard Ethernet MTU allows up to 1500 bytes of IP payload."
      },
      {
        q: "Which protocol operates over UDP port 53 to resolve domain names?",
        options: ["DNS", "HTTP", "FTP", "SMTP"],
        correct: 0,
        exp: "DNS relies on UDP port 53 for fast and low-latency queries."
      }
    ]
  }
];
