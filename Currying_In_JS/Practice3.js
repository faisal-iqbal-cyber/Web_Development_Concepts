//currying function by classic way
function sum(a){
    return function(b){
        return function(c){
            return a+b+c;
        }
    }

}
console.log("The sum is : ",sum(1)(2)(3));
//currying function by using Arrow function(ES6)
const multiply=(a)=>{
    return (b)=>{
        return(c)=>{
            return a*b*c;
        }
    }

}
console.log("The Product is : ",multiply(2)(3)(4));
//Example#02 using Arrow Functions
const name1=(a)=>{
    return (b)=>{
        return (c)=>{
            return `My First Name is ${a}, and My Middle Name is ${b}, Last name is ${c}`;
        }
    }
}
console.log(name1("Faisal")("_")("Iqbal"));
//Closures in JavaScript
function counter(){
    var count=0;
    function inner(){
        count++;
        console.log(count);
    }
    return inner;
}
const myclosure= counter();//it remembers outer variable after outerfunction ends
myclosure();// it is responsible for executing of inner function
myclosure();
myclosure();

