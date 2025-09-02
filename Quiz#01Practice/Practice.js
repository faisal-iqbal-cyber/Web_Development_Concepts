// const readline =require('readline');
// const r1=readline.createInterface({
//     input:process.stdin,
//     output:process.stdout
// })
// r1.question("Enter The Name of Country : ",function(country){
//     r1.question("Enter the Population : ",function(population){
//         r1.question("Enter the Capital : ",function(capital){
//             describeCountry(country,population,capital);
//             r1.close();
//         })
//     })
// })
// function describeCountry(country, population,capital){
//     console.log(`The ${country} has ${population} population in ${capital}`)
// }

//Currying Functions
// function sum(a,b,c) {
//     return a+b+c
    
// }
// console.log(sum(1,2,3));
//normal + arrow function
// function sum1(a){
//     return (b)=>{
//         return (c)=>{
//             return a+b+c;
//         }
//     }
// }
// console.log(sum1(5)(12)(10));
// //pure arrow function
// const sum2=(a)=>{
//     return (b)=>{
//         return (c)=>{
//             return a+b+c;
//         }
//     }
// }
// console.log(sum2(11)(11)(11));

// //closure Functions

// function outer() {
//     var count =0;
//     return function inner(){
//         count++;
//         console.log(count);
//     }
// }
// const result=outer();
// result();
// result();
// result();
// result();
// //through arrow function
// const fun2=()=>{
//     var message="I am Outer Scope ";
//     return ()=>{
//         console.log(message);
//     }
// }
// const result1=fun2();
// result1();
// result1();
// result1();

//Synchronous and Asynchronous
// console.log("Line1")
// console.log("Line2")
// setTimeout(() => {
//     console.log("Line3")
// }, 2000);

// setTimeout(() => {
//     const add=(a,b)=>{
//         return a+b;
//     }
//     console.log(add(5,5));
// }, 1000);
   
// const sub=(a,b)=>{
//     return a-b;

// }
// console.log(sub(10,5));
// //hell
// setTimeout(() => {
//     function Hello(name,callback){
//         console.log(name)
//         callback();
        
//     }
//     Hello("Hello World!!",goodbye);
// }, 500);

// function goodbye(){
//     console.log("Good Bye!!")
// }

// //callback hell
// function add1(a,b,callback){
//     var sum=0;
//     sum=a+b;
//     console.log("The sum of a and b are : ",sum);
//     callback(sum);
// }
// function sub1(a,b,callback){
//     var sub=0;
//     sub=a-b;
//     console.log("The substraction of a and b are : ",sub);
//     callback(sub);
// }
// function mul1(a,b){
//     var mul=0;
//     mul=a*b;
//     console.log("The Multiplication of a and b are : ",mul);
// }
// add1(10,12,sum=>{
//     sub1(sum,5,sub=>{
//         mul1(sub,10);

        
//     })
// })
//Promises
const mypromise=new Promise((resolve,reject)=>{
    var Sucess=true;

    if(Sucess){
        resolve("Sucessfully Promise!!");
    }else{
        reject("Not Sucessfull Promise!!")
    }


})

// mypromise
// .then(data=>{
//     console.log(data);
//     return'Yes Yes baba Promise is sucessfull';
// })
// .then(data1=>{
//     console.log(data1);
// })
// .catch(error=>{
//     console.log(error)
// })
//Call hell by using Promises
function add2(a, b) {
    return new Promise((resolve) => {
        var sum = a + b;
        console.log("The sum of a and b are : ", sum);  // This should print the sum immediately
        resolve(sum);  // Resolving the sum for further use in the chain
    });
}

function sub2(a, b) {
    return new Promise((resolve) => {
        var sub = a - b;
        console.log("The subtraction of a and b are : ", sub);  // Logs subtraction
        resolve(sub);
    });
}

function mul2(a, b) {
    return new Promise((resolve) => {
        var mul = a * b;
        console.log("The multiplication of a and b are : ", mul);  // Logs multiplication
        resolve(mul);
    });
}

// Promise chaining
add2(10, 30)
    .then(sum => sub2(sum, 10))  // First call to sub2 using sum
    .then(sub => mul2(sub, 20))  // Then call to mul2 using sub
    .then(result2 => {
        console.log("total result is : ", result2);  // Finally logging the total result
    });










