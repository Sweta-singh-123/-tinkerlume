/* The first lesson, "What is code?", and the hands-on rounds added to other lessons.
   Load after data/java.js and data/java-more.js. */
(function () {
  const lessons = window.JAVA.lessons;
  const GO = ["move();", "turnLeft();", "turnRight();"];
  const robot = (prompt, grid, dir, max, solution, hint, why) => ({ type: "robot", prompt, grid, dir, blocks: GO, max, solution, hint, why });
  const move = "move();", left = "turnLeft();", right = "turnRight();";

  /* add rounds before the recap or the skill checks. Lesson numbers here are the old ones (0 = printing). */
  const add = (at, ...rounds) => {
    const list = lessons[at].rounds;
    let i = list.findIndex((r) => r.type === "cards" || r.exam);
    list.splice(i < 0 ? list.length : i, 0, ...rounds);
  };

  add(1, { type: "memory", prompt: "Be the computer", lines: ["int apples = 4;", "int pears = 2;", "int total = apples + pears;"], answers: { apples: "4", pears: "2", total: "6" }, hint: "Go one line at a time.", why: "Each line fills or reads a box, from top to bottom." });
  add(2, { type: "memory", prompt: "Be the computer: the boxes change", lines: ["int coins = 5;", "coins = coins + 3;", "int gems = coins - 6;", "coins++;"], answers: { coins: "9", gems: "2" }, hint: "gems is worked out before the last line.", why: "coins goes 5, 8, 9. gems took 8 - 6 and stays 2." });
  add(4, { type: "letters", prompt: "Tap the letters this takes", word: "Sunflower", command: 'String word = "Sunflower";\nword.substring(0, 3)   // the first 3 letters', answer: [0, 1, 2], hint: "Start at the front and take three.", why: "substring(0, 3) gives Sun." });
  add(6, { type: "tapline", prompt: "Tap the line that shows on screen", lines: ["int age = 8;", "if (age >= 18) {", '  System.out.println("adult");', "} else {", '  System.out.println("child");', "}"], answer: 4, hint: "Is 8 at least 18?", why: "The test is false, so the else part runs." });
  add(7, { type: "build", prompt: "Build it: say Go three times", bank: ["for (int i = 0; i < 3; i++) {", 'System.out.print("Go ");', "}", "for (int i = 0; i < 5; i++) {"], answer: ["for (int i = 0; i < 3; i++) {", 'System.out.print("Go ");', "}"], goal: "Go Go Go ", hint: "Open the loop, print, close it.", why: "The line inside the loop runs three times." });

  lessons.unshift({ rounds: [
    { type: "explain", title: "Can you give perfect instructions?", text: "A computer is very fast, but it cannot guess. It does exactly what you tell it, one step at a time. Those steps are called code.", visual: '<div style="display:flex;gap:10px;justify-content:center;margin:14px 0;font-weight:700"><span class="chip">1. wake up</span><span class="chip">2. brush teeth</span><span class="chip">3. eat</span></div>' },
    { type: "explain", title: "Meet your robot", text: "The arrow is your robot. move() takes one step the way it points. turnLeft() and turnRight() turn it without stepping. Collect every star." },
    robot("Walk to the star", ["S..*"], 1, 5, [move, move, move], "Count the squares to the star.", "Three squares, so three move() commands."),
    robot("Turn the corner", ["S..", "..#", "..*"], 1, 8, [move, right, move, move, left, move], "Walls block the way. Go around.", "Turning only changes where you face; move() takes the step."),
    { type: "explain", title: "Order matters", text: "The computer reads your lines from top to bottom. Swap two lines and you get a different result." },
    { type: "tapline", prompt: "Tap the line the computer runs first", lines: ['System.out.println("Ready");', 'System.out.println("Set");', 'System.out.println("Go");'], answer: 0, hint: "Read from the top.", why: "Code runs from top to bottom." },
    { type: "watch", title: "Real Java", say: "Press Run and watch the order.", text: "System.out.println means: show this on the screen.", lines: ['System.out.println("Ready");', 'System.out.println("Go");'] },
    { type: "build", prompt: "Build it: say Hi, then Bye", bank: ['System.out.print("Hi ");', 'System.out.print("Bye");', 'System.out.print("Yo ");'], answer: ['System.out.print("Hi ");', 'System.out.print("Bye");'], goal: "Hi Bye", hint: "Put them in the order you want to read them.", why: "The first line runs first." },
    { type: "truefalse", prompt: "True or false?", statement: "A computer can guess what you meant to write.", answer: false, hint: "Think of the robot.", why: "It does exactly what is written." },
    { type: "cards", title: "Quick recap", say: "Say it in your head, then tap.", cards: [["code", "instructions for a computer"], ["order", "top to bottom"], ["println", "show on screen"]] },
    { ...robot("Skill check: collect both stars", ["S.*", "##.", "##*"], 1, 6, [move, move, right, move, move], "", "Two steps, turn, two steps."), exam: true },
    { type: "choice", exam: true, prompt: "Skill check: what is code?", options: [{ label: "a secret password" }, { label: "instructions a computer follows" }, { label: "a kind of screen" }], answer: 1, why: "Code is a list of instructions." },
  ] });
})();
