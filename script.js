const input = document.querySelector("input");
const lowerCaseOutput = document.querySelector("#lowercase span");
const upperCaseOutput = document.querySelector("#uppercase span");
const camelCaseOutput = document.querySelector("#camelcase span");
const pascalCaseOutput = document.querySelector("#pascalcase span");
const snakeCaseOutput = document.querySelector("#snakecase span");
const kebabCaseOutput = document.querySelector("#kebabcase span");
const trimOutput = document.querySelector("#trim span");

function capitalizeString(str) {
  if (!str) return "";
  return str[0].toUpperCase() + str.slice(1);
}

function camelCase(string) {
  if (!string) return "";
  const lowerCaseString = string.toLowerCase();
  const wordsArray = lowerCaseString.split(" ");
  const finalArray = wordsArray.map((word, i) => {
    if (i === 0) {
      return word;
    } else {
      return capitalizeString(word);
    }
  });
  return finalArray.join("");
}

function pascalCase(string) {
  if (!string) return "";
  const lowerCaseString = string.toLowerCase();
  const wordsArray = lowerCaseString.split(" ");
  const finalArray = wordsArray.map((word) => {
    return capitalizeString(word);
  });
  return finalArray.join("");
}

function snakeCase(string) {
  return string.replaceAll(" ", "_");
}
function kebabCase(string) {
  return string.replaceAll(" ", "-");
}
function trim(string) {
  return string.replaceAll(" ", "");
}

function updateScreen() {
  lowerCaseOutput.innerText = input.value.toLowerCase();
  upperCaseOutput.innerText = input.value.toUpperCase();
  camelCaseOutput.innerText = camelCase(input.value);
  pascalCaseOutput.innerText = pascalCase(input.value);
  snakeCaseOutput.innerText = snakeCase(input.value.trim());
  kebabCaseOutput.innerText = kebabCase(input.value.trim());
  trimOutput.innerText = trim(input.value.trim());
}

updateScreen();

input.addEventListener("input", () => {
  updateScreen();
});
