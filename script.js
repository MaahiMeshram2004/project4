// finde largest number

// let num=[1,23,45,56,78]
// let gretest=[]
// for(let i=0;i<=num.length-1;i++){
//  if(num[i]>gretest){
//      gretest=num[i]
//  }
// }
// console.log(gretest)

// find smallest number

// let num=[8,6,9,35,]
// let smallest=num[0]
// for(let i=0;i<=num.length-1;i++){
//     if(num[i]<smallest){
//     smallest=num[i]
//     }
// }
// console.log(smallest)

// sum of all the numbers

let num = [1, 2, 3];
let sum = 0;

for (let i = 0; i < num.length; i++) {
    let n = num[i];

    while (n > 0) {
        let ld = n % 10;   // last digit
        sum = sum + ld;
        n = Math.floor(n / 10);
    }
}

console.log(sum);