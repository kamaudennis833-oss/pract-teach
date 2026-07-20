const sum = function (x,y) {
    return x + y;
};
let z = sum(2, 3);
console.log(z);
let username="john";
let password="1234";
if(username==="john" && password==="1234"){
    console.log("login successful");
}
else{
    console.log("login failed");
}
const systemReport = function () {
    let users = 120;
    let activeUsers = 87;
    let inactiveUsers = users - activeUsers;

    let status = activeUsers > 50 ? "Healthy System" : "Needs Attention";

    console.log("===== SYSTEM REPORT =====");
    console.log("Total Users: " + users);
    console.log("Active Users: " + activeUsers);
    console.log("Inactive Users: " + inactiveUsers);
    console.log("System Status: " + status);
};

systemReport();



let fruits = ["Apple", "Banana", "Orange", "Mango", "Grapes"];
if (fruits[0]==="Apple"){
    fruits[0]="m"
+fruits[0].slice(1);}
console.log(fruits)
const greet = () => {
    console.log("hello");
}

greet();
fruits.forEach(fruit=>{
    console.log(fruit)
});


let prices=[20,30,30,45,59];
prices.push(240);
let totalprice=0;
prices.forEach(price=>{
    totalprice+=price;
});
console.log("total price:"+"$" + totalprice);


const checkout = function(customer, cart) {
    let total = 0;

    cart.forEach(function(price) {
        total += price;
    });

    if(total >3000){
        discount =total*0.5;}
         else{
            discount = 0;
         }
    let finalAmount = total - discount;

    console.log("===== RECEIPT =====");
    console.log("Customer:", customer);
    console.log("Total:", total);
    console.log("Discount:", discount);
    console.log("Amount to Pay:", finalAmount);
};

checkout("John", [1000, 2000, 3000]);