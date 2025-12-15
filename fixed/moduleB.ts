// fixed/moduleB.ts
import { configB } from './config.js';

console.log('Module B is being loaded...');
console.log('Config B:', configB);

export function greetFromB() {
  console.log('Hello from Module B!');
  console.log('Config B:', configB);
  // No longer calls sayHi - eliminates circular dependency
}

export function sayHello() {
  console.log('Hello from B!');
}