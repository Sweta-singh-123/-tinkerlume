/* One screen per step. type: hello | pick | show | voice | profile. section: 0, 1 or 2 (progress bar). */
window.LESSON = { steps: [
  { type: "hello", section: 0, say: "Hey, I’m Kiro!", sub: "Your learning companion, every step of the way." },
  { type: "pick", section: 0, key: "subject", say: "Ready to learn Java?", options: [
    { id: "code", emoji: "💻", title: "Computer Science & Engineering", summary: "Start with Java. More languages soon.", branches: [
      { label: "Java", art: "code" },
      { label: "Python", art: "python", soon: true },
      { label: "JavaScript", art: "js", soon: true },
      { label: "C++", art: "cpp", soon: true } ] } ] },
  { type: "pick", section: 0, key: "why", say: "What brings you here?", options: [
    { id: "study", emoji: "🎒", title: "School", summary: "Keep up and get ahead" },
    { id: "work", emoji: "🚀", title: "Career", summary: "Grow new skills" },
    { id: "brain", emoji: "🧠", title: "Staying sharp", summary: "A little workout" },
    { id: "fun", emoji: "🎈", title: "Just curious", summary: "Explore for fun" } ] },
  /* topics: [name, how full its bar is 0-100] per language; more: faded names around the edges */
  { type: "map", section: 0, say: "First I’ll spot what you know, then draw your trail.", topics: {
    Java: [["Print text", 85], ["Variables", 60], ["If / else", 35], ["Loops", 15]],
    Python: [["Print text", 85], ["Variables", 60], ["Lists", 35], ["Functions", 15]],
    JavaScript: [["Variables", 85], ["Buttons", 60], ["Events", 35], ["Functions", 15]],
    "C++": [["Input", 85], ["Variables", 60], ["Loops", 35], ["Arrays", 15]] },
    more: ["Objects", "Recursion", "Sorting", "Testing", "Stacks", "Files"] },
  /* lines per language; ___ is the blank the answer goes into */
  { type: "try", section: 0, say: "I’ll walk beside you, one small step at a time.",
    ask: "What is inside <code>stars</code> when line 3 runs?", options: ["2", "3", "5"], answer: "5",
    wrong: "Close! Read line 2 again.", right: "Oh, I see!", code: {
    Java: ["int stars = 2;", "stars = stars + 3;", "System.out.println(___);"],
    Python: ["stars = 2", "stars += 3", "print(___)"],
    JavaScript: ["let stars = 2;", "stars += 3;", "console.log(___);"],
    "C++": ["int stars = 2;", "stars += 3;", "std::cout << ___;"] } },
  { type: "voice", section: 0, key: "voice", say: "How should I sound?", options: [
    { id: "bright", emoji: "🐦", title: "Bright", summary: "Quick and cheerful", pitch: 1.5, rate: 1.05 },
    { id: "calm", emoji: "🦉", title: "Calm", summary: "Slow and steady", pitch: 0.8, rate: 0.95 } ] },
  { type: "pick", section: 1, key: "age", say: "Which group are you in?", options: [
    { id: "teen", emoji: "🌱", title: "Under 18", summary: "Learning early" }, { id: "adult", emoji: "🌿", title: "18 – 24", summary: "Study and first jobs" },
    { id: "mid", emoji: "🌳", title: "25 – 44", summary: "Building a career" }, { id: "senior", emoji: "🏔️", title: "45 or over", summary: "Never too late" } ] },
  { type: "pick", section: 1, key: "level", say: "How much code have you written?", options: [
    { id: "new", code: "println(\"hi\");", title: "Brand new", summary: "Start from the basics" },
    { id: "seen", code: "if (a > b) {\n  println(a);\n}", title: "Seen some", summary: "Read it, not written it" },
    { id: "some", code: "for (int i = 0;\n  i < 5; i++)", title: "Some practice", summary: "Small programs with loops" },
    { id: "lots", code: "int area(int r) {\n  ...\n}", title: "Confident", summary: "Longer programs" } ] },
  { type: "show", section: 1, say: "Great, I know where we should start.",
    demo: '<div style="text-align:center;font-size:44px">✨ 🗺️ ✨</div><div class="say">Your trail begins with the first building blocks.</div>' },
  { type: "pick", section: 2, key: "goal", say: "Pick a daily goal", options: [
    { id: "5", emoji: "🐢", title: "5 min", summary: "Gentle" }, { id: "10", emoji: "🐇", title: "10 min", summary: "Steady" },
    { id: "20", emoji: "🦊", title: "20 min", summary: "Focused" }, { id: "30", emoji: "🐆", title: "30 min", summary: "All in" } ] },
  { type: "pick", section: 2, key: "when", say: "When will you learn?", options: [
    { id: "am", emoji: "🌄", title: "Morning", summary: "Start the day sharp" }, { id: "noon", emoji: "☀️", title: "Afternoon", summary: "A midday break" },
    { id: "pm", emoji: "🌙", title: "Night", summary: "Wind down and learn" }, { id: "any", emoji: "🔀", title: "Any time", summary: "Whenever it suits you" } ] },
  { type: "profile", section: 2, say: "What should I call you?" },
], next: "home.html" };
