// Function to perform the calculation based on the operation
function calculate(operation, num1, num2) {
  let result;
  switch (operation) {
    case '+':
      result = num1 + num2;
      break;
    case '-':
      result = num1 - num2;
      break;
    case '*':
      result = num1 * num2;
      break;
    case '/':
      if (num2 === 0) {
        console.log("Error: Division by zero is not allowed.");
        return;
      }
      result = num1 / num2;
      break;
    default:
      console.log("Error: Invalid operation.");
      return;
  }
  console.log(`${num1} ${operation} ${num2} = ${result}`);
}

// Simulated input using prompt (replace with actual prompt in a supportive environment)
let operation = prompt("Enter operator: "); // '+' for addition
let num1 = parseFloat(prompt("Enter first number: ")); // e.g., 4
let num2 = parseFloat(prompt("Enter second number: ")); // e.g., 5

// Perform the calculation
calculate(operation, num1, num2);