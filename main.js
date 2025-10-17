import { LinkedList } from "./linkedList.js";

let list = new LinkedList();

list.append("dolphin");
list.prepend("turtle");
list.insertAt("octopus", 1);
list.removeAt(2);
list.pop();

console.log(list.toString()); // Expected: (turtle) -> null

console.log(list.size()); // Expected: 1

console.log(list.find("turtle")); // Expected: 0
console.log(list.find("dolphin")); // Expected: null

console.log(list.contains("turtle")); // Expected: true
console.log(list.contains("dolphin")); // Expected: false;

console.log(list.at(0)); // Expected: turtle
