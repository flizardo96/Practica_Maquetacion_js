const myReplace = (sentence, palabra1, palabra2) => {

  //-------------Refactorizacion jose --------
 debugger
  const capital = palabra1.match(/^[A-Z]/g)
  const restPalabra2 =  palabra2.slice(1)
  palabra2 = `${capital ? palabra2[0].toUpperCase() : palabra2[0].toLowerCase()}${restPalabra2}`
  
  return sentence
    .replace(palabra1, palabra2)
/*   debugger;
  let result=""
  let esMayuscula = palabra1[0] === palabra1[0].toUpperCase();
let capital 
if(esMayuscula){
capital = palabra2[0].toUpperCase()
//palabra2 = palabra2.replace(palabra2[0], palabra2[0].toUpperCase());
//console.log(palabra2)
} else {
  capital = palabra2[0].toLowerCase()
  //palabra2 = palabra2.replace(palabra2[0], palabra2[0].toLowerCase());
  //console.log(palabra2)
}

palabra2 = capital + palabra2.slice(1)
result = sentence
    .replace(palabra1, palabra2)
  
    

  return result; */
//  let result=""
//  let prueba = palabra1.match(/^[A-Z]/g)
//    ? palabra2[0].toUpperCase()
//    : palabra2[0].toLowerCase();
//if(prueba =true){
//palabra2 = palabra2.replace(palabra2[0], palabra2[0].toUpperCase());
//console.log( "esto es mayuscula" + palabra2)
//} else {
//  palabra2 = palabra2.replace(palabra2[0], palabra2[0].toLowerCase());
//  console.log("esto es minuscula" +palabra2)
//}
//result = sentence
//    .replace(palabra1, palabra2)
//  
//    
//
//  return result;
};

/* debugger
  if (sentence.match(palabra1) ){
    return result;
    debugger
  } else  {
    
    
    palabra2 = palabra2
    .replace(palabra2[0], palabra2[0]
      .toUpperCase());
      return result;
    } */
