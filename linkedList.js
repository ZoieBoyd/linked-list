import { Node } from "./node.js";

export class LinkedList {
   constructor() {
      this.head = null;
   }

   append(value) {
      const node = new Node(value, null);
      if (this.head) {
         this.tail.nextNode = node;
      } else {
         this.head = node;
      }
      this.tail = node;
   }

   prepend(value) {
      const node = new Node(value, this.head);
      this.head = node;
      if (!this.tail) this.tail = node;
   }

   size() {
      let count = 0;
      let currentNode = this.head;
      while (currentNode) {
         count++;
         currentNode = currentNode.nextNode;
      }
      return count;
   }

   getHead() {
      return this.head;
   }

   getTail() {
      return this.tail;
   }

   at(index) {
      let currentNode = this.head;
      for (let i = 0; i < index; i++) {
         currentNode = currentNode.nextNode;
         if (!currentNode) return console.error(`Index ${index} does not exist in this list`);
      }
      return currentNode;
   }

   pop() {
      if (!this.head) return console.error("List is empty");
      let currentNode = this.head;
      if (currentNode.nextNode) {
         while (currentNode.nextNode.nextNode) {
            currentNode = currentNode.nextNode;
         }
         currentNode.nextNode = null;
         this.tail = currentNode;
      } else {
         this.tail = null;
         this.head = null;
      }
   }

   contains(value) {
      let currentNode = this.head;
      while (currentNode) {
         if (currentNode.value === value) {
            return true;
         }
         currentNode = currentNode.nextNode;
      }
      return false;
   }

   find(value) {
      let currentNode = this.head;
      let index = 0;
      while (currentNode) {
         if (currentNode.value === value) {
            return index;
         }
         index++;
         currentNode = currentNode.nextNode;
      }
      return null;
   }

   toString() {
      let currentNode = this.head;
      let str = "";
      while (currentNode) {
         str += `(${currentNode.value}) -> `;
         currentNode = currentNode.nextNode;
      }
      str += "null";
      return str;
   }

   insertAt(value, index) {
      let currentNode = this.head;
      for (let i = 0; i < index; i++) {
         currentNode = currentNode.nextNode;
         if (!currentNode) return console.error(`Index ${index} does not exist in this list`);
      }
      const next = currentNode.nextNode;
      currentNode.nextNode = new Node(value, next);
   }

   removeAt(index) {
      if (!this.head) return console.error("List is empty");
      if (index === 0) {
         this.head = this.head.nextNode;
         if (!this.head) this.tail = null; // If there was only one item in list
         return;
      }
      let currentNode = this.head;
      let previousNode = null;
      for (let i = 0; i < index; i++) {
         previousNode = currentNode;
         currentNode = currentNode.nextNode;
         if (!currentNode) return console.error(`Index ${index} does not exist in this list`);
      }
      previousNode.nextNode = currentNode.nextNode;
      currentNode.nextNode = null;
   }
}
