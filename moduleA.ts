// moduleA.ts
import { greetFromB } from './moduleB.js';

console.log('Module A is being loaded...');

export const configA = {
  name: 'Module A',
  version: '1.0.0'
};

export function greetFromA() {
  console.log('Hello from Module A!');
  console.log('Config A:', configA);
  greetFromB();
}

export function sayHi() {
  console.log('Hi from A!');
}