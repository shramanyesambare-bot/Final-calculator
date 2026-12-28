const display = document.getElementById("display");

let firstNumber = null;
let operator = null;
let secondNumber = "";
let justCalculated = false;

function updateDisplay() {
  if (firstNumber === null) {
    display.value = secondNumber || "0";
    return;
  }

  if (operator === null) {
    display.value = firstNumber;
    return;
  }

  display.value = secondNumber
    ? `${firstNumber} ${operator} ${secondNumber}`
    : `${firstNumber} ${operator}`;
}

function enterNumber(value) {
  if (justCalculated) {
    firstNumber = null;
    operator = null;
    secondNumber = "";
    justCalculated = false;
  }

  if (operator === null) {
    const base = firstNumber ?? "";
    if (value === "." && base.includes(".")) {
      return;
    }
    if (value === "." && base === "") {
      firstNumber = "0.";
    } else if (base === "0" && value !== ".") {
      firstNumber = value;
    } else {
      firstNumber = base + value;
    }
  } else {
    if (value === "." && secondNumber.includes(".")) {
      return;
    }
    if (value === "." && secondNumber === "") {
      secondNumber = "0.";
    } else if (secondNumber === "0" && value !== ".") {
      secondNumber = value;
    } else {
      secondNumber += value;
    }
  }

  updateDisplay();
}

function chooseOperator(nextOperator) {
  if (firstNumber === null) {
    firstNumber = "0";
  }

  if (operator !== null && secondNumber !== "") {
    const result = compute(
      parseFloat(firstNumber),
      parseFloat(secondNumber),
      operator
    );
    firstNumber = formatResult(result);
    secondNumber = "";
  }

  operator = nextOperator;
  justCalculated = false;
  updateDisplay();
}

function calculate() {
  if (firstNumber === null || operator === null || secondNumber === "") {
    return;
  }

  const result = compute(
    parseFloat(firstNumber),
    parseFloat(secondNumber),
    operator
  );

  firstNumber = formatResult(result);
  operator = null;
  secondNumber = "";
  justCalculated = true;
  updateDisplay();
}

function clearDisplay() {
  firstNumber = null;
  operator = null;
  secondNumber = "";
  justCalculated = false;
  updateDisplay();
}

function deletelast() {
  if (justCalculated) {
    clearDisplay();
    return;
  }

  if (operator === null) {
    if (!firstNumber) return;
    firstNumber = firstNumber.length > 1 ? firstNumber.slice(0, -1) : null;
  } else if (secondNumber !== "") {
    secondNumber = secondNumber.slice(0, -1);
  } else {
    // Remove the operator if no second number has been typed yet
    operator = null;
  }

  updateDisplay();
}

function compute(a, b, op) {
  switch (op) {
    case "+":
      return a + b;
    case "-":
      return a - b;
    case "×":
      return a * b;
    case "÷":
      return b === 0 ? NaN : a / b;
    case "%":
      return a % b;
    default:
      return b;
  }
}

function formatResult(value) {
  if (Number.isNaN(value) || !Number.isFinite(value)) {
    return "Error";
  }
  return String(Math.round(value * 1e12) / 1e12);
}
