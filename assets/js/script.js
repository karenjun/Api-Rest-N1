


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


//Acá cargamos los personajes de la API
 const res = await fetch("https://rickandmortyapi.com/api/character/1,2,3,4,5,6,7,8,9,10");
 const data = await res.json();



// 👉 Unimos los personajes de la API con los inventados
personajesCache = [...data, ...personajesExtras];

mostrarPersonajes(personajesCache);
});




//___________________________________________
//function mostrarFicha(id)
//AGREGO FUNCION PARA MOSTRAR LA FICHA INDIVIDUAL:

 document.getElementById("btn-ficha").addEventListener("click", () => {
  const id = parseInt(prompt("Ingresa el ID del personaje (ej: 1-15):"));
  mostrarFicha(id);
});

function mostrarFicha(id) {
  const personaje = personajesCache.find(p => p.id === id);
  const container = document.getElementById("cards-container");
  container.innerHTML = "";

  if (personaje) {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <img src="${personaje.image}" alt="${personaje.name}">
      <h3>${personaje.name}</h3>
      <p>ID: ${personaje.id}</p>
      <p>Especie: ${personaje.species}</p>
    `;
    container.appendChild(card);
  } else {
    alert("No se encontró el personaje con ese ID");
  }
}


//___________________________________________
//function agruparPorEspecie()
//AGREGO FUNCION PARA AGRUPAR POR ESPECIE:

document.getElementById("btn-agrupar").addEventListener("click", () => {
  agruparPorEspecie();
});

function agruparPorEspecie() {
  const agrupados = personajesCache.reduce((acc, p) => {
    acc[p.species] = [...(acc[p.species] || []), p];
    return acc;
  }, {});

  const container = document.getElementById("cards-container");
  container.innerHTML = "";

  for (const especie in agrupados) {
    const titulo = document.createElement("h2");
    titulo.textContent = especie;
    container.appendChild(titulo);

    agrupados[especie].forEach(p => {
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
}



//___________________________________________
// 👉 Botón Buscar por nombre
//Agrego botón para buscar por nombre, mejoramos la usuabilidad, ya que no es necesario recordar el ID del personaje, sino que podemos buscarlo por su nombre.


document.getElementById("btn-buscar-nombre").addEventListener("click", () => {
  const nombre = prompt("Ingresa el nombre del personaje:");
  mostrarFichaPorNombre(nombre);
});

function mostrarFichaPorNombre(nombre) {
  const resultados = personajesCache.filter(
    p => p.name.toLowerCase().includes(nombre.toLowerCase().trim())
  );

  const container = document.getElementById("cards-container");
  container.innerHTML = "";

  if (resultados.length > 0) {
    resultados.forEach(personaje => {
      const card = document.createElement("div");
      card.className = "card";
      card.innerHTML = `
        <img src="${personaje.image}" alt="${personaje.name}">
        <h3>${personaje.name}</h3>
        <p>ID: ${personaje.id}</p>
        <p>Especie: ${personaje.species}</p>
      `;
      container.appendChild(card);
    });
  } else {
    alert("No se encontró ningún personaje con ese nombre");
  }
}



// con .filter() podemos obtener todos los personajes que coincidan con el nombre ingresado, en caso de que haya más de uno.

//con .find() obtenemos el primer personaje que coincida con el nombre ingresado, en caso de que haya más de uno. Esto es útil si queremos mostrar solo un personaje en la ficha individual, en lugar de una lista de personajes.

//___________________________________________
//COLOR BOTONES SELECCIONADOS

const botones = document.querySelectorAll(".botones button");

botones.forEach(boton => {
  boton.addEventListener("click", () => {
    // quitar activo de todos
    botones.forEach(b => b.classList.remove("activo"));
    // marcar el clicado
    boton.classList.add("activo");
  });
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




















/*

// 👉 Botón Human
document.getElementById("btn-human").addEventListener("click", () => {
  const filtrados = personajesCache.filter(p => p.species === "Human");
  mostrarPersonajes(filtrados);
});

// 👉 Botón Humanoides
document.getElementById("btn-humanoide").addEventListener("click", () => {
  const filtrados = personajesCache.filter(p => p.species === "Humanoide");
  mostrarPersonajes(filtrados);
});

// 👉 Botón Aliens
document.getElementById("btn-alien").addEventListener("click", () => {
  const filtrados = personajesCache.filter(p => p.species === "Alien");
  mostrarPersonajes(filtrados);
}); 

*/
