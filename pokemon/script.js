const pokeList =
document.getElementById("poke-list")

const search =
document.getElementById("search")

function returnResponse(response){

    return response.json()
}

function itemFor(item, index){

    const imagePokemon =
    document.createElement("img")

    imagePokemon.src =
    "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/"
    + (index + 1)
    + ".png"

    const numberPokemon =
    document.createElement("p")

    numberPokemon.innerHTML =
    "#" + (index + 1)

    numberPokemon.className =
    "number"

    const namePokemon =
    document.createElement("p")

    namePokemon.innerHTML =
    item.name.charAt(0).toUpperCase() +
    item.name.slice(1)

    namePokemon.className =
    "pokemon-name"

    const line =
    document.createElement("li")

    line.className =
    "pokemon"

    line.appendChild(imagePokemon)

    line.appendChild(numberPokemon)

    line.appendChild(namePokemon)

    pokeList.appendChild(line)
}

function jsonResponse(json){

    json.results.forEach(itemFor)
}

function loadPokemonList(){

    fetch(
    "https://pokeapi.co/api/v2/pokemon?offset=0&limit=1025"
    )

    .then(returnResponse)

    .then(jsonResponse)
}

search.addEventListener("keyup", function(){

    const value =
    search.value.toLowerCase()

    const pokemons =
    document.getElementsByClassName("pokemon")

    for(let i = 0; i < pokemons.length; i++){

        const pokemon =
        pokemons[i].innerText.toLowerCase()

        if(pokemon.includes(value)){

            pokemons[i].style.display =
            "block"
        }
        else{

            pokemons[i].style.display =
            "none"
        }
    }
})

loadPokemonList()