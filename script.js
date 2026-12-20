const display = document.getElementById("display");

function appendValue(value) {
    display.value += value;
}

function clearDisplay() {
    display.value = "";
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
}

function calculate() {
    if (display.value === "") return;

    // Only allow numbers and basic operators before evaluating
    if (!/^[0-9+\-*/%.\s]+$/.test(display.value)) {
        display.value = "Error";
        return;
    }

    try {
        display.value = eval(display.value);
    } catch (error) {
        display.value = "Error";
    }
}