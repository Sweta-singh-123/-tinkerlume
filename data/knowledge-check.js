window.LESSON = { seconds: 25, rounds: [
  { type: "choice", exam: true, prompt: "Which is the largest?", options: [{ label: "12" }, { label: "21" }, { label: "19" }], answer: 1, hint: "Compare the tens first.", why: "21 has the most tens." },
  { type: "truefalse", exam: true, prompt: "True or false?", statement: "A circle has corners.", answer: false, why: "A circle is one smooth curve." },
  { type: "blank", exam: true, prompt: "Fill the gap", text: "Monday, Tuesday, ___.", answers: ["Wednesday"], bank: ["Friday", "Wednesday", "Sunday"], why: "Wednesday follows Tuesday." },
  { type: "order", exam: true, prompt: "Order these by length of time", items: ["Second", "Minute", "Hour", "Day"], why: "60 seconds make a minute, and so on." },
  { type: "match", exam: true, prompt: "Match each to its colour", pairs: [{ left: "Leaf", right: "Green" }, { left: "Sky", right: "Blue" }, { left: "Lemon", right: "Yellow" }], why: "Everyday colours." },
] };
