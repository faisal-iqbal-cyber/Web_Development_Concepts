//simple function
function add(a,b){
    return a+b;
}
console.log(add(2,4));

//arrow function
const add1=(a,b)=>a+b;
console.log(add1(4,6));

//
//in argument function parameters are accessed in function without passing
function add2(){
    console.log(arguments)
}
add2(4,10);

//in arrow function parameters are acessed in function without passing (sepread operator)
const add3=(...num)=>{
    console.log(num);
}
add3(10,20);
   
//currying functions
function  sum(a){
    return function(b){
        return function(c){
            return a+b+c;
        }
      
    }
}
const first=sum(2);
const second=first(3);
console.log(second(4));
//other currying function
function sum1(a){
    return function(b){
        return a+b;
    }
}
const first1=sum(6);
const second1=first(6);
console.log(second1);

//closure
function outer() {
    let count = 5;
    function inner() {
        count++;
        console.log(count);
    }
    return inner;
     
}
const counter = outer();//now counter will responsible for execution of inner
counter();//here inner is calling
counter();//here inner is calling
counter();//here inner is calling






