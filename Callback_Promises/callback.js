// function maxValue(array, callback){
//     let largest=array[0];
//     for(let i=0;i<array.length;i++){
//         if (array[i] > largest) {
//             largest=array[i];
//         }
//     }
//     callback(largest)
// }

// function display(value){
//     console.log(`The Largest Value is : ${value}`)
// }

// const array=[1,2,4,8,9,3,6]
// maxValue(array,display)

//Example #02
function mapArray(array,callback){
    for(let i=0;i<array.length;i++){
        callback(array[i])
    }
}
function double(element){
    element=element*2;
    array2.push(element);
}
const array2=[];
const array=[1,2,8,4,9,3,6]
mapArray(array,double)
console.log(array2)

//callback hell

function add(a,b,callback){
    var sum=0;
    sum=a+b;
    console.log("The sum is : ",sum)
    callback(sum)
}
function sub(a,b,callback){
    var sub=0;
    sub=a-b;
    console.log("The Sub is : ",sub)
    callback(sub)
}
function mul(a,b,callback){
    var mul=1;
    mul=a*b;
    console.log("The Mul is : ",mul)
    callback(mul)
}
function div(a,b){
    var div=0;
    div=a/b;
    console.log("The Div is : ",div)
}

add(10,2,sum=>{
    sub(sum,5,sub=>{
        mul(sub,8,mul=>{
            div(mul,2);
        })
    })
})

//Promises
function add1(a,b){
    return promise=new Promise((resolve,reject)=>{
        var sum=0;
        sum=a+b;
        resolve(sum);
    })
}
function sub1(a,b){
    return promise=new Promise((resolve,reject)=>{
        var sub=0;
        sub=a-b;
         resolve(sub);
    })
}
function mul1(a,b){
    return promise=new Promise((resolve,reject)=>{
        var mul=1;
        mul=a*b;
         resolve(mul);
    })
}
function div1(a,b){
    return promise=new Promise((resolve,reject)=>{
        var div=0;
        div=a/b;
         resolve(div);
    })
}

add1(10,5)
.then(sum=>sub1(sum,2))
.then(sub1=>mul1(sub1,2))
.then(mul1=>div1(mul1,2))
.then(result1=>{
    console.log("Total Result is :",result1)
})


