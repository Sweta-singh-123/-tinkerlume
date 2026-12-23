/* answer = index into options. shape is optional artwork from assets/art.js. */
window.LESSON = { rounds: [
  { type: "choice", prompt: "Which shape has exactly three sides?", answer: 1, hint: "Count the corners: you need three.", why: "A triangle has three straight sides and three corners.",
    options: [{ label: "Circle", shape: "circle" }, { label: "Triangle", shape: "triangle" }, { label: "Square", shape: "square" }, { label: "Pentagon", shape: "pentagon" }] },
  { type: "choice", prompt: "Which shape has no corners at all?", answer: 2, hint: "Look for one smooth edge.", why: "A circle is a single curve, so there is nowhere for a corner.",
    options: [{ label: "Square", shape: "square" }, { label: "Triangle", shape: "triangle" }, { label: "Circle", shape: "circle" }, { label: "Pentagon", shape: "pentagon" }] },
  { type: "choice", prompt: "What comes next: 2, 4, 6, …?", answer: 0, hint: "How much is added each time?", why: "The pattern adds 2 each step, so 6 + 2 = 8.",
    options: [{ label: "8" }, { label: "9" }, { label: "10" }, { label: "12" }] },
] };
