function Person(first, last, age, eyecolor) {
    this.firstName = first;
    this.lastName = last;
    this.age = age;
    this.eyeColor = eyecolor;
  }
  
  const myFather = new Person("John", "Doe", 50, "blue");
  const myMother = new Person("Sally", "Rally", 48, "green");
  console.log(myFather);

  let promise = new Promise((resolve, reject) => {
    let success = true;
  
    if (success) {
      resolve("Data loaded");
    } else {
      reject("Error occurred");
    }
  });
  
  promise.then(result => console.log(result))
         .catch(error => console.log(error));
 
         setTimeout(() => {
  console.log("Hello after 3 seconds");
}, 3000);
