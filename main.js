const display = document.getElementById("display");
const buttonContainer = document.querySelector(".buttons");
display.value = "0";

buttonContainer.addEventListener("click", (e) => {
  const target = e.target;

  // Cheack button 
  if (!target.classList.contains("btn")) return;
  // Values ​​From The Button
  const number = target.dataset.number;
  const action = target.dataset.action;
  const operator = target.dataset.operator;
  
  if (number !== undefined) {
    appendNumber(number);
  } else if (operator !== undefined) {
    appendOperator(operator);
  } else if (action === "clear") {
    clearDisplay();
  } else if (action === "delete") {
    deleteChar();
  } else if (action === "calculate") {
    calculate();
  }
  });

// Function Add Number 
function appendNumber(number) {
  if (display.value === "Error") {
    display.value = "";
  }

  if (display.value === "0" && number !== ".") {
    display.value = number;
    return;
  }

  if (number === ".") {
    const lastOperatIndex = Math.max(
      display.value.lastIndexOf("+"),
      display.value.lastIndexOf("-"),
      display.value.lastIndexOf("*"),
      display.value.lastIndexOf("/"),
      display.value.lastIndexOf("%")
    );
    const currentNumber = display.value.slice(lastOperatIndex + 1);
    
    if (currentNumber.includes(".")) return;
  }

  display.value += number;
}
  // Function Add Operators
  function appendOperator(operator) {
    // Last Letter
    const lastChar = display.value.slice(-1);
    // Chek The last letter of the calculation
    if (["+", "-", "*", "/", "%"].includes(lastChar)) {
      display.value = display.value.slice(0, -1) + operator;
    } else {
      // Add the process to the end of the screen.
      display.value += operator;
    }
  }

  //  Function Delet All
  function clearDisplay() {
    display.value = "0";
  }

  //  Function Delet last char
  function deleteChar() {
    if (display.value.length === 1 || display.value === "Error") {
      display.value = "0";
    } else {
      display.value = display.value.slice(0, -1);
    }
  }
  //Function calculateValue
  function calculate() {
try {
    if (display.value === "Error") return;
    
    const result = new Function(`return ${display.value}`)();

    if (!isFinite(result) || isNaN(result)) {
      display.value = "Error";
    } else {
      display.value = result;
    }
  } catch (error) {
    display.value = "Error";
  }
  }

  window.addEventListener("keydown", (e) => {
    const key = e.key;

    if ((key >= "0" && key <= "9") || key === ".") {
      appendNumber(key);
    }
    if (["+", "-", "*", "/", "%"].includes(key)) {
      appendOperator(key);
    }
    if (key === "Enter" || key === "=") {
      e.preventDefault();
      calculate();
    }
    if (key === "Backspace") {
      deleteChar();
    }
    if (key === "Escape") {
      clearDisplay();
    }
  });
