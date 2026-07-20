let foodOrder = new Promise((resolve, reject) => {

    let restaurantOpen = true;

    if (restaurantOpen) {
        resolve("🍔 Food Delivered!");
    } else {
        reject("❌ Order Cancelled.");
    }
});

foodOrder
    .then(messge => {
        console.log(messge);
    })
    .catch(error => {
        console.log(error);
    });


    