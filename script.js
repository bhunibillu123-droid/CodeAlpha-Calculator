let display = document.getElementById("display");
// Add numbers and operators to display
function addValue(value) {
    if (display.value === "Error") {
        display.value = "";
    }
display.value = display.value + value;

}

// Clear the calculator display
function clearDisplay() {

    display.value = "";
}
// Delete the last entered character
function deleteNumber() {

    display.value = display.value.slice(0, -1);

}

// Calculate the final result
function calculate() {

    try {

        let expression = display.value;

        if (expression === "") {
            return;
        }

        // Allow only numbers and arithmetic operators
        if (!/^[0-9+\-*/.()\s]+$/.test(expression)) {
            display.value = "Error";
            return;
        }
        let answer = Function(
            '"use strict"; return (' + expression + ')'
        )();
        if (typeof answer !== "number" ||
            !Number.isFinite(answer)) {
            display.value = "Error";
        } else {
            display.value = answer;
        }
    } catch (error) {
        display.value = "Error";
    }
}
// Keyboard support
document.addEventListener("keydown", function(event) {
    if (event.key >= "0" && event.key <= "9") {
        addValue(event.key);
    }
    else if (["+", "-", "*", "/", "."].includes(event.key)) {
        addValue(event.key);
    }
    else if (event.key === "Enter") {
        calculate();
    }
    else if (event.key === "Backspace") {
        deleteNumber();
    }
    else if (event.key === "Escape") {
        clearDisplay();
    }
});