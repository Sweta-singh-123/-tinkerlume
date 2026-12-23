/* Subjects, courses and lesson names. color: any CSS colour. art: orbit | bars | tiles
   Java only for now. To add a course, add it here with lesson: "NAME" and define window.NAME
   in a data file (see data/java.js), then load that file in templates/lesson.html. */
window.CATALOG = [
  { id: "s4", name: "Programming", color: "#7a4fd0", courses: [
    { id: "java", title: "Java Basics", art: "tiles", summary: "Watch your code run", lesson: "JAVA", lessons: [
      "Show it on screen", "Boxes that hold values", "Changing a value", "Number skills", "Working with words", "True or false",
      "Making decisions", "Repeat with for", "Repeat with while", "Lists of things", "Your own methods", "Final challenge"] } ] },
];
