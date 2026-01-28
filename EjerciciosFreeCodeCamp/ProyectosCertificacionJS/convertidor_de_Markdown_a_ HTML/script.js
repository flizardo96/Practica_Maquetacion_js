let htmlReview = document.getElementById("html-review");
debugger;
let rawHtmlOutput = document.getElementById("html-output");


function covertMarKdown() {
  let imageSource = "#";
  let input = document.getElementById("markdown-input").value;

  if (input.match(/# (.*)/ig)) {
    debugger;
    input = input.trim().replace(input[0], "");
    rawHtmlOutput.innerHTML = `<h1>${input}</h1>`;

    return rawHtmlOutput;
  } else if (input.matchAll(/## (.*)/ig)) {
    input = input.replace("##", "");
    rawHtmlOutput.innerHTML = `<h2>${input}</h2>`;

    return rawHtmlOutput;
  } else if (input.match(/### (.*)/ig)) {
    input = input.replace("###", "");
    rawHtmlOutput.innerHTML = `<h3>${input}</h3>`;

    return rawHtmlOutput;
  } else if (input.match(/\**(.*)\**/ig)) {
    input = input.replaceAll("**", "");
    rawHtmlOutput.innerHTML = `<strong>${input}</strong>`;

    return rawHtmlOutput;
  } else if (input.match(/\*(.*)\*/ig)) {
    input = input.replace("*", "");
    rawHtmlOutput.innerHTML = `<em>${input}</em>`;

    return rawHtmlOutput;
  } else if (input.match(/! (.*)/ig)) {
    input = input.replace("!", "");
    rawHtmlOutput.innerHTML = `<img alt="${input} src=""></img>`;

    return rawHtmlOutput;
  }
}
//Hola mundo

//
// rawHtmlOutput.addEventListener('oninput', covertMarKdown);
