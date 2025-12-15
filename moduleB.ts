// moduleB.ts
import { sayHi, configA } from './moduleA.js';

console.log('Module B is being loaded...');
console.log('Trying to access configA during initialization:', configA);

export const configB = {
  name: 'Module B',
  version: '1.0.0',
  dependency: configA?.name || 'undefined'
};

export function greetFromB() {
  console.log('Hello from Module B!');
  console.log('Config B:', configB);
  sayHi();
}

export function sayHello() {
  console.log('Hello from B!');
}