const buttonEl = document.querySelectorAll("button");
let inputValue = document.getElementById("display");
for (let i = 0; i < buttonEl.length; i++) {
  buttonEl[i].addEventListener("click", () => {
    const buttonValue = buttonEl[i].textContent;
    if (buttonValue === "C") {
      clearInputValue();
    } else if (buttonValue === "=") {
      calculateResult();
    } else if (buttonValue === "d") {
      clearOne();
    } else {
      AppendValue(buttonValue);
    }
  });
}

function clearInputValue() {
  inputValue.value = "";
}

function calculateResult() {
  inputValue.value = eval(inputValue.value);
}

function clearOne() {
  inputValue.value = inputValue.value.slice(0, -1);
}
function AppendValue(buttonValue) {
  inputValue.value += buttonValue;
}
