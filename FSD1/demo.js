const num=[1,2,3,4,5];
const[b,c]=num;
console.log("b=" + b + ", c=" + c);
const students={
    name:"John",
    age:20

}

console.log("Student: " + students.name + ", Age: " + students.age);
const {name, age}=students;
console.log("Student: " + name + ", Age: " + age);
const arr=[1,2,3,4,5];
const [first, second, ...rest]=arr;
console.log("First: " + first + ", Second: " + second + ", Rest: " + rest);
function sum(a, b, ...rest){
    return sum = a + b + rest.reduce((acc, val) => acc + val, 0);
}   
console.log("Sum: " + sum(1, 2, 3, 4, 5,9,8));
const person={
    id:1,
    name:"Alice",
    age:30,
    address :"Botherland",
    city:"New York",
}
const person2={
    id:2,
    name:"rahul",
    age:25,
    address :"123 Main St",
    city:"Los Angeles",
}
console.log("Person: " + person.name + ", Age: " + person.age+ ", Address: " + person.address + ", City: " + person.city);
console.log("Person: " + person2.name + ", Age: " + person2.age+ ", Address: " + person2.address + ", City: " + person2.city);
