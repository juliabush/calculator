const calculatorInputField = document.querySelector(".calculator-input");
const clearButton = document.querySelector(".clear");

document.addEventListener("DOMContentLoaded", function() {
    const buttonNumbers = Array.from(document.querySelectorAll(".zero, .one, .two, .three, .four, .five, .six, .seven, .eight, .nine"));
    const buttonSigns = Array.from(document.querySelectorAll(".add, .subtract, .multiply, .divide, .modulo, .equal, .decimal, .change-sign, .parenthesis"));

    function displayNumbers(buttonNumbers) {
        buttonNumbers.forEach(button => {
            button.addEventListener("click", () => {
                let buttonNumberValue = button.innerHTML;
                calculatorInputField.value += buttonNumberValue;
            });
        });
    }

    function displaySigns(buttonSigns) {
        buttonSigns.forEach(button => {
            button.addEventListener("click", () => {
                let buttonSignValue = button.innerHTML;
                calculatorInputField.value += buttonSignValue;
            });
        });
    }

    displayNumbers(buttonNumbers);
    displaySigns(buttonSigns);
});

function clearAllFields(calculatorInputField) {
    calculatorInputField.value = "";
}

clearButton.addEventListener("click", event => {
    clearAllFields(calculatorInputField);
});
