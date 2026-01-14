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

// Renvoie le pokémon en fontion de l'URL
function get_pokemon(data) {
  let queryString = window.location.search;
  let urlParams = new URLSearchParams(queryString);
  let id = urlParams.get("id");
  for (let pokemon of data) {
    if (pokemon["nom"] === id) {
      return pokemon;
    }
  }
}

// Renvoie une chaîne de caractères avec chaque type de pokémon
// et un lien vers sa page
function format_types(types) {
  let str = "Types : ";
  for (let type of types) {
    str += `${type} (<a href="type.html?id=${type}">lien</a>) `;
  }
  return str;
}

// Renvoie une chaîne de caractères avec chaque pokémon
// et un lien vers sa page
function format_evolutions(evolutions) {
  str = "Évolutions : ";
  for (let evolution of evolutions) {
    str += `${evolution} (<a href="pokemon.html?id=${evolution}">lien</a>) `;
  }
  return str;
}

// Remplir les informations sur le pokemon
let pokemon = get_pokemon(data);
document.querySelector("title").textContent += pokemon["nom"];
document.querySelector("h1").textContent = pokemon["nom"];
document.querySelector("p#description").textContent = pokemon["description"];
document
  .querySelector("div#image img")
  .setAttribute("src", "img/" + pokemon["png"]);
document.querySelector("#taille").textContent = "Taille : " + pokemon["taille"];
document.querySelector("#poids").textContent = "Poids : " + pokemon["poids"];
document.querySelector(
  "#noms"
).textContent = `Anglais : ${pokemon["nom_en"]} ; Japonais : ${pokemon["nom_ja"][1]} (${pokemon["nom_ja"][0]})`;
document.querySelector("#types").innerHTML = format_types(pokemon["type"]);

let evoContainer = document.querySelector("#evolutions");
for (let i = 0; i < pokemon.evolutions.length; i++) {
  let evoNom = pokemon.evolutions[i];
  let evoPokemon = data.find((p) => p.nom === evoNom);
  let div = document.createElement("div");
  div.className = "evo-step";
  div.innerHTML = `<a href="pokemon.html?id=${evoPokemon.nom}"> 
       <img src="img/${evoPokemon.png}" height="80">
        <p>${evoPokemon.nom}</p>     </a>   `;
  evoContainer.appendChild(div);
  // Ajouter une flèche sauf après le dernier
  if (i < pokemon.evolutions.length - 1) {
    let arrow = document.createElement("span");
    arrow.className = "evo-arrow";
    arrow.textContent = "→";
    evoContainer.appendChild(arrow);
  }
}
//page type scroller
let btnType = document.getElementById("btn-type");
let sectionTypes = document.querySelector(".types");

btnType.addEventListener("click", function (e) {
  e.preventDefault();
  sectionTypes.classList.toggle("hidden");
});
