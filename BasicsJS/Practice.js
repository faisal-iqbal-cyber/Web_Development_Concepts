//Variable
let b=30
console.log(typeof b);
console.log("Hello World")
//object
const person={//person is object
    name:"Faisal",
    age:22,
    adress:{//nested Object
        city:"lahore"
    }
}
console.log(person.name)
console.log(person.adress.city)//accessing nested object by refernce 
console.log(person.age)
person.age=14//updatation value here
console.log(person.age)
delete person.name //delete any value
console.log(person.name)
Object.freeze(person)//this will freeze mean no changing will be occur in that object but we can change values of nested objects (bcz it deal shallow )
person.age=15//updatation value here(after freeze it will not freeze)
person.adress.city="Karachi"
console.log(person.age)//updation of city
console.log(person.adress.city)//here adress of city will be changed even after freeze bcz freeze work with shallow
delete person.age //there will be no deletion occur because we have freeze that object so thats why we can't change it 
console.log(person.age)

//------------------------------Arrays-----------------------------

const arrFirst=[12,32,56,54]
const arr2=[1,3,6,4]
const result=arrFirst.push(23)//this will add value at last of array
console.log(arrFirst)
const result1=arrFirst.pop()//this will remove value from last
console.log(arrFirst)
console.log(result1)//the result1 contain the value that we have poppped from aaray
const res=arrFirst.concat(arr2)
console.log(res)
//-------------------Nested arrys--------------------------
const arr3=[23,45,[23,[456]]]//nested array
const result4=arr3.flat(Infinity)//here value mean no. of array that we wanbt to make flat
console.log(result4)
const len =arr3.length//check length of array
console.log(len)


