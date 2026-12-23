/* Each scene: what Kiro says, what is on screen, and (optionally) a thing the learner must tap. */
window.LESSON = {
  scenes: [
    { title: "Meet your guide", text: "A small lantern with a bright idea or two.", say: "Hello! I'm Kiro. Tap me any time to hear me again.", state: "wave" },
    { title: "I point things out", text: "Tap the circled shape.", say: "See the ring? That's where to look. Tap that shape.", task: "point", target: "triangle" },
    { title: "Hints, only when you ask", text: "Press the Hint button.", say: "Stuck? Ask for a hint and I'll narrow it down.", task: "hint" },
    { title: "Mistakes are fine", text: "Flip the switch off, then back on.", say: "Try, miss, try again. Nothing is lost.", task: "switch" },
  ],
  next: "onboarding.html",
};
