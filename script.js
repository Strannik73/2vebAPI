const url = "https://pokeapi.co/api/v2/pokemon/"

let pakemoni = []
const sort = document.getElementById("sort")

fetch(url)
  .then(response => response.json())
  .then(data => { pokemoniNames = data.results.map(pokemon => pokemon.name);
    
    console.log(pokemoniNames);

    pokemoniNames.forEach(name => {
      const item = document.createElement('li');
      item.textContent = name;
      sort.appendChild(item);
    });
  })
  .catch(error => console.error);
console.log(pakemoni)
