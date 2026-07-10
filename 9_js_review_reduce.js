const myArray = [3,65,75,85,95,4,12,468,0]
const newArray = myArray.reduce((acc,currValue,currIndex,array)=>{
    return acc + currValue
},0)

const average = newArray / myArray.length

console.log(myArray,average)