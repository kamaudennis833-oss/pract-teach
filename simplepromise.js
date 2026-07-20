let myPromise = new Promise((resolve, reject) => {

    let a = 10;
    let b = 5;

    let sum = a + b;

    resolve(sum);
});

myPromise.then(result => {
    console.log("Sum is:", result);
});