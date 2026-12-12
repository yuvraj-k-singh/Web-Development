//Default Import
console.log(`Default Import`);
import userObject from './test.js';
console.log(userObject);

//Named Import
console.log(`\nNamed Import`);
import {add} from './test.js';  //-> Single named import
console.log(`Sum of 1 and 2: ${add(1,2)}`);
console.log(`Sum of 8 and 9: ${add(8,9)}`);

import {value1, value2, value3} from './test.js'; //-> Multiple named import
console.log(`Value of 1, 2, 3 is: ${value1}, ${value2}, ${value3}`);

import {test as admin} from './test.js';
console.log(`Renamed named variable: ${admin}`);