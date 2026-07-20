let fruits=["banana","mango","apple","oranges"];
fruits.forEach(fruit=>{
    console.log(fruit);
});

let items=["banana","mango","apple","oranges"];
items.forEach(function(item){
    console.log(item);
});

let name=" ";
let student={
    name:"john",
    age:30,
    marks:[29,90,39],
    phone:"070024458",
}
console.log(student);
console.log(student.name);
student.email="name@gmail.com";
console.log(student)
delete student.age;
console.log(student);