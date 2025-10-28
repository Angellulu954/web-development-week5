// 🧩 Part 1: Variables and Conditionals

document.getElementById("startBtn").addEventListener("click", () => {
  let userName = prompt("Enter your name:");
  let userAge = prompt("Enter your age:");

  if (userAge >= 18) {
    document.getElementById("greeting").innerText = `Hello, ${userName}! You are an adult.`;
  } else {
    document.getElementById("greeting").innerText = `Hi, ${userName}! You are still a minor.`;
  }

  // Use functions from Part 2
  let total = calculateTotal(10, 3);
  let message = formatMessage(total);
  document.getElementById("result").innerText = message;

  // Trigger loops (Part 3)
  demonstrateLoops();
});


// Part 2: Functions

function calculateTotal(price, quantity) {
  return price * quantity;
}

function formatMessage(total) {
  return `Your total is $${total.toFixed(2)}.`;
}


// Part 3: Loops

function demonstrateLoops() {
  console.log("For Loop Example:");
  for (let i = 1; i <= 5; i++) {
    console.log("Number:", i);
  }

  console.log("While Loop Example:");
  let count = 0;
  while (count < 3) {
    console.log("Count:", count);
    count++;
  }
}


//  Part 4: DOM Manipulation

// Example 1: Change background color
document.getElementById("colorBtn").addEventListener("click", function() {
  document.body.style.backgroundColor = "lightblue";
});

// Example 2: Create a footer element dynamically
let footer = document.createElement("footer");
footer.innerText = "JavaScript Fundamentals Assignment — Completed!";
document.body.appendChild(footer);

// Example 3: Toggle class on footer click
footer.addEventListener("click", () => {
  footer.classList.toggle("highlight");
});
