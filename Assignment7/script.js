const calculator = document.querySelector(".calculator");
const display = document.querySelector("#display");

let currentValue = "0";
let storedValue = null;
let pendingOperation = null;
let waitingForValue = false;

function updateDisplay() {
    if (pendingOperation && storedValue !== null) {
        const expression = `${storedValue} ${pendingOperation}`;
        display.textContent = waitingForValue
            ? expression
            : `${expression} ${currentValue}`;
        return;
    }

    display.textContent = currentValue;
}

function enterNumber(number) {
    if (waitingForValue || currentValue === "Error") {
        currentValue = number;
        waitingForValue = false;
    } else if (currentValue === "0") {
        currentValue = number;
    } else if (currentValue.length < 16) {
        currentValue += number;
    }

    updateDisplay();
}

function enterDecimal() {
    if (waitingForValue || currentValue === "Error") {
        currentValue = "0.";
        waitingForValue = false;
    } else if (!currentValue.includes(".")) {
        currentValue += ".";
    }

    updateDisplay();
}

function calculate(first, second, operation) {
    let result;

    switch (operation) {
        case "+":
            result = first + second;
            break;
        case "-":
            result = first - second;
            break;
        case "*":
            result = first * second;
            break;
        case "/":
            if (second === 0) {
                return null;
            }
            result = first / second;
            break;
        default:
            return null;
    }

    if (!Number.isFinite(result)) {
        return null;
    }

    return Number(result.toPrecision(12));
}

function showError() {
    currentValue = "Error";
    storedValue = null;
    pendingOperation = null;
    waitingForValue = true;
    updateDisplay();
}

function chooseOperation(operation) {
    if (currentValue === "Error") {
        return;
    }

    const value = Number(currentValue);

    if (pendingOperation && !waitingForValue) {
        const result = calculate(storedValue, value, pendingOperation);
        if (result === null) {
            showError();
            return;
        }
        currentValue = String(result);
        storedValue = result;
    } else if (storedValue === null) {
        storedValue = value;
    }

    pendingOperation = operation;
    waitingForValue = true;
    updateDisplay();
}

function showResult() {
    if (!pendingOperation || storedValue === null || waitingForValue) {
        return;
    }

    const result = calculate(storedValue, Number(currentValue), pendingOperation);
    if (result === null) {
        showError();
        return;
    }

    currentValue = String(result);
    storedValue = null;
    pendingOperation = null;
    waitingForValue = true;
    updateDisplay();
}

function clearCalculator() {
    currentValue = "0";
    storedValue = null;
    pendingOperation = null;
    waitingForValue = false;
    updateDisplay();
}

calculator.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) {
        return;
    }

    if (button.dataset.number !== undefined) {
        enterNumber(button.dataset.number);
    } else if (button.dataset.operation) {
        chooseOperation(button.dataset.operation);
    } else if (button.dataset.action === "decimal") {
        enterDecimal();
    } else if (button.dataset.action === "equals") {
        showResult();
    } else if (button.dataset.action === "clear") {
        clearCalculator();
    }
});
