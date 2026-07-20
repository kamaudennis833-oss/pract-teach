let paymentPromise = new Promise((resolve, reject) => {

  setTimeout(() => {

      let success = Math.random() > 0.3;

      if (success) {
          resolve("✅ Payment Successful!");
      } else {
          reject("❌ Payment Failed!");
      }

  }, 3000);
});

paymentPromise
  .then((message) => {
      console.log(message);
  })
  .catch((error) => {
      console.log("Something went wrong:");
      console.log(error);
  });

console.log(paymentPromise);