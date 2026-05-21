import { pokeApiById } from "./poke-api.js";

const pokemonID = new URLSearchParams(window.location.search).get('number');
const pokemonName = new URLSearchParams(window.location.search).get('name');
const divPokemonDetail = document.getElementById('PokemonSelected');

const [getPokemonById, getPokemonSpecies, getPokemonEvolution, getPokemonStats] = await pokeApiById.getPokemonById(pokemonID, pokemonName);

document.querySelector('.content').style.backgroundColor = `var(--${getPokemonById.type})`;

if (getPokemonById) {
    divPokemonDetail.innerHTML = `
        <div class="pokemon-name-id">
            <span id="pokemonId" class="pokemonNumberSelected">#${getPokemonById.number}</span>
            <span id="pokemonName" class="name pokemonNameSelected">${getPokemonById.name}</span>
        </div>
            <ol class="types typesPokemonSelected">
                ${getPokemonById.types.map((type) => `<li id="pokemonType" class="typePekomonSelected ${getPokemonById.type}">${type}</li>`).join('')}
            </ol>

            <div class="pokeballs-container">
                <div class="pokeball1 ${getPokemonById.type}"></div>
                <div class="pokeball2 ${getPokemonById.type}"></div>
                <div class="pokeball3 ${getPokemonById.type}"></div>
                <div class="pokeball4 ${getPokemonById.type}"></div>
            </div>

            <div id="pokemonImg" class="pokemonImgSelected">
                <img class="pokemonPhotoSelected" src="${getPokemonById.photo}"
                    alt="${getPokemonById.name}">
            </div>

            <div class="pokemon-info-container">
                <navbar class="navbar nabvarPokemonSelected">
                    <button id="BtnAbout" class="btnPokemonSelected active" type="button">About</button>
                    <button id="BtnStats" class="btnPokemonSelected" type="button">Base stats</button>
                    <button id="BtnEvolution" class="btnPokemonSelected" type="button">Evolution</button>
                    <button id="BtnMoves" class="btnPokemonSelected" type="button">Moves</button>
                </navbar>

                <div id="pokemonInfoAbout" class="pokemon-info">
                    <p id="pokemonHeight">Height: ${getPokemonById.height}</p>
                    <p id="pokemonWeight">Weight: ${getPokemonById.weight}</p>
                    <p id="pokemonBaseExperience">Base experience: ${getPokemonById.base_experience}</p>
                    <p id="pokemonSpecies">Base happiness: ${getPokemonSpecies.base_happiness}</p>
                    <p id="pokemonSpecies">Capture rate: ${getPokemonSpecies.capture_rate}</p>
                    <p id="pokemonSpecies">Is baby: ${getPokemonSpecies.is_baby}</p>
                    <p id="pokemonSpecies">Is legendary: ${getPokemonSpecies.is_legendary}</p>
                    <p id="pokemonSpecies">Is mythical: ${getPokemonSpecies.is_mythical}</p>
                    <p id="pokemonSpecies">Hatch counter: ${getPokemonSpecies.hatch_counter}</p>
                </div>
                <div id="pokemonStats" class="pokemon-stats">
                    <ol>
                        ${getPokemonById.status.map((status) => `<li id="pokemonStatus"> ${status.name}: %${status.base_stat} <progress class="progressbar" value="${status.base_stat}" min="0" max="500"></progress> </li>`).join('')}
                    </ol>
                </div>
                <div id="pokemonInfoEvolution" class="pokemon-evolution">
                    <ol>
                        ${getPokemonEvolution.evolutions.map((evolutions) => `<li id="pokemonEvolutionName"> ${evolutions} </li>`).join('')}
                    </ol>
                </div>
                <div id="pokemonInfoMoves" class="pokemon-moves">
                    <ol>
                        ${getPokemonById.moves.map((moveNames) => `<li id="pokemonMovenaem"> ${moveNames} </li>`).join('')}
                    </ol>
                </div>
            </div>
        </div>
    `;
};


document.querySelector('.pokeball2').style.backgroundColor = `var(--${getPokemonById.type})`;
document.querySelector('.pokeball3').style.backgroundColor = `var(--${getPokemonById.type})`;
document.querySelector('.pokeball4').style.backgroundColor = `var(--${getPokemonById.type})`;

const aboutBtn = document.getElementById('BtnAbout');
const moveBtn = document.getElementById('BtnMoves');
const statsBtn = document.getElementById('BtnStats');
const evolutionBtn = document.getElementById('BtnEvolution');

function pokemonAbout() {
    document.getElementById("pokemonInfoAbout").style.display = "block";
    document.getElementById("pokemonStats").style.display = "none";
    document.getElementById("pokemonInfoEvolution").style.display = "none";
    document.getElementById("pokemonInfoMoves").style.display = "none";
}

function pokemonStats() {
    document.getElementById("pokemonInfoAbout").style.display = "none";
    document.getElementById("pokemonStats").style.display = "block";
    document.getElementById("pokemonInfoEvolution").style.display = "none";
    document.getElementById("pokemonInfoMoves").style.display = "none";
}

function pokemonEvolution() {
    document.getElementById("pokemonInfoAbout").style.display = "none";
    document.getElementById("pokemonInfoEvolution").style.display = "block";
    document.getElementById("pokemonStats").style.display = "none";
    document.getElementById("pokemonInfoMoves").style.display = "none";
}

function pokemonMovies() {
    document.getElementById("pokemonInfoAbout").style.display = "none";
    document.getElementById("pokemonInfoEvolution").style.display = "none";
    document.getElementById("pokemonInfoMoves").style.display = "block";
    document.getElementById("pokemonStats").style.display = "none";
}

aboutBtn.addEventListener('click', pokemonAbout);
moveBtn.addEventListener('click', pokemonMovies);
statsBtn.addEventListener('click', pokemonStats);
evolutionBtn.addEventListener('click', pokemonEvolution);