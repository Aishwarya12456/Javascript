// Q1

console.log("Start");

setTimeout(() => {
  console.log("Async Task");
}, 0);

console.log("End");

// Call Stack runs synchronous code first.
// "Start" is logged.
// setTimeout sends its callback to the Callback Queue (even with 0ms, it waits).
// Call Stack continues and logs "End".
// When the Call Stack becomes empty, the Event Loop moves the callback from the Callback Queue to the Call Stack.
// Callback runs and logs "Async Task".



// Q2 
// Because JavaScript finishes the main work first.
// setTimeout(0) means “do it later”, not “do it immediately”.
// The ad code is put in the Callback Queue (waiting line).
// JavaScript first finishes loading and showing the main content.
// Only when the page is free, the Event Loop runs the ad code.


//  Q3 
let data = '{"id":101,"name":"Laptop","price":50000}';
let obj = JSON.parse(data);   
console.log(obj.name);    



//  Q4
let user = { username: "admin", role: "manager" };
let jsonString = JSON.stringify(user);
console.log(jsonString)


// Q5

let users=["Kiwi","Apple","Orange"]
users.forEach((user)=>{
  console.log("welcome " +  user);
});


// Q6
let prices = [1000, 2000, 3000];
let dPrices = prices.map((price)=>{
  return price - price/100;   
});
console.log(dPrices);


// Q7
let products=[{name:"x",instock:true},{name:"y",instock:false},{name:"z",instock:true},{name:"c",instock:false},{name:"p",instock:false}]
let avproduct=products.filter(function(product){
  return product.instock===true;

})
console.log(avproduct)


// Q9
let cart = [500, 1200, 800];
let total = cart.reduce((Prev,Curr)=>{
  return Prev+Curr;
}, 0);
console.log(total);


// Q10


function createCounter() {
  let count = 0;   

  return function () {
    count++;
    return count;
  };
}

let counter = createCounter();

console.log(counter()); 
console.log(counter()); 
console.log(counter()); 


// Q11


// function validateUser(username, password, callback) {

//   if (username === "admin" && password === "1234") {
//     callback(true);  
//   } else {
//     callback(false);  
//   }
// }

// validateUser("admin", "1234", function(isValid) {
//   if (isValid) {
//     console.log("Login successful! Redirecting...");
//   } else {
//     console.log("Invalid credentials. Try again.");
//   }
// });


// Q12


function validateUser(user, callback) {

  if (user === "admin") callback(true);
  else callback(false);
}

function processPayment(user, callback) {
  callback(true);
}
function generateInvoice(user, callback) {

  callback({ id: 101, user: user });
}
let user1 = "admin";
validateUser(user1, isValid => {
  if (!isValid) return console.log("User invalid");
  processPayment(user1, paymentSuccess => {
    if (!paymentSuccess) return console.log("Payment failed");

    generateInvoice(user, invoice => console.log("Invoice generated:", invoice));
  });
});

// Nested callbacks are hard to manage because:
// They create deeply nested code (pyramid shape)
// Hard to read and follow the flow
// Difficult to maintain or add new steps
// Error handling becomes messy

  // Q13
      async function fetchData(url) {
        try {
            const response = await fetch(url);
            const data = await response.json();
            console.log(data);
        } catch (error) {
            console.error("Error fetching data:", error);
        }
    }


    // Q14
        //14. DOM Manipulation – Dynamic UIYou click a button and dynamically add a new list item to <ul>.Which DOM methods will you use
    document.getElementById("addItemButton").addEventListener("click", function() {
        const newItem = document.createElement("li");
        newItem.textContent = "New List Item";

        const list = document.getElementById("myList");
        list.appendChild(newItem);
    });

    // Q15
        //15. Event Listeners – Form ValidationA form should display an error message when submitted without input.Explain how addEventListener() helps.
        document.getElementById("myForm").addEventListener("submit", function(event) {
        event.preventDefault(); 

        const inputField = document.getElementById("inputField");
        const errorMessage = document.getElementById("errorMessage");

        if (inputField.value.trim() === "") {
            errorMessage.textContent = "This field is required.";
            errorMessage.style.color = "red";
        } else {
            errorMessage.textContent = "";
            console.log("Form submitted with value:", inputField.value);
        }
    });
