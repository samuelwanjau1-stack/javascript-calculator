

// Store all past calculations
let history = [];

// Helper function to add each calculation to the history
function addToHistory(a, b, operator, result) {
    history.push({
        operand1: a,
        operand2: b,
        operator: operator,
        result: result
    });
}

// Addition function
function add(a, b) {
    const result = a + b;
    addToHistory(a, b, "+", result);
    return result;
}

// Subtraction function
function subtract(a, b) {
    const result = a - b;
    addToHistory(a, b, "-", result);
    return result;
}

// Multiplication function
function multiply(a, b) {
    const result = a * b;
    addToHistory(a, b, "*", result);
    return result;
}

// Division function
function divide(a, b) {
    if (b === 0) {
        console.log("Error: Cannot divide by zero.");
        return null;
    }
    const result = a / b;
    addToHistory(a, b, "/", result);
    return result;
}

// Show calculation history in console
function showHistory() {
    if (history.length === 0) {
        console.log("No calculations yet.");
        return;
    }

    console.log("Calculation History:");
    history.forEach((item, index) => {
        console.log(
            `${index + 1}: ${item.operand1} ${item.operator} ${item.operand2} = ${item.result}`
        );
    });
}


// console.log(add(5, 3));
// console.log(subtract(10, 4));
// console.log(multiply(6, 7));
// console.log(divide(20, 5));


// Get numbers from HTML input fields
function getNumbers() {
    const a = Number(document.getElementById("num1").value);
    const b = Number(document.getElementById("num2").value);
    return { a, b };
}

// Perform addition and show result on page
function handleAdd() {
    const { a, b } = getNumbers();
    const result = add(a, b);
    document.getElementById("resultDisplay").innerText = result;
}

// Perform subtraction and show result on page
function handleSubtract() {
    const { a, b } = getNumbers();
    const result = subtract(a, b);
    document.getElementById("resultDisplay").innerText = result;
}

// Perform multiplication and show result on page
function handleMultiply() {
    const { a, b } = getNumbers();
    const result = multiply(a, b);
    document.getElementById("resultDisplay").innerText = result;
}

// Perform division and show result on page
function handleDivide() {
    const { a, b } = getNumbers();
    const result = divide(a, b);
    document.getElementById("resultDisplay").innerText = result;
}

// Display history on the HTML page
function showHistoryOnPage() {
    let output = "";

    if (history.length === 0) {
        output = "No calculations yet.";
    } else {
        history.forEach((item, index) => {
            output += `${index + 1}) ${item.operand1} ${item.operator} ${item.operand2} = ${item.result}<br>`;
        });
    }

    document.getElementById("historyDisplay").innerHTML = output;
}
