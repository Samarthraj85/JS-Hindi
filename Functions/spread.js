
// spread operator[...] is used to recall the value of array1 in array2


let array1=[1,2,3];
let array2=[5,6,7,...array1];
let array3=[...array1,...array2];
console.log(array2);
console.log(array3);

