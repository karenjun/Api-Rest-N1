


let personajesCache = null;

// 👉 Primero declaramos los personajes inventados
const personajesExtras = [
  {
    id: 11,
    name: "Señor Pantalones de Popo",
    species: "Humanoide",
    image: "assets/img/popo.webp"
  },
  {
    id: 12,
    name: "Mr. Meeseeks",
    species: "Alien",
    image: "assets/img/Mr Meeseeks.avif"
  },
  {
    id: 13,
    name: "Hombre Pájaro",
    species: "Humanoide",
    image: "assets/img/hombre-pajaro.jpg"
  },
  {
    id: 14,
    name: "Planetina",
    species: "Humanoide",
    image: "assets/img/planetina.webp"
  },
  {
    id: 15,
    name: "Morty Malvado",
    species: "Human",
    image: "assets/img/morty malvado.avif"
  }
];



//___________________________________________



document.getElementById("btn-lista").addEventListener("click", async () => {
  if (personajesCache) {
    mostrarPersonajes(personajesCache);
    return;
  }

 const res = await fetch("https://rickandmortyapi.com/api/character/1,2,3,4,5,6,7,8,9,10");
const data = await res.json();

// 👉 Unimos los personajes de la API con los inventados
personajesCache = [...data, ...personajesExtras];

mostrarPersonajes(personajesCache);
});





//___________________________________________



function mostrarPersonajes(lista) {
  const container = document.getElementById("cards-container");
  container.innerHTML = "";

  lista.forEach(p => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <img src="${p.image}" alt="${p.name}">
      <h3>${p.name}</h3>
      <p>ID: ${p.id}</p>
      <p>Especie: ${p.species}</p>
    `;
    container.appendChild(card);
  });
}