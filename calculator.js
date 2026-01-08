
let display = document.querySelector("input");

// Add value to display
function appendValue(value) {
    display.value += value;
}

// Clear display
function clearDisplay() {
    display.value = "";
}

// Calculate result
function calculate() {
    try {
        let expression = display.value
            .replace(/x/g, "*")
            .replace(/÷/g, "/");
        display.value = eval(expression);
    } catch {
        display.value = "Error";
    }
}

// Toggle plus/minus
function toggleSign() {
    if (display.value) {
        display.value = display.value * -1;
    }
}
