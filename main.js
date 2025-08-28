
function guestList() {
    const people = [
  "Chris",
  "Anne",
  "Colin",
  "Terri",
  "Phil",
  "Lola",
  "Sam",
  "Kay",
  "Bruce",
];
let guessListArray = [];
    for (let i = 1; i < people.length; i++) {
        if (people[i] === "Lola" || people[i] === "Phil" ) {
            // guessListArray.push("");
            continue;
        } else {
            guessListArray.push(people[i]);
        }
    }
    return guessListArray;
}
console.log(guestList());