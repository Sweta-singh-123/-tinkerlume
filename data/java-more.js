/* Java lessons 13-36, added after data/java.js. Same round types, written with short helpers. */
(function () {
  const W = (title, say, text, lines) => ({ type: "watch", title, say, text, lines });
  const E = (title, text, code) => ({ type: "explain", title, text, code });
  const K = (cards) => ({ type: "cards", title: "Quick recap", say: "Tap a card to flip it.", cards });
  const C = (prompt, code, options, answer, hint, why) => ({ type: "choice", prompt, ...(code ? { code } : {}), options: options.map((label) => ({ label })), answer, hint, why });
  const T = (statement, answer, hint, why) => ({ type: "truefalse", prompt: "True or false?", statement, answer, hint, why });
  const B = (prompt, text, answers, bank, why, hint) => ({ type: "blank", mono: true, prompt, text, answers, bank, why, hint });
  const O = (prompt, items, hint, why) => ({ type: "order", prompt, items, hint, why });
  const M = (prompt, pairs, hint, why) => ({ type: "match", prompt, pairs: pairs.map(([left, right]) => ({ left, right })), hint, why });
  const D = (prompt, zones, items, hint, why) => ({ type: "dragdrop", prompt, zones: zones.map(([id, label]) => ({ id, label })), items: items.map(([label, zone]) => ({ label, zone })), hint, why });
  const X = (prompt, parts, wrong, fixes, fix, hint, why) => ({ type: "mistake", prompt, parts, wrong, fixes, fix, hint, why });
  const R = (prompt, lines, options, goal, hint, why) => ({ type: "run", prompt, lines, options, goal, hint, why });
  const G = (prompt, lines, bank, answer, goal, hint, why) => ({ type: "run", prompt, lines, bank, answer, goal, hint, why });
  const S = (prompt, label, lines, min, max, start, answer, goal, hint, why) => ({ type: "slider", prompt, label, lines, min, max, start, answer, goal, hint, why });
  const exam = (round) => ({ ...round, exam: true, prompt: "Skill check: " + (round.prompt || "") });
  const out = "What will it show?";

  window.JAVA.lessons.push(...[

    /* ===== Core toolkit ===== */
    /* 13. Decimals and casting */
    [ E("Numbers with a point", "double holds decimals. (int) in front of a decimal cuts off everything after the point.", ["double price = 9.75;", "int whole = (int) price;   // 9"]),
      C("Which type holds 3.14?", null, ["int", "double", "boolean"], 1, "It has a decimal point.", "double is made for decimals."),
      C(out, ["System.out.println(7 / 2.0);"], ["3", "3.5", "4"], 1, "One side is a decimal.", "If either side is a double, the answer keeps the fraction."),
      C(out, ["double d = 8.9;", "System.out.println((int) d);"], ["9", "8", "8.9"], 1, "Casting cuts, it does not round.", "(int) drops .9 and keeps 8."),
      M("Match each expression to its result", [["7 / 2", "3"], ["7 / 2.0", "3.5"], ["(int) 7.9", "7"], ["Math.round(7.9)", "8"]], "Only round goes to the nearest.", "Whole-number division and casting both cut; Math.round rounds."),
      exam(B("store a price", "___ price = 4.50;", ["double"], ["int", "double", "String"], "4.50 has a decimal part.")) ],

    /* 14. Text tools */
    [ W("Looking inside text", "Positions start at zero.", "substring copies a piece of a word; length counts its letters.", ["String word = \"coding\";", "System.out.println(word.substring(0, 4));", "System.out.println(word.length());"]),
      R(out, ["String w = \"banana\";", "System.out.println(w.indexOf(\"n\"));"], ["2", "3", "4"], "2", "Count from 0 to the first n.", "b=0, a=1, n=2."),
      G("Make it show true", ["String city = \"Mumbai\";", "System.out.println(city.___(\"bai\"));"], ["contains", "equals", "indexOf"], ["contains"], "true", "Is bai somewhere inside?", "contains asks whether one text appears inside another."),
      C("How should two words be compared?", null, ["a == b", "a.equals(b)", "a = b"], 1, "== checks whether they are the same object.", "equals compares the letters themselves."),
      R(out, ["String name = \"Asha\";", "System.out.println(name.charAt(0) + \".\");"], ["A.", "a.", "Asha."], "A.", "charAt(0) is the first letter.", "The first character is A, then a dot is joined on."),
      exam(R("what will it show?", ["String s = \"Java\";", "System.out.println(s.toUpperCase().substring(1));"], ["AVA", "ava", "JAV"], "AVA", "", "Upper case first gives JAVA, then we start at position 1.")) ],

    /* 15. switch */
    [ E("One value, many paths", "switch compares a value with each case. With arrows, only the matching case runs.", ["int day = 2;", "switch (day) {", "  case 1 -> System.out.println(\"Mon\");", "  case 2 -> System.out.println(\"Tue\");", "  default -> System.out.println(\"?\");", "}"]),
      C(out, ["int size = 3;", "switch (size) {", "  case 1 -> System.out.println(\"S\");", "  case 2 -> System.out.println(\"M\");", "  default -> System.out.println(\"L\");", "}"], ["S", "M", "L"], 2, "No case matches 3.", "default catches everything else."),
      B("Complete the switch", "switch (grade) {\n  ___ 'A' -> System.out.println(\"Great\");\n  ___ -> System.out.println(\"Keep going\");\n}", ["case", "default"], ["case", "if", "default", "else"], "case names a value; default is the fallback.", "What are the two labels?"),
      T("In a switch, default runs when no case matches.", true, "Think of it as else.", "default is the fallback path."),
      C(out, ["String pet = \"cat\";", "String sound = switch (pet) {", "  case \"dog\" -> \"Woof\";", "  case \"cat\" -> \"Meow\";", "  default -> \"...\";", "};", "System.out.println(sound);"], ["Woof", "Meow", "..."], 1, "A switch can give back a value.", "The cat case hands \"Meow\" to sound."),
      exam(X("Spot the mistake", ["int n = 1;", "switch (n) {", "  case 1 -> System.out.println(\"one\")", "}"], 2, ["  case 1 -> System.out.println(\"one\");", "  case 1: -> System.out.println(\"one\")", "  1 -> System.out.println(\"one\");"], 0, "Statements need an ending.", "The statement needs its semicolon.")) ],

    /* 16. Combining conditions */
    [ W("The short if", "Watch which text is chosen.", "condition ? yes : no picks one of two values in a single line.", ["int marks = 72;", "String result = marks >= 40 ? \"pass\" : \"fail\";", "System.out.println(result);"]),
      R(out, ["int a = 4;", "int b = 9;", "System.out.println(a > b ? a : b);"], ["4", "9", "true"], "9", "Is 4 bigger than 9?", "The question is false, so b is chosen."),
      G("Let in teens only", ["int age = 15;", "if (age >= 13 ___ age <= 19) {", "  System.out.println(\"teen\");", "}"], ["&&", "||", "!"], ["&&"], "teen", "Both must be true.", "&& needs both sides."),
      S("Get the discount", "items", ["int items = {n};", "boolean member = false;", "System.out.println(member || items >= 5);"], 1, 8, 2, 5, "true", "You are not a member.", "|| needs only one true side."),
      D("Which are true when x is 10?", [["t", "true"], ["f", "false"]], [["x > 5 && x < 20", "t"], ["x > 5 && x > 50", "f"], ["x == 0 || x == 10", "t"], ["!(x == 10)", "f"]], "Work out each side first.", "&& needs both, || needs one, ! flips."),
      exam(R("what will it show?", ["int n = 6;", "System.out.println(n % 2 == 0 ? \"even\" : \"odd\");"], ["even", "odd", "true"], "even", "", "6 leaves no remainder.")) ],

    /* 17. Nested loops */
    [ W("A loop inside a loop", "Watch i and j.", "For every single turn of the outer loop, the inner loop runs from start to finish.", ["for (int i = 1; i <= 2; i++) {", "  for (int j = 1; j <= 3; j++) {", "    System.out.print(j);", "  }", "  System.out.println();", "}"]),
      R(out, ["int count = 0;", "for (int i = 0; i < 3; i++) {", "  for (int j = 0; j < 4; j++) {", "    count++;", "  }", "}", "System.out.println(count);"], ["7", "12", "4"], "12", "3 turns of 4.", "The inner body runs 3 x 4 times."),
      R("Which shape appears?", ["for (int i = 1; i <= 3; i++) {", "  for (int j = 0; j < i; j++) {", "    System.out.print(\"*\");", "  }", "  System.out.println();", "}"], ["***\n***\n***", "*\n**\n***", "***\n**\n*"], "*\n**\n***", "The inner limit is i.", "Each row is one star longer."),
      S("Print a row of 5", "width", ["for (int i = 0; i < {n}; i++) {", "  System.out.print(\"#\");", "}"], 1, 8, 2, 5, "#####", "Count the marks.", "The loop runs once per mark."),
      T("The inner loop finishes all its turns before the outer loop moves on.", true, "Watch the memory again.", "That is why the counts multiply."),
      exam(R("what will it show?", ["for (int i = 1; i <= 2; i++) {", "  for (int j = 1; j <= 2; j++) {", "    System.out.print(i * j + \" \");", "  }", "}"], ["1 2 2 4 ", "1 2 3 4 ", "2 4 "], "1 2 2 4 ", "", "i=1 gives 1, 2; i=2 gives 2, 4.")) ],

    /* 18. break and continue */
    [ W("Leave early or skip", "break stops the loop. continue skips one turn.", "Watch which numbers reach the screen.", ["for (int i = 1; i <= 6; i++) {", "  if (i == 2) continue;", "  if (i == 5) break;", "  System.out.println(i);", "}"]),
      R(out, ["for (int i = 0; i < 5; i++) {", "  if (i == 3) break;", "  System.out.print(i);", "}"], ["012", "0123", "01245"], "012", "break ends the whole loop.", "At 3 the loop stops."),
      G("Skip the number 3", ["for (int i = 1; i <= 4; i++) {", "  if (i == 3) ___;", "  System.out.print(i);", "}"], ["continue", "break", "return"], ["continue"], "124", "Only one turn is skipped.", "continue jumps to the next turn."),
      M("Match the keyword", [["break", "leaves the loop"], ["continue", "starts the next turn"], ["return", "leaves the method"]], "One is bigger than loops.", "Each one jumps to a different place."),
      T("continue ends the loop completely.", false, "That is another keyword.", "continue only skips the current turn."),
      exam(R("what will it show?", ["int sum = 0;", "for (int i = 1; i <= 10; i++) {", "  if (i % 2 == 1) continue;", "  if (i > 6) break;", "  sum += i;", "}", "System.out.println(sum);"], ["12", "30", "21"], "12", "", "Only 2, 4 and 6 are added.")) ],

    /* 19. Grids */
    [ W("Rows and columns", "First the row, then the column.", "A 2D array is an array of arrays.", ["int[][] grid = {{1, 2, 3}, {4, 5, 6}};", "System.out.println(grid[0][2]);", "System.out.println(grid[1][0]);"]),
      R(out, ["int[][] g = {{7, 8}, {9, 10}};", "System.out.println(g[1][1]);"], ["8", "9", "10"], "10", "Second row, second column.", "g[1] is {9, 10}; its position 1 is 10."),
      C("What does grid.length give?", ["int[][] grid = new int[3][4];"], ["12", "3", "4"], 1, "Count the rows.", "length counts rows; grid[0].length counts columns."),
      G("Pick the letter c", ["String[][] box = {{\"a\", \"b\"}, {\"c\", \"d\"}};", "System.out.println(box[___][___]);"], ["0", "1", "2"], ["1", "0"], "c", "c is in the second row.", "Row 1, column 0."),
      R("Add up the grid", ["int[][] g = {{1, 2}, {3, 4}};", "int sum = 0;", "for (int[] row : g) {", "  for (int v : row) {", "    sum += v;", "  }", "}", "System.out.println(sum);"], ["4", "10", "7"], "10", "Every value is visited.", "1 + 2 + 3 + 4."),
      exam(B("read row 0, column 1", "int value = grid[___][___];", ["0", "1"], ["0", "1", "2"], "Row comes first, then column.")) ],

    /* 20. ArrayList */
    [ W("A list that grows", "Watch the list in Memory.", "An array has a fixed size. An ArrayList can grow and shrink.", ["ArrayList<String> bag = new ArrayList<>();", "bag.add(\"pen\");", "bag.add(\"map\");", "System.out.println(bag.size());", "System.out.println(bag);"]),
      R(out, ["ArrayList<Integer> nums = new ArrayList<>();", "nums.add(5);", "nums.add(8);", "System.out.println(nums.get(1));"], ["5", "8", "2"], "8", "Positions start at 0.", "get(1) is the second item."),
      M("Match the method to its job", [["add(x)", "puts x at the end"], ["get(i)", "reads position i"], ["size()", "counts the items"], ["remove(i)", "takes position i out"]], "The names say what they do.", "These four cover most list work."),
      G("Make the list show [tea, cake]", ["ArrayList<String> order = new ArrayList<>();", "order.___(\"tea\");", "order.add(\"juice\");", "order.___(1, \"cake\");", "System.out.println(order);"], ["add", "set", "get"], ["add", "set"], "[tea, cake]", "The second gap replaces juice.", "set swaps the item at a position."),
      T("An ArrayList can hold int values directly as ArrayList<int>.", false, "Lists hold objects.", "Use the wrapper type: ArrayList<Integer>."),
      exam(R("what will it show?", ["ArrayList<String> a = new ArrayList<>();", "a.add(\"x\");", "a.add(\"y\");", "a.add(\"z\");", "a.remove(0);", "System.out.println(a.get(0) + a.size());"], ["y2", "x3", "x2"], "y2", "", "After removing x, y moves to position 0 and 2 items remain.")) ],

    /* 21. HashMap */
    [ E("Look things up by name", "A HashMap stores pairs: a key and its value. Ask with the key, get the value back.", ["HashMap<String, Integer> age = new HashMap<>();", "age.put(\"Ravi\", 21);", "int a = age.get(\"Ravi\");   // 21"]),
      C(out, ["HashMap<String, Integer> m = new HashMap<>();", "m.put(\"pen\", 10);", "m.put(\"pen\", 15);", "System.out.println(m.get(\"pen\"));"], ["10", "15", "25"], 1, "A key appears only once.", "Putting the same key again replaces the value."),
      C(out, ["HashMap<String, Integer> m = new HashMap<>();", "m.put(\"a\", 1);", "System.out.println(m.containsKey(\"b\"));"], ["true", "false", "null"], 1, "Was b ever put in?", "containsKey asks whether the key exists."),
      B("Save and read a score", "HashMap<String, Integer> s = new HashMap<>();\ns.___(\"Mia\", 90);\nSystem.out.println(s.___(\"Mia\"));", ["put", "get"], ["add", "put", "get", "read"], "Maps use put and get.", "Maps do not use add."),
      M("Pick the best container", [["names in order", "ArrayList"], ["phone number by name", "HashMap"], ["exactly 7 days", "array"]], "Do you look up by position or by name?", "Choose the container that fits how you search."),
      exam(C("what will it show?", ["HashMap<String, Integer> m = new HashMap<>();", "m.put(\"x\", 2);", "m.put(\"y\", 3);", "System.out.println(m.size() + m.get(\"y\"));"], ["5", "23", "6"], 0, "", "size is 2, the value is 3, and two numbers are added.")) ],

    /* ===== Objects ===== */
    /* 22. Classes and objects */
    [ E("A class is a blueprint", "The class says what every object has. new builds one real object from it.", ["class Dog {", "  String name;", "}", "Dog d = new Dog();", "d.name = \"Bruno\";", "System.out.println(d.name);"]),
      M("Match the word to its meaning", [["class", "the blueprint"], ["object", "one built thing"], ["field", "data inside an object"], ["new", "builds an object"]], "Think of a house plan and a house.", "One class can build many objects."),
      C(out, ["class Box {", "  int size;", "}", "Box a = new Box();", "Box b = new Box();", "a.size = 5;", "b.size = 9;", "System.out.println(a.size);"], ["5", "9", "14"], 0, "Each object keeps its own data.", "Changing b does not touch a."),
      C(out, ["class Box {", "  int size;", "}", "Box a = new Box();", "Box b = a;", "b.size = 7;", "System.out.println(a.size);"], ["0", "7", "error"], 1, "How many boxes were built?", "a and b point to the same object."),
      O("Create a car and show its colour", ["class Car {", "  String colour;", "}", "Car c = new Car();", "c.colour = \"red\";", "System.out.println(c.colour);"], "Blueprint, build, fill, show.", "You need the object before you can set its field."),
      exam(B("build a Book", "Book b = ___ ___();", ["new", "Book"], ["new", "class", "Book", "book"], "new followed by the class name builds an object.")) ],

    /* 23. Constructors */
    [ E("Setting up at birth", "A constructor has the class name and no return type. It runs when you use new.", ["class Cat {", "  String name;", "  Cat(String n) {", "    name = n;", "  }", "}", "Cat c = new Cat(\"Momo\");"]),
      C("Which one is a constructor for class Pen?", null, ["void Pen() { }", "Pen() { }", "new Pen { }"], 1, "No return type at all.", "A constructor is named like the class and returns nothing, not even void."),
      C(out, ["class Cup {", "  int ml;", "  Cup() {", "    ml = 250;", "  }", "}", "System.out.println(new Cup().ml);"], ["0", "250", "error"], 1, "The constructor runs first.", "ml is set as the object is built."),
      B("Use this to tell the two names apart", "class Pet {\n  String name;\n  Pet(String name) {\n    ___.name = name;\n  }\n}", ["this"], ["this", "new", "Pet", "self"], "this.name is the field; name alone is the parameter.", "Java's word for the current object."),
      X("Spot the mistake", ["class Bag {", "  int items;", "  void Bag(int n) { items = n; }", "}", "Bag b = new Bag(3);"], 2, ["  Bag(int n) { items = n; }", "  int Bag(int n) { items = n; }", "  new Bag(int n) { items = n; }"], 0, "Look at the return type.", "With void it is an ordinary method, not a constructor."),
      exam(C("what will it show?", ["class P {", "  int x;", "  P(int v) {", "    x = v * 2;", "  }", "}", "System.out.println(new P(4).x);"], ["4", "8", "0"], 1, "", "The constructor doubles 4.")) ],

    /* 24. Methods on objects */
    [ E("Objects can do things", "A method inside a class works with that object's own fields.", ["class Counter {", "  int count;", "  void tap() { count++; }", "}", "Counter c = new Counter();", "c.tap();", "System.out.println(c.count);   // 1"]),
      C(out, ["class Counter {", "  int count;", "  void tap() { count++; }", "}", "Counter c = new Counter();", "c.tap();", "c.tap();", "c.tap();", "System.out.println(c.count);"], ["1", "3", "0"], 1, "Count the taps.", "The same object remembers every call."),
      C(out, ["class Rect {", "  int w = 3;", "  int h = 4;", "  int area() { return w * h; }", "}", "System.out.println(new Rect().area());"], ["7", "12", "34"], 1, "Width times height.", "area uses the object's own fields."),
      D("Field or method?", [["f", "Field"], ["m", "Method"]], [["int speed;", "f"], ["void stop() { }", "m"], ["String colour;", "f"], ["int area() { return 0; }", "m"]], "Methods have round brackets.", "Fields store; methods act."),
      O("Define a method, then call it", ["class Lamp {", "  void on() { System.out.println(\"on\"); }", "}", "Lamp l = new Lamp();", "l.on();"], "Class first.", "The call needs an object."),
      exam(C("what will it show?", ["class Tank {", "  int fuel = 10;", "  void drive() { fuel -= 4; }", "}", "Tank t = new Tank();", "t.drive();", "t.drive();", "System.out.println(t.fuel);"], ["6", "2", "10"], 1, "", "Each drive takes 4 away.")) ],

    /* 25. Keeping data safe */
    [ E("private and getters", "private fields can only be used inside their class. Other code asks through methods.", ["class Wallet {", "  private int cash = 50;", "  public int getCash() { return cash; }", "}"]),
      C("What does private mean?", null, ["only this class can use it", "it can never change", "everyone can use it"], 0, "It limits who can see it.", "private hides the field from other classes."),
      M("Match the keyword or name", [["private", "hidden inside the class"], ["public", "usable from anywhere"], ["getAge()", "reads a value"], ["setAge(5)", "changes a value"]], "get reads, set writes.", "Getters and setters are the doorways."),
      C(out, ["class Acc {", "  private int bal = 100;", "  public void take(int n) {", "    if (n <= bal) bal -= n;", "  }", "  public int get() { return bal; }", "}", "Acc a = new Acc();", "a.take(500);", "System.out.println(a.get());"], ["-400", "100", "0"], 1, "Read the if inside take.", "The method refuses to take more than there is."),
      B("Write a getter", "class User {\n  private String name = \"Ira\";\n  public String getName() {\n    ___ ___;\n  }\n}", ["return", "name"], ["return", "print", "name", "getName"], "A getter returns the field.", "What should it hand back?"),
      exam(T("Keeping fields private lets a class check new values before storing them.", true, "", "A setter can refuse bad values.")) ],

    /* 26. static */
    [ E("Shared by everyone", "A static field belongs to the class itself, so all objects share one copy.", ["class Ticket {", "  static int sold = 0;", "  Ticket() { sold++; }", "}", "new Ticket();", "new Ticket();", "System.out.println(Ticket.sold);   // 2"]),
      C(out, ["class Fan {", "  static int total = 0;", "  Fan() { total++; }", "}", "new Fan();", "new Fan();", "new Fan();", "System.out.println(Fan.total);"], ["1", "3", "0"], 1, "One shared counter.", "Every constructor call adds to the same number."),
      C("How do you call a static method sum in class Math2?", null, ["Math2.sum()", "new sum()", "sum.Math2()"], 0, "Use the class name.", "Static members need no object."),
      D("One per class, or one per object?", [["s", "One, shared"], ["i", "One per object"]], [["static int count;", "s"], ["String name;", "i"], ["static double rate;", "s"], ["int age;", "i"]], "Look for the word static.", "static means shared."),
      T("A static method can use an object's fields without any object.", false, "Which object would it mean?", "Static methods have no current object."),
      exam(C("what will it show?", ["class Z {", "  static int s = 0;", "  int i = 0;", "  Z() { s++; i++; }", "}", "new Z();", "Z b = new Z();", "System.out.println(Z.s + \" \" + b.i);"], ["2 1", "1 1", "2 2"], 0, "", "s is shared; each object has its own i.")) ],

    /* 27. Inheritance */
    [ E("Building on another class", "extends gives a class everything its parent has, plus its own extras.", ["class Animal {", "  void eat() { System.out.println(\"yum\"); }", "}", "class Dog extends Animal {", "  void bark() { System.out.println(\"woof\"); }", "}", "Dog d = new Dog();", "d.eat();"]),
      B("Make Car a kind of Vehicle", "class Car ___ Vehicle { }", ["extends"], ["extends", "implements", "new", "static"], "extends means “is a kind of”.", "One class grows from another."),
      C(out, ["class A {", "  int n = 5;", "}", "class B extends A {", "  int twice() { return n * 2; }", "}", "System.out.println(new B().twice());"], ["5", "10", "error"], 1, "B has n too.", "B inherits the field n from A."),
      T("In Java a class can extend two classes at once.", false, "Think of one parent.", "A class has one direct parent, but it can implement many interfaces."),
      D("Which can a Dog do, if Dog extends Animal?", [["y", "Yes"], ["n", "No"]], [["use Animal's eat()", "y"], ["use its own bark()", "y"], ["use Cat's purr()", "n"], ["be stored as Animal", "y"]], "Cat is a different branch.", "A child gets its parent's members, not its sibling's."),
      exam(C("what does super(name) do?", ["class Kid extends Person {", "  Kid(String name) {", "    super(name);", "  }", "}"], ["calls the parent's constructor", "creates a second Kid", "deletes the name"], 0, "", "super refers to the parent class.")) ],

    /* 28. Overriding and polymorphism */
    [ E("Same call, different answer", "A child can replace a parent's method. Java uses the version of the real object.", ["class Animal {", "  String sound() { return \"...\"; }", "}", "class Cat extends Animal {", "  @Override", "  String sound() { return \"Meow\"; }", "}", "Animal a = new Cat();", "System.out.println(a.sound());   // Meow"]),
      C(out, ["class Shape {", "  String name() { return \"shape\"; }", "}", "class Circle extends Shape {", "  String name() { return \"circle\"; }", "}", "Shape s = new Circle();", "System.out.println(s.name());"], ["shape", "circle", "error"], 1, "What is the real object?", "The object is a Circle, so its method runs."),
      M("Match the idea", [["override", "child replaces a method"], ["overload", "same name, different inputs"], ["super.go()", "run the parent's version"]], "One is about parents, one about inputs.", "They sound alike but differ."),
      C(out, ["class A {", "  String hi() { return \"A\"; }", "}", "class B extends A {", "  String hi() { return super.hi() + \"B\"; }", "}", "System.out.println(new B().hi());"], ["A", "B", "AB"], 2, "super.hi() runs first.", "The parent gives A and the child adds B."),
      T("@Override asks the compiler to check that you really are replacing a method.", true, "It catches typing mistakes.", "A misspelt name then becomes an error."),
      exam(C("what will it show?", ["class P {", "  int pay() { return 10; }", "}", "class Q extends P {", "  int pay() { return 25; }", "}", "P[] staff = {new P(), new Q()};", "int sum = 0;", "for (P p : staff) sum += p.pay();", "System.out.println(sum);"], ["20", "35", "50"], 1, "", "Each object answers with its own method: 10 + 25.")) ],

    /* 29. Interfaces and abstract */
    [ E("A promise to provide", "An interface lists methods. A class that implements it must write them all.", ["interface Flyer {", "  String fly();", "}", "class Bird implements Flyer {", "  public String fly() { return \"flap\"; }", "}"]),
      B("Keep the promise", "class Robot ___ Walker {\n  ___ void walk() { }\n}", ["implements", "public"], ["extends", "implements", "public", "private"], "Interface methods are public, so the class must say public.", "Interfaces are implemented."),
      C(out, ["interface Greeter {", "  String greet();", "}", "class Hi implements Greeter {", "  public String greet() { return \"Hi!\"; }", "}", "Greeter g = new Hi();", "System.out.println(g.greet());"], ["Hi!", "greet", "error"], 0, "The object knows how to greet.", "g holds a Hi object."),
      T("You can create an object directly from an abstract class with new.", false, "It is unfinished on purpose.", "An abstract class must be extended first."),
      M("Match each to its description", [["interface", "a list of promises"], ["abstract class", "a half-built parent"], ["concrete class", "ready to use with new"]], "Which one can you build?", "They differ in how complete they are."),
      exam(C("what will it show?", ["abstract class Food {", "  abstract int cals();", "  String info() { return cals() + \" kcal\"; }", "}", "class Apple extends Food {", "  int cals() { return 95; }", "}", "System.out.println(new Apple().info());"], ["95 kcal", "kcal", "error"], 0, "", "The parent calls the method that the child filled in.")) ],

    /* ===== Real programs ===== */
    /* 30. Exceptions */
    [ E("When something goes wrong", "Code that might fail goes in try. If it fails, catch takes over.", ["try {", "  int x = 5 / 0;", "} catch (ArithmeticException e) {", "  System.out.println(\"cannot divide\");", "}"]),
      C(out, ["try {", "  int[] a = {1};", "  System.out.println(a[3]);", "} catch (Exception e) {", "  System.out.println(\"oops\");", "}"], ["1", "oops", "3"], 1, "Is there a position 3?", "The error jumps straight to catch."),
      C(out, ["try {", "  System.out.print(\"A\");", "} catch (Exception e) {", "  System.out.print(\"B\");", "} finally {", "  System.out.print(\"C\");", "}"], ["A", "AB", "AC"], 2, "finally always runs.", "No error, so B is skipped; C still runs."),
      M("Match the block", [["try", "code that may fail"], ["catch", "handles the failure"], ["finally", "runs either way"], ["throw", "raises an error"]], "Read them as English.", "Together they keep programs from crashing."),
      O("Catch a bad number", ["try {", "  int n = Integer.parseInt(\"ten\");", "} catch (NumberFormatException e) {", "  System.out.println(\"not a number\");", "}"], "Try first, then catch.", "\"ten\" is not written in digits."),
      exam(B("handle the error", "___ {\n  risky();\n} ___ (Exception e) {\n  System.out.println(\"failed\");\n}", ["try", "catch"], ["try", "if", "catch", "else"], "try and catch work as a pair.")) ],

    /* 31. StringBuilder */
    [ E("Building text step by step", "A String never changes. StringBuilder is made for adding piece by piece.", ["StringBuilder sb = new StringBuilder();", "sb.append(\"Ja\");", "sb.append(\"va\");", "System.out.println(sb);   // Java"]),
      C(out, ["StringBuilder sb = new StringBuilder(\"ab\");", "sb.append(\"c\").append(1);", "System.out.println(sb);"], ["abc", "abc1", "ab1"], 1, "Both appends happen.", "append can be chained and accepts numbers."),
      C(out, ["StringBuilder sb = new StringBuilder(\"stop\");", "System.out.println(sb.reverse());"], ["stop", "pots", "spot"], 1, "Read it backwards.", "reverse flips the order of the letters."),
      C(out, ["String s = \"hi\";", "s.toUpperCase();", "System.out.println(s);"], ["HI", "hi", "error"], 1, "Was the result saved?", "Strings never change; you must store the new one."),
      B("Join three letters", "StringBuilder sb = new ___();\nsb.___(\"a\").___(\"b\");", ["StringBuilder", "append", "append"], ["StringBuilder", "String", "append", "append", "add"], "StringBuilder uses append.", "It is not add."),
      exam(C("what will it show?", ["StringBuilder sb = new StringBuilder();", "for (int i = 1; i <= 3; i++) sb.append(i);", "System.out.println(sb.length() + \":\" + sb);"], ["3:123", "6:123", "123"], 0, "", "Three characters were added.")) ],

    /* 32. Recursion */
    [ W("A method that calls itself", "Watch it go down, then come back.", "It needs a stopping case, or it never ends.", ["static int sum(int n) {", "  if (n == 0) {", "    return 0;", "  }", "  return n + sum(n - 1);", "}", "System.out.println(sum(3));"]),
      R(out, ["static int fact(int n) {", "  if (n <= 1) {", "    return 1;", "  }", "  return n * fact(n - 1);", "}", "System.out.println(fact(4));"], ["10", "24", "4"], "24", "4 x 3 x 2 x 1.", "Each call multiplies by the smaller one."),
      C("What stops a recursion?", null, ["the base case", "a semicolon", "the main method"], 0, "It returns without calling again.", "Without a base case the calls never end."),
      R("What prints?", ["static void down(int n) {", "  if (n == 0) return;", "  System.out.print(n);", "  down(n - 1);", "}", "down(3);"], ["123", "321", "3210"], "321", "It prints before calling again.", "3, then 2, then 1; at 0 it stops."),
      G("Count the digits of a number", ["static int digits(int n) {", "  if (n < 10) return 1;", "  return 1 + digits(n ___ 10);", "}", "System.out.println(digits(4321));"], ["/", "%", "-"], ["/"], "4", "Remove the last digit.", "n / 10 drops one digit each time."),
      exam(R("what will it show?", ["static int pow(int b, int e) {", "  if (e == 0) return 1;", "  return b * pow(b, e - 1);", "}", "System.out.println(pow(2, 5));"], ["10", "32", "25"], "32", "", "2 multiplied by itself 5 times.")) ],

    /* 33. enum and record */
    [ E("Fixed choices and simple data", "enum lists the only allowed values. record is a short class for holding data.", ["enum Size { SMALL, LARGE }", "record Point(int x, int y) { }", "Point p = new Point(2, 5);", "System.out.println(p.x() + p.y());   // 7"]),
      C(out, ["enum Light { RED, AMBER, GREEN }", "System.out.println(Light.GREEN);"], ["2", "GREEN", "Light"], 1, "It prints its name.", "An enum value shows as its own name."),
      C(out, ["record User(String name, int age) { }", "User u = new User(\"Lee\", 30);", "System.out.println(u.name());"], ["Lee", "name", "30"], 0, "name() reads the name.", "A record gives you a reader method for each part."),
      M("Choose the right tool", [["days of the week", "enum"], ["a point with x and y", "record"], ["a game character that changes", "class"]], "Fixed list, fixed data, or changing things?", "Records do not change after creation."),
      B("Declare the choices", "___ Suit { HEART, SPADE }", ["enum"], ["enum", "record", "class", "switch"], "enum is short for enumeration.", "A fixed list of names."),
      exam(C("what will it show?", ["record Item(String n, int p) { }", "Item a = new Item(\"pen\", 5);", "Item b = new Item(\"pen\", 5);", "System.out.println(a.equals(b));"], ["true", "false", "pen"], 0, "", "Records compare their contents.")) ],

    /* 34. Lambdas */
    [ E("A tiny function as a value", "x -> x * 2 means: take x, give back x times 2.", ["ArrayList<Integer> n = new ArrayList<>(List.of(3, 1, 2));", "n.forEach(x -> System.out.print(x));   // 312"]),
      C("What does (a, b) -> a + b do?", null, ["adds two inputs", "compares two inputs", "declares two variables"], 0, "Look to the right of the arrow.", "Inputs on the left, result on the right."),
      C(out, ["List<String> names = List.of(\"Al\", \"Bo\");", "names.forEach(s -> System.out.print(s + \";\"));"], ["Al;Bo;", "AlBo", "s;s;"], 0, "It runs once for each name.", "forEach hands each item to the lambda."),
      C(out, ["ArrayList<Integer> n = new ArrayList<>(List.of(1, 2, 3, 4));", "n.removeIf(x -> x % 2 == 0);", "System.out.println(n);"], ["[2, 4]", "[1, 3]", "[1, 2, 3, 4]"], 1, "It removes the ones that answer true.", "Even numbers are removed."),
      B("Print every item", "items.___(item ___ System.out.println(item));", ["forEach", "->"], ["forEach", "for", "->", "=>"], "Java's arrow is ->.", "It is not the => used elsewhere."),
      exam(C("what will it show?", ["ArrayList<String> a = new ArrayList<>(List.of(\"pear\", \"fig\", \"apple\"));", "a.sort((x, y) -> x.length() - y.length());", "System.out.println(a.get(0));"], ["apple", "fig", "pear"], 1, "", "Sorting by length puts the shortest first.")) ],

    /* 35. Streams */
    [ E("A production line for data", "A stream passes items through steps: filter keeps some, map changes them, then you collect or count.", ["List<Integer> n = List.of(1, 2, 3, 4);", "int total = n.stream()", "  .filter(x -> x > 2)", "  .mapToInt(x -> x)", "  .sum();   // 7"]),
      M("Match the step", [["filter", "keeps some items"], ["map", "changes each item"], ["count", "says how many"], ["sorted", "puts them in order"]], "Each name is a verb.", "Steps chain one after another."),
      C(out, ["System.out.println(List.of(5, 8, 11).stream()", "  .filter(x -> x % 2 == 1)", "  .count());"], ["1", "2", "3"], 1, "How many are odd?", "5 and 11 are odd."),
      C(out, ["System.out.println(List.of(1, 2, 3).stream()", "  .map(x -> x * 10)", "  .toList());"], ["[1, 2, 3]", "[10, 20, 30]", "60"], 1, "map changes each one.", "Every number is multiplied by 10."),
      O("Keep long words and print them", ["List.of(\"go\", \"java\", \"code\").stream()", "  .filter(w -> w.length() > 2)", "  .map(w -> w.toUpperCase())", "  .forEach(w -> System.out.println(w));"], "Source, keep, change, finish.", "The finishing step comes last."),
      exam(C("what will it show?", ["System.out.println(List.of(\"bb\", \"a\", \"ccc\").stream()", "  .sorted()", "  .toList());"], ["[a, bb, ccc]", "[ccc, bb, a]", "[bb, a, ccc]"], 0, "", "Text sorts alphabetically.")) ],

    /* 36. Java finale */
    [ K([["class", "blueprint for objects"], ["private", "only inside the class"], ["extends", "inherit from a parent"], ["interface", "a list of promises"], ["try / catch", "handle errors"], ["stream", "process items in steps"]]),
      C("A library needs to find a book by its ID. What fits best?", null, ["HashMap", "int", "StringBuilder"], 0, "Look up by a key.", "A map finds a value from its key."),
      C(out, ["class Acc {", "  private int bal;", "  void add(int n) {", "    if (n > 0) bal += n;", "  }", "  int get() { return bal; }", "}", "Acc a = new Acc();", "a.add(50);", "a.add(-20);", "System.out.println(a.get());"], ["30", "50", "70"], 1, "Negative amounts are refused.", "Only 50 is added."),
      R("Find the largest score", ["int[] s = {12, 45, 7, 30};", "int best = s[0];", "for (int v : s) {", "  if (v > best) best = v;", "}", "System.out.println(best);"], ["12", "45", "30"], "45", "best only changes for bigger values.", "45 is the largest."),
      X("The total should be 6", ["int total = 0;", "int[] a = {1, 2, 3};", "for (int i = 1; i < a.length; i++) {", "  total += a[i];", "}", "System.out.println(total);"], 2, ["for (int i = 0; i < a.length; i++) {", "for (int i = 1; i <= a.length; i++) {", "for (int i = 0; i < 2; i++) {"], 0, "Which position is skipped?", "Starting at 0 includes the first value."),
      exam(C("what will it show?", ["interface Shape { int area(); }", "record Sq(int s) implements Shape {", "  public int area() { return s * s; }", "}", "List<Shape> all = List.of(new Sq(2), new Sq(3));", "int sum = 0;", "for (Shape x : all) sum += x.area();", "System.out.println(sum);"], ["5", "13", "25"], 1, "", "4 + 9 is 13.")) ],

  ].map((rounds) => ({ rounds })));
})();
