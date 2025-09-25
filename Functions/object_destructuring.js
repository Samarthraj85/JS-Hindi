// let book={
//     name:"Advance JS",
//     page:200,
//     price:150
// };

//same as array destructuring if value is not provided for array's element it is undefined

//

// let{name,page,price}=book;
//if we have to change the name of varaible in an array so we have to {old_name : new_name}

// let{name:title,page,price}=book;

// console.log(title);


//nested object
let book={
    name:"Advance JS",
    page:200,
    price:150,
    
    publication:{
        pub_name:"tech_gun",
        year:2021
    }
};
let {name,page,publication:{pub_name :pub,year}}=book;
console.log(pub);



