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
      exp: "The n-th term pattern is n(n + 1). For n = 10, term = 10 * 11 = 110."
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
      exp: "Using Set formula: n(M ∪ P) = n(M) + n(P) - n(M ∩ P) = 40 + 30 - 20 = 50. Students liking neither = 60 - 50 = 10."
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
