// members.js
// lisää jäsenen loppuun → uusi taulukko (list ei muutu)
const addMember = (list, member) => [...list, member];

// pitää kaikki muut paitsi sen, jonka id on annettu → uusi taulukko
const removeMember = (list, id) => list.filter(member => member.id !== id);

// map käy jokaisen jäsenen läpi: jos id täsmää → kopio, jossa
// paid: true, muuten jäsen sellaisenaan → uusi taulukko
const markAsPaid = (list, id) =>
  list.map(member => (member.id === id ? { ...member, paid: true } : member));
// markAsPaid(members, 2)[1].paid → true, members[1].paid → false

const filterBy = (list, searchTerm = "") => {
  // poista reunojen välilyönnit ja muuta pieniksi: " OUlu " → "oulu"
  const term = searchTerm.trim().toLowerCase();
  if (term === "") return list;   // tyhjä haku → kaikki jäsenet
  // pidä jäsen, jos yksikin kolmesta kentästä sisältää hakusanan
  return list.filter(({ firstName, lastName, city }) =>
    [firstName, lastName, city].some(field => field.toLowerCase().includes(term))
  );
};
// filterBy(members, "oulu") → Oulun jäsenet, filterBy(members) → kaikki

// stats(members); palauttaa olion:
// { count: 6, paidMembers: 4, unpaidMembers: 2, averageAge: 18.2, byCity: { Oulu: 3, Kemi: 2, Tornio: 1 } }
const stats = (list, year = 2026) => {
    return {
            count: list.length,
            paidMembers: list.filter((member) => member.paid).length,
            unpaidMembers: list.filter((member) => !member.paid).length,
            averageAge: list.length === 0 
                        ? 0
                        : Math.round((list.reduce(
                        (sum, member) => sum + (year - member.birthYear), 0
                        ) / list.length) * 10) / 10,
            byCity: list.reduce((result, member) => {
                    result[member.city] = (result[member.city] ?? 0) + 1;    
                    return result;
                    }, {})
        };
}