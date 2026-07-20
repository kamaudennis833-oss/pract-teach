function greet(name){
    console.log("hello" + name);
}
function processorUser(callback){
    let name="denis";
    callback(name);
}
processorUser(greet);
