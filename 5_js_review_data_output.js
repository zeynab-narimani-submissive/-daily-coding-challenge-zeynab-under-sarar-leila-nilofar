export const myNumbers = [1, 2, 3, 4, 5];
const myStrings = ["Hello", "World", "JavaScript", "is", "awesome"];

export const myMixedArray = [1, "Hello", true, null, undefined, { name: "John" }, [1, 2, 3]];


export default function displayArrayElements(array) {
    for (let i = 0; i < array.length; i++) {
        console.log(`Element at index ${i}:`, array[i]);
    }
}

displayArrayElements(myNumbers);
displayArrayElements(myStrings);
displayArrayElements(myMixedArray);

export class leila{
    constructor(name, age){
        this.name = name;
        this.age = age;
    }
}