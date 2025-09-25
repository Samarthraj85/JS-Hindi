let book=["Advanced JS",100,200,150];

// let name=book[0];
// let page=book[1];
// let price=book[2];

// let[name,page,price]=book;

let [name,page=500,price,publication]=book;
//if you define an extra variable in an array and not passing the value then it is undefined(value)

//we can also provide a default value to an array's element

// console.log(publication);
console.log(price);


//array within array
let student=["Chirag",22,95,["Maths",123]];
let[stu_name,age,marks,[subject,subcode]]=student;

console.log(subcode);






