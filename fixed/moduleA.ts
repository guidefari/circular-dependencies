// fixed/moduleA.ts
import { configA } from './config.js';

console.log('Module A is being loaded...');

export function greetFromA() {
  console.log('Hello from Module A!');
  console.log('Config A:', configA);
  // No longer calls greetFromB - eliminates circular dependency
}

export function sayHi() {
  console.log('Hi from A!');
}