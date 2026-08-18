const display=document.getElementById("display");
function appendToDisplay(input){
display.value += input;
}
function clearDisplay(){
display.value="";
}
function calculate(){
  try{
    const expression = display.value
      .replace(/%/g, "/100")
      .replace(/Math\.(PI|E)/g, "Math.$1");
    if (!expression || !/^[0-9+\-*/().\sMathPIE]+$/.test(expression)) {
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
    const value = getCurrentValue();
    const functions = {
      square: number => number ** 2,
      cube: number => number ** 3,
      sqrt: Math.sqrt,
      cbrt: Math.cbrt,
      log: Math.log10,
      ln: Math.log,
      sin: Math.sin,
      cos: Math.cos,
      tan: Math.tan,
      reciprocal: number => 1 / number,
      exp: Math.exp,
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
