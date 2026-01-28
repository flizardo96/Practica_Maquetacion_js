/* function spinalCase(spinal) {
  const regexCombined = /([A-Z])/g;
  const regexS = /\s/g;
  let result = "";

  /*   if (spinal.matchAll(regexM) ) {
    result = spinal
      .replace(spinal.match(regexM),`-${spinal.match(regexM)}`)
      .toLowerCase(); }*/

/*   if (spinal.matchAll(regexCombined)) {
    result = spinal.replaceAll(/([A-Z])/g, "-$1").toLowerCase();
  } 
  
 if (spinal.matchAll(regexCombined)) {
   result = spinal.replaceAll(regexCombined, "-$1").toLowerCase().trim();
   result.split("-");
 }
 if (result.includes("_")) {
 let tt = result.replaceAll("_", "");
    result = tt;
  }
  if (spinal.includes(" ")) {
    let rr = result.replaceAll(" ", "");
    result = rr;
  }

  
 let ff = result.split("-").shift()
 result = ff.concat("-")
 debugger
  return result;
}


console.log(spinalCase("AllThe-small Things"));
//return result;
 */

function spinalCase(spinal) {
  let result = spinal

    .replace(/(?!^)(?=[A-Z])/g, "-")

    .replace(/[\s_]+/g, "-")

    .toLowerCase();
 
  if (result.includes("--")) {
    return result

      .replaceAll("--", "-")

      .toLowerCase();
  }else {return result}
}
