/* Each node has choices; a node without choices is an ending. points add up to the score. */
window.LESSON = { start: "a", nodes: {
  a: { title: "A group project begins", text: "Your team has one week to finish a poster. What do you do first?", choices: [
    { label: "Agree a plan together", next: "b", points: 2, note: "Everyone knows what to do." },
    { label: "Start drawing straight away", next: "c", points: 0, note: "Quick start, but others aren't sure of their part." } ] },
  b: { title: "Halfway there", text: "One teammate is falling behind.", choices: [
    { label: "Ask how you can help", next: "good", points: 2, note: "The problem gets solved early." },
    { label: "Wait and see", next: "ok", points: 1, note: "Some time is lost." } ] },
  c: { title: "Crossed wires", text: "Two people have drawn the same section.", choices: [
    { label: "Pause and split the work", next: "ok", points: 2, note: "A good recovery." },
    { label: "Carry on as you are", next: "rough", points: 0, note: "The overlap grows." } ] },
  good: { title: "Finished with time to spare", text: "The poster is complete and everyone contributed." },
  ok: { title: "Finished just in time", text: "It was close, but the team got there." },
  rough: { title: "A rushed finish", text: "Parts are missing. A plan would have helped." },
} };
