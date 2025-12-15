// fixed/main.ts
import { greetFromA, sayHi } from './moduleA.js';
import { greetFromB, sayHello } from './moduleB.js';

console.log('Starting the fixed program...');

greetFromA();
console.log('---');
greetFromB();
console.log('---');
sayHi();
console.log('---');
sayHello();