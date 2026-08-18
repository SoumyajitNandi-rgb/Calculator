const display=document.getElementById("display");
function appendToDisplay(input){
display.value += input;
}
function clearDisplay(){
display.value="";
}
function calculate(){
  try{
    let expression = display.value
      .replace(/π/g, "Math.PI")
      .replace(/\be\b/g, "Math.E")
      .replace(/log\(/g, "Math.log10(")
      .replace(/ln\(/g, "Math.log(")
      .replace(/sin\(/g, "Math.sin(")
      .replace(/cos\(/g, "Math.cos(")
      .replace(/tan\(/g, "Math.tan(")
      .replace(/√\(/g, "Math.sqrt(")
      .replace(/∛\(/g, "Math.cbrt(")
      .replace(/exp\(/g, "Math.exp(")
      .replace(/%/g, "/100")
      .replace(/Math\.(PI|E)/g, "Math.$1");
    const openBrackets = (expression.match(/\(/g) || []).length;
    const closeBrackets = (expression.match(/\)/g) || []).length;
    if (closeBrackets > openBrackets) throw new Error("Invalid expression");
    expression += ")".repeat(openBrackets - closeBrackets);
    const safeExpression = expression.replace(
      /Math\.(PI|E|log10|log|sin|cos|tan|sqrt|cbrt|exp)/g,
      "M"
    );
    if (!expression || !/^[0-9+\-*/().\sM]+$/.test(safeExpression)) {
      throw new Error("Invalid expression");
    }
    const result = Function(`"use strict"; return (${expression})`)();
    if (!Number.isFinite(result)) throw new Error("Invalid result");
    display.value = formatResult(result);
  }
  catch(error){
    display.value="Error";
  }
}

function getCurrentValue() {
  calculate();
  const value = Number(display.value);
  if (!Number.isFinite(value)) throw new Error("Invalid value");
  return value;
}

function applyFunction(name) {
  try {
    const expressionFunctions = {
      log: "log(",
      ln: "ln(",
      sqrt: "√(",
      cbrt: "∛(",
      sin: "sin(",
      cos: "cos(",
      tan: "tan(",
      exp: "exp("
    };
    if (expressionFunctions[name]) {
      appendToDisplay(expressionFunctions[name]);
      return;
    }
    const value = getCurrentValue();
    const functions = {
      square: number => number ** 2,
      cube: number => number ** 3,
      reciprocal: number => 1 / number,
      abs: Math.abs,
      factorial
    };
    const result = functions[name](value);
    if (!Number.isFinite(result)) throw new Error("Invalid result");
    display.value = formatResult(result);
  } catch (error) {
    display.value = "Error";
  }
}

function factorial(number) {
  if (!Number.isInteger(number) || number < 0 || number > 170) {
    throw new Error("Factorial requires a whole number from 0 to 170");
  }
  let result = 1;
  for (let index = 2; index <= number; index += 1) result *= index;
  return result;
}

function toggleSign() {
  try {
    display.value = formatResult(-getCurrentValue());
  } catch (error) {
    display.value = "Error";
  }
}

function deleteLast() {
  display.value = display.value.slice(0, -1);
}

function toggleScientific() {
  const normalKeys = document.querySelectorAll(".normal-key");
  const scientificKeys = document.querySelectorAll(".scientific-key");
  const showScientific = scientificKeys[0].hidden;
  normalKeys.forEach(key => {
    key.hidden = showScientific;
  });
  scientificKeys.forEach(key => {
    key.hidden = !showScientific;
  });
}

function formatResult(value) {
  return Number.parseFloat(value.toPrecision(12)).toString();
}
