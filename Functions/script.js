// function sum(a,b){
//     return a+b;
//     console.log(a+b);
// }
// sum(2,3);


// Functions with multiple arguments

function sum(...args){
    // console.log(args);

    let result= 0;
    for(let i=0;i<args.length;i++){
        result +=args[i];
    }
    console.log(result);
    
}

sum(2,3,5,7);//17
sum(2,3,5);//10
sum(2,3);//5