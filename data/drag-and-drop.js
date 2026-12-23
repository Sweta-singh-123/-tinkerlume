window.LESSON = { rounds: [
  { type: "dragdrop", prompt: "Sort the numbers into two groups", hint: "Can it be split into two equal parts?", why: "Even numbers split into two equal parts; odd numbers leave one over.",
    zones: [{ id: "even", label: "Even" }, { id: "odd", label: "Odd" }],
    items: [{ label: "2", zone: "even" }, { label: "7", zone: "odd" }, { label: "10", zone: "even" }, { label: "3", zone: "odd" }, { label: "8", zone: "even" }, { label: "5", zone: "odd" }] },
  { type: "dragdrop", prompt: "Where does each one belong?", hint: "Think about where you'd find it.", why: "Fish live in water; the others live on land.",
    zones: [{ id: "water", label: "Water" }, { id: "land", label: "Land" }],
    items: [{ label: "🐟 Fish", zone: "water" }, { label: "🐘 Elephant", zone: "land" }, { label: "🐙 Octopus", zone: "water" }, { label: "🐎 Horse", zone: "land" }] },
] };
