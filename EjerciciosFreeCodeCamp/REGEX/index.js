let regexPattern = document.getElementById("pattern");

let stringToTest = document.getElementById("test-string");

let testButton = document.getElementById("test-btn");

let testResult = document.getElementById("result");

let caseInsensitiveFlag = document.getElementById("i");

let globalFlag = document.getElementById("g");

//Functions

function testString() {
  let matchCheked = RegExp(regexPattern.value, getFlags());
  let matched = [];
  let input = stringToTest.innerText;
  if (!input) return;
  if (matchCheked.test(input)) {
    matched = input.match(matchCheked);
  }else{
    testResult.innerHTML = "no match";
  }

  let matchesList = [];
  if (matched.length > 1) {
    matchesList = [...new Set(matched)];
  }

  if (matched.length == 1) {
    matchesList = [matched[0]];
  }

    if (matched.length == 1) {
      input = input.replace(matchCheked, (i) => `<span class="highlight">${i}</span>`);
    } else {
      input = input.replaceAll(matchCheked, (i) => `<span class="highlight">${i}</span>`);
    }
  
  stringToTest.innerHTML = input;
  testResult.innerHTML = matched.join(", ");
}

const getFlags = () => {
  let flags = [];

  if (globalFlag.checked) {
    flags.push("g");
  }

  if (caseInsensitiveFlag.checked) {
    flags.push("i");
  }

  return flags.join("");
};
