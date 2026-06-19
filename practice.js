/*let numberS1= [1,2,3,4,5,6,7,8,9,10]
let numberS2= [11,12,13,14,15,16,17,18,19,20]

function mergeArrays(S1,S2){
const combined = [...S1, ...S2];
return combined
}
console.log(mergeArrays(numberS1,numberS2))

let book = {
   title: "Wimpy Kid",
   author: "Jeff Kinney",
   year: 2009,
   getSummary: function () {
    return this.title + " " + this.author;
   }
};
console.log(book.getSummary());*/

let dividend= 10
let divisor= 2
function divide(dividend, divisor){
if (divisor == 0){
throw new Error("Invalid number")
}
console.log(dividend / divisor)
}
console.log(divide(10,0))





