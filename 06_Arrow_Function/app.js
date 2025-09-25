function sum(a,b){
    return a+b;
}
 

//arrow Function
let sumA = (a,b)=>{
    return a+b;
}

//this is function is only valid by which the condition is only one line and gives return
let sumB = (a,b)=> a+b;

console.log(sumA(5,3));
console.log(sum(2,3));
console.log(sumB(6,3));
