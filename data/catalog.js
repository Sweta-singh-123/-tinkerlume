/* Subjects, courses and lesson names. color: any CSS colour. art: orbit | bars | tiles
   Java only for now. To add a course, add it here with lesson: "NAME" and define window.NAME
   in a data file (see data/java.js), then load that file in templates/lesson.html. */
window.CATALOG = [
  { id: "s4", name: "Programming", color: "#7a4fd0", courses: [
    { id: "java", title: "Java", art: "tiles", summary: "Watch your code run", lesson: "JAVA", units: [["Basics", 0], ["Core toolkit", 13], ["Objects", 22], ["Real programs", 30]], lessons: [
      "What is code?", "Show it on screen", "Boxes that hold values", "Changing a value", "Number skills", "Working with words", "True or false",
      "Making decisions", "Repeat with for", "Repeat with while", "Lists of things", "Your own methods", "Basics challenge",
      "Decimals and casting", "Text tools", "The switch", "Combining conditions", "Loops inside loops", "break and continue",
      "Grids", "ArrayList", "HashMap",
      "Classes and objects", "Constructors", "Methods on objects", "Keeping data safe", "static", "Inheritance", "Overriding", "Interfaces",
      "Exceptions", "StringBuilder", "Recursion", "enum and record", "Lambdas", "Streams", "Java finale"],
    about: [["1·2·3", "Give a robot instructions"], ["print", "Make the computer speak"], ["int x", "Store a value"], ["x += 1", "Update what you stored"], ["7 % 2", "Sums and remainders"],
      ['"abc"', "Join and measure text"], ["==", "Ask yes or no"], ["if", "Choose a path"], ["for", "Repeat a set number of times"],
      ["while", "Repeat until it stops"], ["[ ]", "Many values in a row"], ["run()", "Name your own steps"], ["★", "Use the basics together"],
      ["3.14", "Numbers with a point"], ["charAt", "Look inside words"], ["case", "One value, many paths"], ["&& ||", "Bigger questions"],
      ["for²", "Rows of rows"], ["skip", "Leave early or skip"], ["[ ][ ]", "Rows and columns"], ["add()", "A list that grows"], ["key", "Look up by name"],
      ["class", "Draw a blueprint"], ["new", "Set up an object"], ["obj.go", "Objects that act"], ["private", "Guard your data"], ["static", "Shared by all"],
      ["extends", "Build on a parent"], ["@Over", "Same call, new answer"], ["impl", "Keep a promise"],
      ["try", "Handle what goes wrong"], ["append", "Build text in steps"], ["f(f())", "A method calling itself"], ["enum", "Fixed choices and data"],
      ["->", "Tiny functions"], ["map", "Data in a pipeline"], ["★★", "Everything together"]] } ] },
];
