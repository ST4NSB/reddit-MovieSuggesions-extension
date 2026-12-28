function getRatingStyle(rating) {
  const r = parseFloat(rating);
  if (isNaN(r)) {
    return null;
  }

  if (r >= 8.3) {
    return { backgroundColor: "#119146", color: "white" }; // Very Good - Emerald Green
  } else if (r >= 7.8) {
    return { backgroundColor: "#83f0a4", color: "black" }; // Good - Light Green
  } else if (r >= 7.0) {
    return { backgroundColor: "#f1c40f", color: "black" }; // Average - Yellow
  } else if (r >= 6.0) {
    return { backgroundColor: "#e67e22", color: "white" }; // Low - Orange
  } else {
    return { backgroundColor: "#c0392b", color: "white" }; // Bad - Red
  }
}

function extractYearFromText(text) {
  const match = text.match(/\((\d{4})\)/);
  if (match) {
    return match[1]; // returns just the year string like "1987"
  }

  return null;
}

function cleanTitleWhitespaces(str) {
  return str.replace(/\s*$/, "");
}

function hasSentenceSeparator(paragraphChar) {
  const separators = "\n\t,.&*";
  return separators.includes(paragraphChar);
}

function isQuotationMark(titleChar) {
  const quotation = '`"“”';
  return quotation.includes(titleChar);
}

function hasSeparator(paragraphChar) {
  const separators = "([=-/?—;~<>.”!";
  return separators.includes(paragraphChar);
}

function stripPunctuationAndSeparators(word) {
  const punctuation = '.,;:!?-[]{}()~=+*&^%$#@<>"';
  let strippedWord = "";
  for (let char of word) {
    if (!punctuation.includes(char)) {
      strippedWord += char;
    }
  }
  return strippedWord;
}

function createSentencesFromSeparators(paragraph) {
  let words = [];
  let word = "";
  for (let i = 0; i < paragraph.length; i++) {
    if (hasSentenceSeparator(paragraph[i])) {
      words.push(word);
      word = "";
      if (paragraph[i + 1] === " ") i++;
    } else word += paragraph[i];
  }
  if (word !== "") words.push(word);

  return words;
}

function removeAfterSeparators(paragraph) {
  let movieTitle = "";
  for (let i = 0; i < paragraph.length; i++) {
    if (i == 0 && hasSeparator(paragraph[i])) continue;
    if (hasSeparator(paragraph[i])) break;
    movieTitle += paragraph[i];
  }

  return movieTitle;
}

function checkQuotationMarks(title) {
  let movieTitle = "",
    quotationSignFound = false;

  for (let i = 0; i < title.length; i++) {
    if (quotationSignFound) movieTitle += title[i];
    if (isQuotationMark(title[i]) && quotationSignFound) return movieTitle;
    if (isQuotationMark(title[i]) && !quotationSignFound)
      quotationSignFound = true;
  }

  return title;
}

function isTitleStopWord(movieTitle) {
  let noSpaceTitle = movieTitle.replace(/\s/g, ""); // replaces white-space with ""
  let mvTitle = stripPunctuationAndSeparators(noSpaceTitle).toLowerCase();
  return stopWords.includes(mvTitle);
}
