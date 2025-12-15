// Exercise #6: Reverse the String
let companyName = "TechUp Thailand";
let reversedCompanyName = "";

// Start coding here
let wordGroup = companyName.split(" ");
let reverseWordGroup = [];

for (let i = wordGroup.length; i > 0; i--) {
  let splitWord = wordGroup[i - 1].split("");
  let reverseWord = splitWord.reverse();
  let joinWord = reverseWord.join("");
  reverseWordGroup.push(joinWord);
  reversedCompanyName = reverseWordGroup.join(" ");
}

console.log(reversedCompanyName);
