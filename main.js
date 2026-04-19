
  /*
  Higher Order Functions
  ---> is a function that accepts functions as parameters and/or returns a function.

  - Map
  --- method creates a new array
  --- populated with the results of calling a provided function on every element
  --- in the calling array.

  Syntax map(callBackFunction(Element, Index, Array) { }, thisArg)
  - Element => The current element being processed in the array.
  - Index => The index of the current element being processed in the array.
  - Array => The Current Array

  Notes
  - Map Return A New Array

  Examples
  - Anonymous Function
  - Named Function

*/

let myNums = [1, 2, 3, 4, 5, 6];

// let NewArr = []

// for (let i = 0 ; i < myNums.length ; i++){
//     NewArr.push(myNums[i] + myNums[i])
// }

// console.log(NewArr)

// let NewArr = myNums.map(function(el , index , arr){
//     return el + el;
// }, 10 )

// let NewArr = myNums.map((el , index , arr) => el + el );

// function add (eld) {
//     return eld + eld
// }

// let NewArr = myNums.map(add)

// console.log(NewArr)
