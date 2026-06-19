const display = document.getElementById("display");
const calcBtn = document.querySelectorAll(".calcBtn");
const equalBtn = document.getElementById("equalBtn");
const clearBtn = document.getElementById("clearBtn");

let expression = "";

if (display) {

  calcBtn.forEach(btn => {
    btn.addEventListener("click", () => {
      expression += btn.textContent;
      display.textContent = expression;
    });
  });

  equalBtn.addEventListener("click", () => {
    try {
      display.textContent = eval(expression);
      expression = display.textContent; // حتى نكمل بعد النتيجة
    } catch {
      display.textContent = "Error";
      expression = "";
    }
  });

  clearBtn.addEventListener("click", () => {
    expression = "";
    display.textContent = "0";
  });

}