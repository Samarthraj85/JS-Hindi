//export keyword is used to use this file so that it gives permission to access it.
import { widthdraw } from './account.js';
export let name="Chirag";
let age=22;

 export function code(){
    console.log("Coding..."); 
    widthdraw(); 
}
export function widthdraw() {
    console.log("user widthraw function called...");
    
}
function cook(){
    console.log("Cooking...");  
}