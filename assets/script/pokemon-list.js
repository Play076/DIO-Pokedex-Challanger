import { pokeApi } from './poke-api.js';

let offset = 0;
let limit = 12;
let limitPage = 0;

const nextPageBtn = document.getElementById('next');
const previousPageBtn = document.getElementById('previous');
const gen1 = document.getElementById('Gen1');
const gen2 = document.getElementById('Gen2');
const gen3 = document.getElementById('Gen3');
const gen4 = document.getElementById('Gen4');
const gen5 = document.getElementById('Gen5');


function pokemonGen(gen) {
    offset = gen;
    limitPage = gen + 151;
    pokemonPageControll(offset, limit);
}

function disableButtonNext(status) {
    return status ? document.getElementById("next").disabled = true : document.getElementById("next").disabled = false;
}


function convertPokemonToLi(pokemon) {
    return `
    <button class="btnPokemon ${pokemon.type}" onclick="window.location.href='/pages/pokemon.html?number=${pokemon.number}&name=${pokemon.name}'">
    <li class="pokemon ${pokemon.type}">
                <span class="number">#${pokemon.number}</span>
                <span class="name">${pokemon.name}</span>
                <div class="detail">
                <ol class="types">
                ${pokemon.types.map((type) => `<li class="type ${pokemon.type}">${type}</li>`).join('')}
                </ol>
                <img src="${pokemon.photo}"
                alt="${pokemon.name}">
                </div>
                </li>
    </button>
    </btn>
                `;
}

const pokemonListElement = document.getElementById('pokemonList');

async function pokemonPageControll(offset, limit) {
    await pokeApi.getPokemons(offset, limit)
        .then((pokemonsList) => {
            let newPokemonList = pokemonsList.map(convertPokemonToLi).join('');
            pokemonListElement.innerHTML = newPokemonList;
        })

}

pokemonPageControll(offset, limit);

function nextPage() {
    offset += limit;
    offset >= limitPage ? disableButtonNext(true) : disableButtonNext(false);
    pokemonPageControll(offset, limit)
}

function previousPage() {
    offset == 0 ? offset = 0 : offset -= limit;
    offset < 0 ? disableButtonNext(true) : disableButtonNext(false);
    pokemonPageControll(offset, limit);
}


nextPageBtn.addEventListener('click', nextPage);
previousPageBtn.addEventListener('click', previousPage);

gen1.addEventListener('click', () => pokemonGen(0));
gen2.addEventListener('click', () => pokemonGen(151));
gen3.addEventListener('click', () => pokemonGen(251));
gen4.addEventListener('click', () => pokemonGen(386));
gen5.addEventListener('click', () => pokemonGen(493));
