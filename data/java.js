/* Java course, lessons 1-12 (13-36 are in java-more.js). One entry per lesson, in the same order as the catalog.
   Round types: explain, watch, cards (teach) · run, slider, choice, truefalse, blank, order,
   match, dragdrop, mistake (ask). A round with exam:true is a skill check. */
window.JAVA = { lessons: [

  /* 1. Show it on screen */
  { rounds: [
    { type: "watch", title: "Your first instruction", say: "Press Run and watch the screen.", text: "System.out.println shows one line on the screen.", lines: ["System.out.println(\"Hello\");", "System.out.println(\"Let's code\");"] },
    { type: "run", prompt: "Guess first, then watch it run", say: "Pick a guess. Then we'll run it together.", lines: ["System.out.println(\"Hi\");", "System.out.println(2 + 3);"], options: ["Hi\n23", "Hi\n5", "\"Hi\"\n2 + 3"], goal: "Hi\n5", hint: "Java works out a sum before showing it.", why: "Text in quotes is shown as it is. A sum is worked out first." },
    { type: "run", prompt: "Make the screen show 10", say: "Drag a block into the gap, then run it.", lines: ["System.out.println(4 + ___);"], bank: ["2", "6", "10"], answer: ["6"], goal: "10", hint: "4 and what make 10?", why: "4 + 6 is worked out, then shown." },
    { type: "choice", prompt: "Which line shows the word Java?", options: [{ label: "System.out.println(Java);" }, { label: "System.out.println(\"Java\");" }, { label: "print \"Java\"" }], answer: 1, hint: "Words need quotes.", why: "Without quotes, Java would look for something named Java." },
    { type: "truefalse", prompt: "True or false?", statement: "println moves to a new line after showing its text.", answer: true, hint: "Think of the letters ln as “line”.", why: "println means print line." },
    { type: "blank", mono: true, prompt: "Complete the instruction", text: "System.___.println(\"Go\")___", answers: ["out", ";"], bank: ["out", "in", ";", ":"], hint: "Output goes out. Statements end with a semicolon.", why: "System.out is the screen, and ; ends the statement." },
    { type: "run", exam: true, prompt: "Skill check: what will it show?", lines: ["System.out.println(3 * 3);"], options: ["6", "33", "9"], goal: "9", why: "* means multiply." },
  ] },

  /* 2. Boxes that hold values */
  { rounds: [
    { type: "watch", title: "A variable is a labelled box", say: "Keep an eye on Memory.", text: "int score = 10; makes a box called score and puts 10 inside.", lines: ["int score = 10;", "System.out.println(score);"] },
    { type: "run", prompt: "Where do the values go?", lines: ["int apples = 4;", "int pears = 3;", "System.out.println(apples + pears);"], options: ["43", "7", "apples + pears"], goal: "7", hint: "Look inside each box.", why: "Java reads the value in each box, then adds them." },
    { type: "match", prompt: "Match each type to a value it can hold", pairs: [{ left: "int", right: "42" }, { left: "String", right: "\"Kiro\"" }, { left: "boolean", right: "true" }], hint: "Text has quotes; true and false are boolean.", why: "Every box has a type that says what fits inside." },
    { type: "dragdrop", prompt: "Sort the values into their boxes", zones: [{ id: "int", label: "int" }, { id: "str", label: "String" }], items: [{ label: "7", zone: "int" }, { label: "\"seven\"", zone: "str" }, { label: "250", zone: "int" }, { label: "\"7\"", zone: "str" }], hint: "Quotes turn anything into text.", why: "\"7\" is text because of its quotes." },
    { type: "run", prompt: "Make the screen show 12", lines: ["int eggs = ___;", "int more = 5;", "System.out.println(eggs + ___);"], bank: ["7", "more", "eggs", "4"], answer: ["7", "more"], goal: "12", hint: "eggs plus the other box should be 12.", why: "7 + 5 is 12." },
    { type: "mistake", prompt: "Spot the mistake", parts: ["int cats = 2;", "int dogs = \"3\";", "System.out.println(cats);"], wrong: 1, fixes: ["int dogs = 3;", "int \"dogs\" = 3;", "dogs int = 3;"], fix: 0, hint: "An int can't hold text.", why: "3 without quotes is a whole number." },
    { type: "blank", mono: true, exam: true, prompt: "Skill check: store a whole number", text: "___ age = 20___", answers: ["int", ";"], bank: ["String", "int", ":", ";"], why: "int holds whole numbers; a statement ends with ;" },
  ] },

  /* 3. Changing a value */
  { rounds: [
    { type: "watch", title: "A box can change", say: "Watch x in Memory.", text: "The right side is worked out first, then stored back in the box.", lines: ["int x = 5;", "x = x + 2;", "x = x * 3;", "System.out.println(x);"] },
    { type: "run", prompt: "What is in the box at the end?", lines: ["int x = 5;", "x = x + 2;", "System.out.println(x);"], options: ["5", "7", "52"], goal: "7", hint: "The second line replaces what is in x.", why: "The new value is the old value plus 2." },
    { type: "run", prompt: "Double the coins to show 16", lines: ["int coins = 8;", "coins = coins ___ ___;", "System.out.println(coins);"], bank: ["+", "*", "2", "4"], answer: ["*", "2"], goal: "16", hint: "Doubling means times two.", why: "coins * 2 is 16, and it goes back into coins." },
    { type: "choice", prompt: "Which line adds 1 to lives?", options: [{ label: "lives++;" }, { label: "lives + 1;" }, { label: "1 = lives;" }], answer: 0, hint: "There is a short form with two plus signs.", why: "lives++ is short for lives = lives + 1." },
    { type: "slider", prompt: "Find the right bonus", label: "bonus", lines: ["int points = 20;", "points += {n};", "System.out.println(points);"], min: 1, max: 20, start: 3, answer: 15, goal: "35", hint: "How far is it from 20 to 35?", why: "points += 15 adds 15 to what is already there." },
    { type: "cards", title: "Quick recap", say: "Tap a card to flip it.", cards: [["x++", "adds 1 to x"], ["x += 4", "adds 4 to x"], ["x -= 2", "takes 2 away"], ["x = 9", "replaces what was there"]] },
    { type: "order", exam: true, prompt: "Skill check: put it in order to show 3", items: ["int n = 1;", "n = n + 2;", "System.out.println(n);"], why: "Make the box, change it, then show it." },
  ] },

  /* 4. Number skills */
  { rounds: [
    { type: "watch", title: "Whole-number division", say: "Notice what happens to the leftover.", text: "With int, / throws away the fraction. % gives the remainder.", lines: ["int sweets = 17;", "System.out.println(sweets / 5);", "System.out.println(sweets % 5);"] },
    { type: "run", prompt: "Which comes first?", lines: ["System.out.println(2 + 3 * 4);"], options: ["20", "14", "24"], goal: "14", hint: "Multiply before you add.", why: "3 * 4 is 12, then add 2." },
    { type: "run", prompt: "Make it show 20", lines: ["System.out.println(___2 + 3___ * 4);"], bank: ["(", ")", "[", "]"], answer: ["(", ")"], goal: "20", hint: "Round brackets go first.", why: "(2 + 3) * 4 is 5 * 4." },
    { type: "slider", prompt: "Share with 2 left over", label: "friends", lines: ["int cards = 14;", "System.out.println(cards % {n});"], min: 2, max: 9, start: 2, answer: 4, goal: "2", hint: "14 minus 2 must split evenly.", why: "14 % 4 is 2, and so is 14 % 6 or 14 % 3." },
    { type: "match", prompt: "Match each sum to its result", pairs: [{ left: "9 / 2", right: "4" }, { left: "9 % 2", right: "1" }, { left: "9 * 2", right: "18" }, { left: "9 - 2", right: "7" }], hint: "/ drops the fraction.", why: "9 / 2 is 4 with 1 left over." },
    { type: "truefalse", prompt: "True or false?", statement: "In Java, 7 / 2 with whole numbers gives 3.5", answer: false, hint: "Whole numbers in, whole number out.", why: "It gives 3. The .5 is dropped." },
    { type: "run", exam: true, prompt: "Skill check: what will it show?", lines: ["int boxes = 23 / 4;", "System.out.println(boxes);"], options: ["5", "3", "6"], goal: "5", why: "23 / 4 is 5 and a bit; the bit is dropped." },
  ] },

  /* 5. Working with words: explain a little, try it, then check yourself */
  { rounds: [
    /* Part 1: what a String is */
    { type: "explain", title: "How does your phone remember your name?", text: "Your name, a message, a password: they are all text. Java calls a piece of text a String. Think of beads on a thread: each letter is one bead, kept in order.", visual: `<div style="display:flex;gap:8px;justify-content:center;margin:14px 0">${["J", "a", "v", "a"].map((c) => `<span style="width:52px;height:52px;border-radius:50%;display:grid;place-items:center;background:var(--ink);color:var(--surface);font:700 1.3rem ui-monospace,Menlo,monospace">${c}</span>`).join("")}</div>` },
    { type: "explain", title: "Put text inside double quotes", text: "The quotes tell Java: these are words to keep exactly as they are. The quotes are not shown on the screen.", code: ["String pet = \"Tommy\";", "// String  = the kind of thing: text", "// pet     = the name of the box", "// \"Tommy\" = what is inside"] },
    { type: "watch", title: "Watch a String", say: "Look at the box fill up.", text: "Java puts the text in a box, then shows what is inside.", lines: ["String pet = \"Tommy\";", "System.out.println(pet);"] },
    { type: "choice", prompt: "Which one is a String?", options: [{ label: "\"apple\"" }, { label: "apple" }, { label: "25" }], answer: 0, hint: "Look for the double quotes.", why: "Only \"apple\" has double quotes. Without them Java thinks apple is the name of a box." },
    { type: "truefalse", prompt: "True or false?", statement: "\"100\" with quotes is text, not a number.", answer: true, hint: "What do quotes mean?", why: "Anything inside double quotes is a String, even digits." },
    { type: "dragdrop", prompt: "Sort them: text or number?", zones: [{ id: "s", label: "String (text)" }, { id: "i", label: "int (number)" }], items: [{ label: "\"hello\"", zone: "s" }, { label: "25", zone: "i" }, { label: "\"25\"", zone: "s" }, { label: "7", zone: "i" }], hint: "Quotes mean text.", why: "\"25\" is text because of its quotes; 25 is a number." },
    { type: "mistake", prompt: "One line is wrong. Find it.", parts: ["String city = 'Pune';", "int visits = 2;", "System.out.println(city);"], wrong: 0, fixes: ["String city = Pune;", "String city = \"Pune\";", "string city = \"Pune\";"], fix: 1, hint: "Look at the quotes.", why: "A String needs double quotes, and String starts with a capital S." },

    /* Part 2: doing things with Strings */
    { type: "explain", title: "Halfway! Now join words", text: "Well done, you know what a String is. Rest here if you like. Next: + glues two pieces of text together. It does not add a space for you.", code: ["\"Sun\" + \"flower\"      // Sunflower", "\"Good\" + \" \" + \"day\"  // Good day"] },
    { type: "watch", title: "Watch the glue", say: "Notice the space inside \"Hi \".", text: "The space is inside the quotes, so it is kept.", lines: ["String name = \"Asha\";", "System.out.println(\"Hi \" + name);"] },
    { type: "run", prompt: "Guess: what appears on screen?", lines: ["System.out.println(\"1\" + 2);"], options: ["3", "12", "\"1\"2"], goal: "12", hint: "\"1\" is text, not a number.", why: "When one side is text, + glues instead of adding." },
    { type: "run", prompt: "Make the screen say Good day", lines: ["String word = \"day\";", "System.out.println(___ + \" \" + ___);"], bank: ["\"Good\"", "word", "\"word\"", "day"], answer: ["\"Good\"", "word"], goal: "Good day", hint: "A box name has no quotes.", why: "word opens the box and gives day. \"word\" would show the letters w, o, r, d." },
    { type: "explain", title: "Ask a String questions", text: "A String can do things for you. Write a dot after it and ask.", code: ["String word = \"Java\";", "word.length()       // 4, how many letters", "word.toUpperCase()  // JAVA", "word.toLowerCase()  // java"] },
    { type: "choice", prompt: "What will it show?", code: ["System.out.println(\"Hi you\".length());"], options: [{ label: "5" }, { label: "6" }, { label: "2" }], answer: 1, hint: "A space counts too.", why: "H, i, space, y, o, u: six characters." },
    { type: "slider", prompt: "Slide to make the word 6 letters long", label: "letters added", lines: ["String word = \"go\";", "for (int i = 0; i < {n}; i++) {", "  word = word + \"o\";", "}", "System.out.println(word.length());"], min: 0, max: 8, start: 1, answer: 4, goal: "6", hint: "go already has 2 letters.", why: "2 letters and 4 more make 6." },
    { type: "match", prompt: "Match each one with its result", pairs: [{ left: "\"cat\".length()", right: "3" }, { left: "\"cat\".toUpperCase()", right: "CAT" }, { left: "\"CAT\".toLowerCase()", right: "cat" }, { left: "\"ca\" + \"t\" + 1", right: "cat1" }], hint: "Read the word after the dot.", why: "length counts, the others change the letters, and + glues." },
    { type: "order", prompt: "Put the lines in order to show 9", items: ["String word = \"sun\";", "word = word + \"flower\";", "int size = word.length();", "System.out.println(size);"], hint: "Make the word before you count it.", why: "sun becomes sunflower, which has 9 letters." },
    { type: "cards", title: "Quick recap", say: "Say the answer in your head, then tap.", cards: [["String", "a piece of text"], ["\" \"", "holds the text"], ["+", "glues text together"], ["length()", "counts the characters"]] },

    /* Check yourself: no hints */
    { type: "explain", title: "Did you get it?", text: "Five questions, no hints. Missing one is fine: it shows you what to look at again." },
    { type: "blank", mono: true, exam: true, prompt: "Skill check 1: save a colour", text: "___ colour = ___;", answers: ["String", "\"red\""], bank: ["int", "String", "\"red\"", "red"], why: "Text uses String and double quotes." },
    { type: "choice", exam: true, prompt: "Skill check 2: what will it show?", code: ["System.out.println(\"5\" + \"5\");"], options: [{ label: "10" }, { label: "55" }, { label: "5" }], answer: 1, why: "Two texts are glued, not added." },
    { type: "choice", exam: true, prompt: "Skill check 3: what will it show?", code: ["String a = \"Tea\";", "System.out.println(a.toUpperCase() + a.length());"], options: [{ label: "TEA3" }, { label: "Tea3" }, { label: "TEA" }], answer: 0, why: "Capitals first, then the number of letters is glued on." },
    { type: "run", exam: true, prompt: "Skill check 4: make it say I love Java", lines: ["String what = \"Java\";", "System.out.println(___ + ___);"], bank: ["\"I love \"", "\"I love\"", "what", "\"what\""], answer: ["\"I love \"", "what"], goal: "I love Java", why: "The space belongs inside the quotes, and what has no quotes." },
    { type: "truefalse", exam: true, prompt: "Skill check 5: true or false?", statement: "\"My dog\".length() is 5.", answer: false, why: "The space counts too, so it is 6." },
  ] },

  /* 6. True or false */
  { rounds: [
    { type: "watch", title: "Questions Java can answer", say: "Each comparison becomes true or false.", text: "A boolean box holds only true or false.", lines: ["int age = 15;", "boolean teen = age >= 13;", "System.out.println(teen);", "System.out.println(age == 20);"] },
    { type: "choice", prompt: "Which symbol asks “is it equal?”", options: [{ label: "=" }, { label: "==" }, { label: "=>" }], answer: 1, hint: "One = stores. Comparing needs more.", why: "= puts a value in a box; == compares." },
    { type: "dragdrop", prompt: "True or false?", zones: [{ id: "t", label: "true" }, { id: "f", label: "false" }], items: [{ label: "5 > 3", zone: "t" }, { label: "4 == 5", zone: "f" }, { label: "7 != 2", zone: "t" }, { label: "10 <= 9", zone: "f" }], hint: "!= means “is not equal”.", why: "Each one is a question with a yes or no answer." },
    { type: "run", prompt: "Both must be true", lines: ["int temp = 25;", "System.out.println(temp > 20 && temp < 30);"], options: ["true", "false", "25"], goal: "true", hint: "&& means and.", why: "25 is above 20 and below 30." },
    { type: "slider", prompt: "Make the door open", label: "height", lines: ["int height = {n};", "boolean open = height >= 120;", "System.out.println(open);"], min: 100, max: 140, start: 105, answer: 120, goal: "true", hint: "At least 120.", why: ">= includes 120 itself." },
    { type: "match", prompt: "Match the symbol to its meaning", pairs: [{ left: "&&", right: "and" }, { left: "||", right: "or" }, { left: "!", right: "not" }, { left: "!=", right: "is not equal" }], hint: "Two bars mean “or”.", why: "These build bigger questions from small ones." },
    { type: "run", exam: true, prompt: "Skill check: what will it show?", lines: ["boolean rain = false;", "System.out.println(!rain);"], options: ["false", "true", "rain"], goal: "true", why: "! flips false into true." },
  ] },

  /* 7. Making decisions */
  { rounds: [
    { type: "watch", title: "if and else", say: "Watch which lines light up.", text: "if runs its block only when the question is true. Otherwise else runs.", lines: ["int battery = 15;", "if (battery < 20) {", "  System.out.println(\"Charge me\");", "} else {", "  System.out.println(\"All good\");", "}"] },
    { type: "run", prompt: "Which message appears?", lines: ["int score = 40;", "if (score >= 50) {", "  System.out.println(\"Pass\");", "} else {", "  System.out.println(\"Try again\");", "}"], options: ["Pass", "Try again", "Pass\nTry again"], goal: "Try again", hint: "Is 40 at least 50?", why: "The question is false, so else runs." },
    { type: "run", prompt: "Make it say Sunny", lines: ["int clouds = 1;", "if (clouds ___ 3) {", "  System.out.println(\"Sunny\");", "} else {", "  System.out.println(\"Grey\");", "}"], bank: [">", "<", "=="], answer: ["<"], goal: "Sunny", hint: "1 is smaller than 3.", why: "clouds < 3 is true." },
    { type: "slider", prompt: "Reach gold", label: "stars", lines: ["int stars = {n};", "if (stars > 7) {", "  System.out.println(\"Gold\");", "} else if (stars > 3) {", "  System.out.println(\"Silver\");", "} else {", "  System.out.println(\"Bronze\");", "}"], min: 0, max: 10, start: 5, answer: 8, goal: "Gold", hint: "You need more than 7.", why: "The first true question wins." },
    { type: "order", prompt: "Build the decision", items: ["int money = 5;", "if (money > 3) {", "  System.out.println(\"Buy\");", "}"], hint: "The box must exist before the question.", why: "Declare, ask, then act inside the braces." },
    { type: "mistake", prompt: "Spot the mistake", parts: ["int n = 4;", "if (n = 4) {", "  System.out.println(\"Four\");", "}"], wrong: 1, fixes: ["if (n == 4) {", "if n == 4 {", "if (n := 4) {"], fix: 0, hint: "Are we storing or asking?", why: "Comparing uses ==." },
    { type: "run", exam: true, prompt: "Skill check: what will it show?", lines: ["int x = 10;", "if (x % 2 == 0) {", "  System.out.println(\"even\");", "}", "System.out.println(\"done\");"], options: ["even", "done", "even\ndone"], goal: "even\ndone", why: "The last line runs either way, after the if." },
  ] },

  /* 8. Repeat with for */
  { rounds: [
    { type: "watch", title: "A loop repeats", say: "Count how often the middle line runs.", text: "for has three parts: start, keep going while, and step.", lines: ["for (int i = 1; i <= 3; i++) {", "  System.out.println(\"Lap \" + i);", "}"] },
    { type: "run", prompt: "What gets printed?", lines: ["for (int i = 0; i < 3; i++) {", "  System.out.println(i);", "}"], options: ["1\n2\n3", "0\n1\n2", "0\n1\n2\n3"], goal: "0\n1\n2", hint: "It starts at 0 and stops before 3.", why: "i takes 0, 1 and 2." },
    { type: "slider", prompt: "Ring the bell four times", label: "times", lines: ["for (int i = 0; i < {n}; i++) {", "  System.out.print(\"ding \");", "}"], min: 1, max: 8, start: 2, answer: 4, goal: "ding ding ding ding ", hint: "Count the dings.", why: "From 0 to below 4 is four turns." },
    { type: "run", prompt: "Count down from 3", lines: ["for (int i = 3; i ___ 0; i___) {", "  System.out.println(i);", "}"], bank: [">", "<", "++", "--"], answer: [">", "--"], goal: "3\n2\n1", hint: "Counting down makes i smaller.", why: "Keep going while i > 0, taking 1 away each turn." },
    { type: "run", prompt: "Add them all up", lines: ["int total = 0;", "for (int i = 1; i <= 4; i++) {", "  total += i;", "}", "System.out.println(total);"], options: ["4", "10", "1234"], goal: "10", hint: "1 + 2 + 3 + 4", why: "total grows each time round." },
    { type: "match", prompt: "Match each part of the loop", pairs: [{ left: "int i = 0", right: "where to start" }, { left: "i < 5", right: "when to keep going" }, { left: "i++", right: "what changes each turn" }], hint: "Start, test, step.", why: "Together they control how often the body runs." },
    { type: "blank", mono: true, exam: true, prompt: "Skill check: repeat five times", text: "___ (int i = 0; i < ___; i++) {\n  jump();\n}", answers: ["for", "5"], bank: ["if", "for", "4", "5"], why: "0, 1, 2, 3, 4 makes five turns." },
  ] },

  /* 9. Repeat with while */
  { rounds: [
    { type: "watch", title: "while keeps going", say: "Watch the fuel drop.", text: "while repeats as long as its question stays true.", lines: ["int fuel = 3;", "while (fuel > 0) {", "  System.out.println(\"Vroom\");", "  fuel--;", "}", "System.out.println(\"Stop\");"] },
    { type: "run", prompt: "How big does it get?", lines: ["int n = 1;", "while (n < 10) {", "  n = n * 2;", "}", "System.out.println(n);"], options: ["8", "10", "16"], goal: "16", hint: "1, 2, 4, 8 … keep going while below 10.", why: "8 is still below 10, so it doubles once more." },
    { type: "truefalse", prompt: "True or false?", statement: "If nothing changes inside a while loop, it can run forever.", answer: true, hint: "What would make the question false?", why: "Something must move the loop towards stopping." },
    { type: "mistake", prompt: "Why does it never stop?", parts: ["int i = 0;", "while (i < 3) {", "  System.out.println(i);", "  i--;", "}"], wrong: 3, fixes: ["  i++;", "  i = 0;", "  i * 1;"], fix: 0, hint: "Which way should i move?", why: "i must grow to reach 3." },
    { type: "slider", prompt: "Jump in steps to land on 12", label: "step", lines: ["int pos = 0;", "while (pos < 10) {", "  pos += {n};", "}", "System.out.println(pos);"], min: 1, max: 9, start: 5, answer: 4, goal: "12", hint: "Try jumps that divide 12.", why: "0, 4, 8, 12. Jumps of 3, 6 also land on 12." },
    { type: "order", prompt: "Print 1, 2, 3", items: ["int k = 1;", "while (k <= 3) {", "  System.out.println(k);", "  k++;", "}"], hint: "Print before you step on.", why: "Start at 1, show it, then add 1." },
    { type: "run", exam: true, prompt: "Skill check: what will it show?", lines: ["int c = 5;", "while (c > 2) {", "  c--;", "}", "System.out.println(c);"], options: ["3", "2", "0"], goal: "2", why: "It stops as soon as c > 2 is false." },
  ] },

  /* 10. Lists of things */
  { rounds: [
    { type: "watch", title: "An array is a row of boxes", say: "Positions start at zero.", text: "Square brackets pick one box by its position.", lines: ["int[] marks = {70, 85, 90};", "System.out.println(marks[0]);", "System.out.println(marks.length);"] },
    { type: "run", prompt: "Which one is picked?", lines: ["String[] pets = {\"cat\", \"dog\", \"fish\"};", "System.out.println(pets[1]);"], options: ["cat", "dog", "fish"], goal: "dog", hint: "Count from 0.", why: "pets[0] is cat, pets[1] is dog." },
    { type: "slider", prompt: "Find the treasure", label: "position", lines: ["String[] chest = {\"sock\", \"map\", \"rock\", \"gold\"};", "System.out.println(chest[{n}]);"], min: 0, max: 4, start: 0, answer: 3, goal: "gold", hint: "The first one is position 0.", why: "The fourth item sits at position 3." },
    { type: "run", prompt: "Change the second number to 9", lines: ["int[] nums = {1, 2, 3};", "nums[___] = ___;", "System.out.println(nums[1]);"], bank: ["1", "2", "9"], answer: ["1", "9"], goal: "9", hint: "The second box is position 1.", why: "nums[1] = 9 replaces the 2." },
    { type: "run", prompt: "Walk through the list", lines: ["int[] prices = {5, 10, 20};", "int sum = 0;", "for (int i = 0; i < prices.length; i++) {", "  sum += prices[i];", "}", "System.out.println(sum);"], options: ["20", "35", "3"], goal: "35", hint: "The loop visits every box.", why: "5 + 10 + 20 is 35." },
    { type: "choice", prompt: "What happens?", code: ["int[] a = {4, 5};", "System.out.println(a[2]);"], options: [{ label: "It shows 5" }, { label: "It shows 0" }, { label: "An error: no position 2" }], answer: 2, hint: "Which positions exist?", why: "Two boxes means positions 0 and 1 only." },
    { type: "blank", mono: true, exam: true, prompt: "Skill check: get the last colour", text: "String[] c = {\"red\", \"blue\"};\nSystem.out.println(c[c.___ - ___]);", answers: ["length", "1"], bank: ["size", "length", "0", "1"], why: "The last position is always length - 1." },
  ] },

  /* 11. Your own methods */
  { rounds: [
    { type: "watch", title: "A method is a named recipe", say: "Watch the code jump into the method and back.", text: "Write the steps once, then call them by name.", lines: ["static void wave() {", "  System.out.println(\"Wave!\");", "}", "wave();", "wave();"] },
    { type: "run", prompt: "Guess the output", lines: ["static int twice(int n) {", "  return n * 2;", "}", "System.out.println(twice(6));"], options: ["6", "12", "n * 2"], goal: "12", hint: "n becomes 6.", why: "return hands the answer back to the caller." },
    { type: "match", prompt: "Match the word to its job", pairs: [{ left: "void", right: "gives nothing back" }, { left: "return", right: "hands back a result" }, { left: "(int a)", right: "takes an input" }], hint: "void means empty.", why: "These describe what goes in and what comes out." },
    { type: "run", prompt: "Make it show 9", lines: ["static int add(int a, int b) {", "  ___ a + b;", "}", "System.out.println(add(4, ___));"], bank: ["return", "print", "5", "9"], answer: ["return", "5"], goal: "9", hint: "4 and what make 9?", why: "add gives back the sum of its two inputs." },
    { type: "mistake", prompt: "Spot the mistake", parts: ["static int half(int n) {", "  return n / 2;", "}", "System.out.println(half());"], wrong: 3, fixes: ["System.out.println(half);", "System.out.println(half(10));", "System.out.println(int half);"], fix: 1, hint: "The method expects a number.", why: "half needs one input to work on." },
    { type: "order", prompt: "Build a method, then call it", items: ["static void greet() {", "  System.out.println(\"Namaste\");", "}", "greet();"], hint: "Define the recipe, then use it.", why: "The call sits outside the method." },
    { type: "run", exam: true, prompt: "Skill check: what will it show?", lines: ["static int area(int w, int h) {", "  return w * h;", "}", "System.out.println(area(3, 5));"], options: ["8", "15", "35"], goal: "15", why: "3 * 5 is 15." },
  ] },

  /* 12. Basics challenge: everything so far */
  { rounds: [
    { type: "cards", title: "Warm up", say: "Flip through before the challenge.", cards: [["int", "a whole number"], ["String", "text"], ["if", "run only when true"], ["for", "repeat a set number of times"], ["array", "a row of boxes"], ["return", "hand back a result"]] },
    { type: "choice", prompt: "A café counts 3 orders, then 2 more. Which code keeps the total?", options: [{ label: "int orders = 3; orders += 2;" }, { label: "int orders = 3; orders = 2;" }, { label: "orders = 3 + 2" }], answer: 0, hint: "Add to what is already there.", why: "+= keeps the old value and adds to it." },
    { type: "run", prompt: "Count the even numbers", lines: ["int[] data = {3, 8, 5, 6};", "int evens = 0;", "for (int i = 0; i < data.length; i++) {", "  if (data[i] % 2 == 0) {", "    evens++;", "  }", "}", "System.out.println(evens);"], options: ["2", "4", "14"], goal: "2", hint: "Even numbers leave no remainder.", why: "8 and 6 are the even ones." },
    { type: "run", prompt: "Print only the big scores", lines: ["int[] scores = {40, 90, 75};", "for (int i = 0; i < scores.___; i++) {", "  if (scores[i] ___ 70) {", "    System.out.println(scores[i]);", "  }", "}"], bank: ["length", "size", ">", "<"], answer: ["length", ">"], goal: "90\n75", hint: "Big means more than 70.", why: "The loop checks each score in turn." },
    { type: "mistake", prompt: "The total comes out wrong. Why?", parts: ["int total = 0;", "for (int i = 1; i < 3; i++) {", "  total += i;", "}", "System.out.println(total); // should be 6"], wrong: 1, fixes: ["for (int i = 1; i <= 3; i++) {", "for (int i = 0; i < 3; i++) {", "for (int i = 1; i < 3; i--) {"], fix: 0, hint: "Does i ever reach 3?", why: "<= lets 3 join the sum." },
    { type: "order", prompt: "Find the biggest number", items: ["int[] v = {4, 9, 2};", "int best = v[0];", "for (int i = 1; i < v.length; i++) {", "  if (v[i] > best) { best = v[i]; }", "}", "System.out.println(best);"], hint: "Start with the first value as the best so far.", why: "Each new number replaces best only if it is bigger." },
    { type: "run", exam: true, prompt: "Final skill check", lines: ["static String grade(int m) {", "  if (m >= 60) {", "    return \"pass\";", "  }", "  return \"retry\";", "}", "System.out.println(grade(72));", "System.out.println(grade(45));"], options: ["pass\npass", "pass\nretry", "retry\npass"], goal: "pass\nretry", why: "72 reaches 60; 45 does not." },
  ] },
] };
