// members tulee data.js-tiedostosta (edellinen vaihe)
// tulostaa jokaisen jäsenen omalle rivilleen, ei palauta mitään
const printMembers = () => {
  let num = 1;   // rivinumero: 1, 2, 3, …
  for (const member of members) {
    // ehto-operaattori: paid true → "maksettu", muuten "maksamatta"
    const state = member.paid ? "maksettu" : "maksamatta";
    // esim. "1. Aino Korhonen (Oulu) – maksettu"
    console.log(`${num}. ${member.firstName} ${member.lastName} (${member.city}) – ${state}`);
    num++;
  }
};

printMembers();

// palauttaa jäsenten määrän → esim. 6
const countMembers = () => members.length;

// palauttaa uuden taulukon, jossa on annetun kaupungin jäsenet
const findByCity = (city) => {
  const result = [];
  for (const member of members) {
    if (member.city === city) result.push(member);
  }
  return result;
};

console.log("Jäseniä yhteensä:", countMembers());   // Jäseniä yhteensä: 6
// tulostaa taulukon Oulun jäsenistä: [{ … Aino … }, { … Sara … }]
console.log("Oulussa:", findByCity("Oulu"));

// members tulee data.js:stä (6 jäsentä)
const newList = addMember(members, { id: 7, firstName: "Veera", city: "Kemi", birthYear: 2008, paid: false });
// uudessa listassa 7, alkuperäisessä edelleen 6
console.log(newList.length, members.length);     // 7 6
// ilman jäsentä 2 jää 5 (members on yhä 6)
console.log(removeMember(members, 2).length);    // 5

console.log(stats(members));

console.log(members);