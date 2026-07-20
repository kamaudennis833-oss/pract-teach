
/*

console.log()
function name(){
    console.log("hello");
}
a=name(),
Number-12
String-23
Boolean=true,false
undefined - let x,let y
Array[ "mongo" "banana"];
Object
*/


let ages=20;
if( ages<21){
    console.log(
       " welcome"
    );
}
else{
   console.log("you are in wrong place");
}

let marks=99;
if (marks>90){
    console.log("Exellent");
}

else if(marks >= 80){
    console.log("Good");
}
else if(marks>=70){
    console.log("pass");
}
else{
    console.log("fail");
}

let username="";  
let password= 1235;
if(username === "john" && password=== 1234 ){
    console.log("login successfully");
}
else{
    console.log("login unsuccessful");
}
//===, ==,   not  !=,  !== ,  <=, >= ,>, < comparison operators
let keys=["name","new1","oldv","mot"];
console.log(keys);
let age=[20, 49, 23, 48,35];
console.log(age)
age.push(56);
console.log(age);
age.unshift(90);
console.log(age);
age.pop();
console.log(age);
age.shift();
age.splice(2 ,1);
console.log(age);
console.log(age.length);

// name of object{name:"jone
// "}
let student={
    name:"john",
    phone:4855,
    marks: 29,
    adm:963
};
console.log(student);