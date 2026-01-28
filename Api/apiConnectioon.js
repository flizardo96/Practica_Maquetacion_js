async function getData() {
  const request = await fetch("https://rickandmortyapi.com/api/character");
  const body = await request.json();
  const characterList = body.results;

  const container = document.getElementById("caracter-list");

  const cards = characterList.map(
    (c) => `
        <div class="card">
          <div class="card-img-container">
            <img class="card-img" src="${c.image}" alt="#" />
          </div>
          <div class="card-title">${c.name}</div>
          <div>${c.status}</div>
          <div class="card-fotter">
            <spann>${c.gender}</spann> • <span>${c.species}</span>
          </div>
        </div>
        `
  );

  container.innerHTML = cards.join("");
}

getData();
