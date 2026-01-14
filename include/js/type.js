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

// Renvoie un tableau avec les pokémon du type id
function get_pokemons(data, id) {
  let pokemons = [];
  for (let pokemon of data) {
    for (let type of pokemon["type"]) {
      if (type === id) {
        pokemons.push(pokemon);
      }
    }
  }
  return pokemons;
}
//Fonction de button inconnu
// Trouver le type de pokémon à montrer en fonction du paramètre dans l'URL
let queryString = window.location.search;
let urlParams = new URLSearchParams(queryString);
let id = urlParams.get("id");
if (id === "Inconnu") {
  id = types[Math.floor(Math.random() * types.length)];
}
document.body.style.backgroundImage = `url('img/background/${id}.png')`; //CETTE FONCTION LA DEFINIT LE FOND
//Titre de page
let titre = document.querySelector("h1");
titre.innerHTML = `<img src="img/icon_types/${id}.png" alt="${id}" class="type-icon"> ${id}`;

//Ajout des descriptions des types
let typeDescription = document.querySelector(".type-description");
switch (id) {
  case "Feu":
    typeDescription.textContent =
      "Les pokémon de type Feu sont ardent mais craignent l'eau plus que tout.";
    break;
  case "Eau":
    typeDescription.textContent =
      "Les Pokémon de type Eau sont les plus nombreux dans la région de Kanto. Ils éliminent les pokémon de type Feu mais craignent le type Plante et Electrik.";
    break;
  case "Plante":
    typeDescription.textContent =
      "Les Pokémon de type Plante sont liés à la nature et à la croissance. Ils ont une faiblesse à 5 types.";
    break;
  case "Électrik":
    typeDescription.textContent =
      "Les Pokémon de type Électrik sont associés à l'électricité et à la vitesse. Ils sont forts contre les types Eau et Vol, mais faibles contre les types Sol.";
    break;
  case "Glace":
    typeDescription.textContent =
      "Les Pokémon de type Glace sont liés au froid, ils sont peu nombreux et ont beaucoup de faiblesses.";
    break;
  case "Combat":
    typeDescription.textContent =
      "Les Pokémon de type Combat sont connus pour leur force physique et leurs compétences en arts martiaux.";
    break;
  case "Psy":
    typeDescription.textContent =
      "Les Pokémon de type Psy sont associés à la télépathie et aux pouvoirs mentaux. Dans les jeux de la première génération, ils s'agit des meilleurs pokémon du jeu.";
    break;
  case "Roche":
    typeDescription.textContent =
      "Les Pokémon de type Roche sont liés à la terre et aux minéraux. A ne pas confondre avec le type Sol.";
    break;
  case "Sol":
    typeDescription.textContent =
      "Les Pokémon de type Sol sont associés à la terre et aux tremblements de terre. Semblable au type Roche, mais avec des différences notables.";
    break;
  case "Vol":
    typeDescription.textContent =
      "Les Pokémon de type Vol sont liés à l'air et au ciel. Ils sont souvent rapides et agiles en combat.";
    break;
  case "Insecte":
    typeDescription.textContent =
      "Les Pokémon de type Insecte sont basés sur des insectes réels. Ils sont souvent petits mais peuvent être très puissants en groupe. Les attaques de type Insecte sont cependant très faibles en première génération.";
    break;
  case "Poison":
    typeDescription.textContent =
      "Les Pokémon de type Poison utilisent des toxines pour affaiblir leurs adversaires. Ils sont souvent associés aux plantes vénéneuses.";
    break;
  case "Spectre":
    typeDescription.textContent =
      "Les Pokémon de type Spectre sont mystérieux et souvent liés au surnaturel. Il n'existe qu'une seule lignée évolutive de Type Spectre en première génération.";
    break;
  case "Acier":
    typeDescription.textContent =
      "Les Pokémon de type Acier sont robustes et résistants. Ils ont une défense élevée et sont souvent lents.";
    break;
  case "Fée":
    typeDescription.textContent =
      "Les Pokémon de type Fée sont gracieux et magiques. Ils sont les ennemis naturels des types Dragon.";
    break;
  case "Dragon":
    typeDescription.textContent =
      "Les Pokémon de type Dragon sont rares et puissants. Ils sont souvent associés à la force brute et à la majesté. Il n'en existe que trois en première génération.";
    break;
  case "Normal":
    typeDescription.textContent =
      "Les Pokémon de type Normal sont les plus communs et polyvalents. Ils n'ont pas de forces ou de faiblesses particulières.";
    break;
  case "Inconnu":
    typeDescription.textContent =
      "Type aléatoire choisi parmi tous les types disponibles.";
    break;
  default:
    typeDescription.textContent = "";
}

// Remplir la page
// Ce code est identique à celui de main.js
let listepoke = document.querySelector("#liste-pokemon");

let ligne = null;
let compteur = 0;

let pokemonsOfType = get_pokemons(data, id);

for (let pokemon of pokemonsOfType) {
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
            <img class="pokemon" src="img/${pokemon.gif}" alt="${pokemon.nom}">
            <h1 class="pokemonname">${pokemon.nom}</h1>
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
