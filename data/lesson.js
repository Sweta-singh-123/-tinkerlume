/* One full lesson: try, harder, explain, skill check. Every course uses this placeholder. */
window.LESSON = { rounds: [
  { type: "choice", prompt: "Which shape comes next: circle, square, circle, …?", say: "Just have a go. No explanation yet!", answer: 1, hint: "The shapes take turns.", why: "The pattern alternates circle and square.",
    options: [{ label: "Circle", shape: "circle" }, { label: "Square", shape: "square" }, { label: "Triangle", shape: "triangle" }] },
  { type: "order", prompt: "Build the pattern: small to large, one step at a time", say: "A bit harder now.", items: ["1 block", "2 blocks", "4 blocks", "8 blocks"], why: "Each step doubles the one before." },
  { type: "explain", title: "You found a pattern", text: "A pattern follows a rule. Once you know the rule, you can work out what comes next.", say: "That's the idea behind what you just did.",
    visual: '<div class="bank"><span class="chip">1</span><span class="chip">× 2 →</span><span class="chip">2</span><span class="chip">× 2 →</span><span class="chip">4</span></div>' },
  { type: "truefalse", exam: true, prompt: "Skill check: true or false?", statement: "In 2, 4, 8 each number is double the one before.", answer: true },
  { type: "blank", exam: true, prompt: "Skill check: finish the pattern", text: "5, 10, 15, ___.", answers: ["20"], bank: ["18", "20", "25"], why: "Add 5 each time." },
  { type: "match", exam: true, prompt: "Skill check: match rule to pattern", pairs: [{ left: "Add 1", right: "3, 4, 5" }, { left: "Add 10", right: "10, 20, 30" }, { left: "Double", right: "3, 6, 12" }], why: "Look at how each number changes." },
] };
