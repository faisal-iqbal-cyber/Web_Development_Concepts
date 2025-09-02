//Promises
//Example#01
// temp=12;

// function temp_conversion(temp,inputScale,outputScale){
//     const myPromise= new Promise((resolve,reject)=>{
//         if(inputScale="C" && outputScale=="F"){
//             resolve(`The Celsius from Fahrenhite :${temp*(9/5)+32}F`);
//         }else if(inputScale="F" && outputScale=="C"){
//             resolve(`The Fahrenhite from Conversion : ${(temp-32)*(5/9)}C`);
//         }else{
//             reject("Invalid input and output Scale")
//         }
       

//     })
//     return myPromise

// }
// temp_conversion(temp,"F","C")
// .then(result=>{
//     console.log(result)
// })
// .catch(error=>{
//     console.log(error)
// })
//Example #02
// function compteFactorial(num){
//     return myPmomise= new Promise((resolve, reject)=>{
//         let product=1;
//         if(typeof num!=="number" || num < 0 ){
//             reject("Input type should be Number")
//         }else if(num > 0 || typeof num==="number"){
//             for(let i=1;i<=num;i++){
//                 product *= i;
//             }
//             resolve(product)       
//         }
//     })
// }
// compteFactorial(3)
// .then(result=>{
//     console.log(result)
// })
// .catch(error=>{
//     console.log(error)
// })
//Example# 03
function compteFactorial(num){
    return myPmomise= new Promise((resolve, reject)=>{
    setTimeout(()=>{
    
        let product=1;
        if(typeof num!=="number" || num < 0 ){
            reject("Input type should be Number")
        }else if(num > 0 || typeof num==="number"){
            for(let i=1;i<=num;i++){
                product *= i;
            }
            resolve(product)       
        }
    },3000)
    })

       
        
}
async function factorial(){
    console.log("Facorial is Proceeding!!")
    await compteFactorial(3)
    .then(result=>{
        console.log(result)
    })
    .catch(error=>{
        console.log(error)
    })
    console.log("Facorial Done!!")
}
factorial()





