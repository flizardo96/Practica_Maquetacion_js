const translatePigLatin = (word = "california") => {

    const consonantsToReplace = word.match(/^[^aeiou]+/)[0];
    const restOfWord = word.slice(consonantsToReplace.length);

    if (consonantsToReplace) {
        return restOfWord + consonantsToReplace + "ay";
    }else{
        return word + "way";
    }


    /////
   
  let consonantRegex = /[bcdfghjklmnpqrstvwxyz]/gi;

  let matched;
  debugger;

  let wordTo = Array.from(word);
  let mitad = Math.round(wordTo.length / 2);

  if (!wordTo[0].match(/[aeiou]/gi)) {
    matched = word + "ay";
    return matched;
  } else if (
    wordTo[0].match(consonantRegex) &&
    wordTo[1].match(consonantRegex)
  ) {
    matched = word.replace(wordTo[0], "")
    .replace(wordTo[1], "");
    matched += wordTo[0] + wordTo[1] + "ay";
    return matched;
  } else if (wordTo[0].match(consonantRegex) && wordTo[1].match(/[aeiou]/gi)) {
    matched = word.replace(wordTo[0], "");

    matched += word + wordTo[0] + "ay";

    return matched;
  } else if (wordTo[0].match(/[aeiou]/gi)) {
    matched = word + "way";
    return matched;
  } else if (
    wordTo[0].matchAll(consonantRegex) &&
    wordTo[1].matchAll(consonantRegex)
  ) {
    matched = word.replace(consonantRegex, "") + "way";

    return matched;
  } else if ( wordTo[0].match(consonantRegex) && wordTo[mitad].match(/[aeiou]/gi)) {
    matched =
      word
        .replace(wordTo[0], "")
        .replace(wordTo[1], "")
        .replace(wordTo[2], "")
        .replace(wordTo[3], "") +
      wordTo[0] +
      wordTo[1] +
      wordTo[2] +
      wordTo[3] +
      "ay";
    return matched;
  }
};
/////----Ejemplo : refactorizacion Jose ///
/*
const translatePigLatin = (word = "california") => {
  const firstVowelIndex = word.search(/[aeiou]/);

  const lastComponent = firstVowelIndex=== 0 ? "way" : "ay"
  if( firstVowelIndex > 0 ) {
      const consonantsToReplace = word.slice(0, firstVowelIndex);
      const restOfWord = word.slice(firstVowelIndex);
      const components = [restOfWord, consonantsToReplace, lastComponent]
      return components.join("");
  }
  else{
    return word + lastComponent;
  }
*/ 
/////----Ejemplo 2    : refactorizacion Jose ///
/*

const translatePigLatin = (word = "california") => {
 const consonantsToReplace = word.match(/^[^aeiou]+/)?.[0];
  const restOfWord = word.replace(consonantsToReplace, "");

  if (consonantsToReplace) {
      return restOfWord + consonantsToReplace + "ay";
  }else{
      return word + "way";
  } */