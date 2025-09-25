// in this file we have to import the variable or function either all by their names or collectively by *;


import * as usr from './module/user.js';
// import { name,widthdraw } from './module/user.js';
// import { code } from './module/user.js';
import { widthdraw as wd, deposit } from './module/account.js';

// we can also rename the function within import portion
console.log(usr.name);
usr.code();
// widthdraw();
wd();
deposit();
