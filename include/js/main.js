// Remplir le menu avec les types de pokémon
let ul = document.querySelector("#liste-types");

for (let type of types) {
  let li = document.createElement("li");
  li.innerHTML = `
    <div class="type">
    <a href="type.html?id=${type}">
      <img src="img/types/${type}.png" alt="${type}">
    </div>
  `;
  ul.appendChild(li);
}

// Remplir la liste de pokémon sous forme de cartes
let listepoke = document.querySelector("#liste-pokemon");

let ligne = null;
let compteur = 0;

for (let pokemon of data) {
  if (compteur % 5 === 0) {
    ligne = document.createElement("div");
    ligne.className = "ligne";
    listepoke.appendChild(ligne);
  }
  let a = document.createElement("a");
  a.className = "buttonpokemon";
  a.href = `pokemon.html?id=${pokemon.nom}`;
  // c'est un tableau pour que je peux afficher tous les types icons d'un pokédex si le pokédex a un ou plusieurs types
  let types = "";
  for (let type of pokemon.type) {
    types += `<img class="type-img" src="img/icon_types/${type}.png" alt="${type}">`;
  }

  a.innerHTML = `
        <div class="card">
            <div class="card-header">
                <span class="poketaille">Taille:${pokemon.taille}</span>
                <div class="types-card">${types}</div>
            </div>
            <div class="imgpokemon">
            <img class="pokemon" src="img/${pokemon.gif}" alt="${pokemon.nom}"></div>
            <div class="name">
            <h1 class="pokemonname">${pokemon.nom}</h1></div>
            
        </div>
    `;

  ligne.appendChild(a);
  compteur++;
}

//page type scroller
let btnType = document.getElementById("btn-type");
let sectionTypes = document.querySelector(".types");

btnType.addEventListener("click", function (e) {
  e.preventDefault();
  sectionTypes.classList.toggle("hidden");
});

//la barre de recherche
//J’ai ajouté un champ de recherche avec un événement input.
//À chaque saisie, je parcours les cartes Pokémon et j’affiche seulement celles dont le nom correspond à la recherche.
let searchbtn = document.getElementById("search");
//créer l'evennemment quand nous entrons la mot  pour parcourir les cards et faire notre recherche et j'ai cherché ça sur internet aussi
searchbtn.addEventListener("input", function () {
  let value = searchbtn.value.toLowerCase();
  let cartes = document.querySelectorAll(".buttonpokemon");

  cartes.forEach((carte) => {
    let nomPokemon = carte
      .querySelector(".pokemonname")
      .textContent.toLowerCase();

    if (nomPokemon.includes(value)) {
      carte.style.display = "block";
    } else {
      carte.style.display = "none";
    }
  });
});
