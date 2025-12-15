// main.ts
import { greetFromA } from './moduleA.js';
import { greetFromB } from './moduleB.js';

console.log('Starting the program...');

try {
  greetFromA();
} catch (error) {
  console.error('Error calling greetFromA:', error.message);
}

try {
  greetFromB();
} catch (error) {
  console.error('Error calling greetFromB:', error.message);
}