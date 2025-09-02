console.log("------------Programming to JavaScript----------------");
//let , var, const these atre the variables which is being used in JS
//DataTypes
//Number, Object, Boolean, String , Undefined, null
//Number Datatypes
let a = 12;
let b = 2.4;

console.log("Value of a is: ",a," and the value of b is: ",b);
//String Datatypes
let c = "Faisal Iqbal";
let d = c +' s/o Liaqat Ali Sajid';
console.log(d)
//Boolean Datatypes
let islogged = true;
let haspaid = false;

if(!islogged && haspaid){
    console.log("Failed to Login!!")
}else{
    console.log("Successfully Loggedin!!")
}

//BigInt this is used vary large value beyond to number
let n1=221370186
console.log(typeof n1)//number
let n2=123456789098765432167666n       //instead of using n you can typecast BigInt("123456789098765432167666");
console.log(typeof n2)//BigInt

//Object
let obj ={
    Name: "Faisal",
    Roll_no:221370186,
    Program: "BSCS",
    Semester: "6th"
}
console.log("The Name of Student is: ",obj.Name,"\nThe Roll Np. of Student is: ",obj.Roll_no,"\nThe Program is: ",obj.Program,"\nThe Semester is: ",obj.Semester);
console.log(obj);

//Undefined Datatype
let adress;
console.log(adress);
console.log(typeof adress);
//null
let box = null;
console.log("The Box having ",box,"in it")
console.log(typeof box)

//all in one object
let product = {
    id: 1,                      // Number
    name: "Smart Watch",        // String
    inStock: true,              // Boolean
    description: undefined,     // Undefined (not added yet)
    discount: null              // Null (currently no discount)
  };
  
  console.log(product);

//freeze the object(No Changing will be occur after freezing object)
Object.freeze(product)
product.name="Faisal Iqbal"
console.log(product.name)

//we can make our object clone to make changes(changed sucessfully but clone)
let product2={...product};
console.log("Currently name is: ",product2.name)
product2.name="Saqib";
console.log("Name has been changed to: ",product2.name)

//----------Arrays-----------------
let array=[1,"Faisal",'h',true,"Saqib"];
console.log(array)
//push
let v=array.push(10)
console.log(v)//holding length of string
console.log(array)
//pop
let v2=array.pop()
console.log(v2)//hoding value
console.log(array)

//unshift  this will add value at the start of array
array.unshift(false)
console.log(array)

//splice (add value inside the array where you want to add )
let array1 =["Faisal","Saqib","Newton","Bajwa"]
console.log(array1)

array1.splice(2,0,"Jeero")//(index where want to add, how many items wonna delete, the value that you want to add )
console.log(array1)

//join() function this will join the array elements through any seperator
let arr1=[1,2,3,4]
let arr3=arr1.join("-")
console.log(arr3)

//flat() function this will combine the nested arrays into single array
let arr4=[1,2,[3,4,[5,6,[7]]]];//nested array
let arr5=arr4.flat(Infinity)
console.log(arr5)

//concat() this is used to combine the arrays or strings
let r1=["Apple","Banana","Peach","Orange"]
let r2=[100,200,300,400]
let combine = r1.concat(r2) 
console.log(combine)

//length this bis used to find the length (it should be used without braces)
let length = r2.length
console.log(length)

//while loop
let count =1;
let singleLineResult="";
while(count<=10){
    singleLineResult+= count+" "
    count++
}
console.log(singleLineResult)
//or another technique
let count1 = 1;
let nums = [];

while (count1 <= 10) {
  nums.push(count1);
  count1++;
}

console.log(nums.join(" "));

//User Input
const readline= require("readline");
const rl=readline.createInterface({
    input:process.stdin,
    output:process.stdout
});
let loopCount=0;

rl.question("Enter No. of Count: ",function(loopCount){//the variable inside the function have the user input we don't need to declare or initilize it before it is automatically define when user give input and then we use that variable just inside the fuction. if you want to use it outside the function you have to store it in anoyher variable
    loopCount = Number(loopCount);//String------>Number
    for(let i= 0; i<loopCount; i++){
        console.log(i+1);
    }
})








