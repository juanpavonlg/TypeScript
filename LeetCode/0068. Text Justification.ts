function fullJustify(words: string[], maxWidth: number): string[] {
  const ans: string[] = [];
  let line: string[] = [];
  let free = maxWidth;
  for (let i = 0; i < words.length; i++) {
    if (line.length === 0) {
      line.push(words[i]);
      free -= words[i].length;
    } else if (words[i].length + 1 <= free) {
      line.push(" ", words[i]);
      free -= words[i].length + 1;
    } else {
      for (let j = 1; free-- && line.length > 1; j = (j + 2) % (line.length - 1)) {
        line[j] += " ";
      }
      ans.push(line.join("").padEnd(maxWidth, " "));
      line = [words[i]];
      free = maxWidth - words[i].length;
    }
  }
  ans.push(line.join("").padEnd(maxWidth, " "));
  return ans;
} // fullJustify()

console.log(
  fullJustify(
    ["This", "is", "an", "example", "of", "text", "justification."],
    16,
  ),
);
console.log(
  fullJustify(["What", "must", "be", "acknowledgment", "shall", "be"], 16),
);
console.log(
  fullJustify(
    [
      "Science",
      "is",
      "what",
      "we",
      "understand",
      "well",
      "enough",
      "to",
      "explain",
      "to",
      "a",
      "computer.",
      "Art",
      "is",
      "everything",
      "else",
      "we",
      "do",
    ],
    20,
  ),
);
