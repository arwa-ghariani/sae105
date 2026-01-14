function openPokeball() {
  document.getElementById("pokeball").src = "/img/1ll.png";
  setTimeout(() => {
    window.location.href = "accueil.html";
  }, 500);
}
