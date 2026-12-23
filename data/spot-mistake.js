/* wrong = index of the faulty line, fix = index of the right replacement */
window.LESSON = { rounds: [
  { type: "mistake", prompt: "One step is wrong. Which?", parts: ["Start with 10", "Add 5 to get 15", "Take away 3 to get 11", "Double it to finish"], wrong: 2, fixes: ["Take away 3 to get 12", "Take away 3 to get 13", "Take away 3 to get 18"], fix: 0, hint: "Check the sums one at a time.", why: "15 − 3 = 12." },
  { type: "mistake", prompt: "Find the line that doesn't fit", parts: ["A triangle has 3 sides", "A square has 5 sides", "A circle has no corners"], wrong: 1, fixes: ["A square has 3 sides", "A square has 4 sides", "A square has 6 sides"], fix: 1, hint: "Count a square's sides.", why: "A square has four sides." },
] };
