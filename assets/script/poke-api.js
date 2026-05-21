import { API_URL } from '../services/api.js';
import { Pokemon } from './pokemon-model.js';
import { PokemonEvolution } from './pokemon-evolution-model.js';
import { PokemonSpecies } from './pokemon-species-model.js';

const pokeApi = {};
const pokeApiById = {};

function convertPokeApiDetailToPokemon(pokeDetails) {
    const pokemon = new Pokemon();
    pokemon.number = pokeDetails.id;
    pokemon.name = pokeDetails.name;
    pokemon.height = pokeDetails.height;
    pokemon.weight = pokeDetails.weight;
    pokemon.base_experience = pokeDetails.base_experience;
    const types = pokeDetails.types.map((typeSlot) => typeSlot.type.name);
    const [type] = types;
    pokemon.types = types;
    pokemon.type = type;
    pokemon.photo = pokeDetails.sprites.other.dream_world.front_default;
    const moves = pokeDetails.moves.map((moveSlots) => moveSlots.move.name);
    pokemon.moves = moves;
    pokemon.species = pokeDetails.species.url;
    pokemon.status = pokeDetails.stats.map((statSlot) => ({
        name: statSlot.stat.name,
        base_stat: statSlot.base_stat
    }));
    pokemon.past_types = pokeDetails.past_types.map((pastTypeSlot) => pastTypeSlot.type.name);
    pokemon.stats = pokeDetails.stats.map((statsSlot) => statsSlot);
    pokemon.pokemon_sprites = pokeDetails.sprites;
    return pokemon;
}

function convertPokeApiDetailToPokemonEvolution(pokeDetails) {
    const pokemonEvolutionDetail = new PokemonEvolution();
    
    function extractPokemonEvolutions(evolution)
    {
        if(!evolution) return;

        pokemonEvolutionDetail.evolutions.push(evolution.species.name);

        if(evolution.evolves_to && evolution.evolves_to.length > 0)
        {
            for(let i = 0; i < evolution.evolves_to.length; i++)
            {
                extractPokemonEvolutions(evolution.evolves_to[i]);
            }
        }
    }

    extractPokemonEvolutions(pokeDetails);

    return pokemonEvolutionDetail;
}

function convertPokeApiDetailToPokemonSpecies(pokeDetails)
{ 
    const pokemonSpeciesDetail = new PokemonSpecies();
    pokemonSpeciesDetail.capture_rate = pokeDetails.capture_rate;
    pokemonSpeciesDetail.base_happiness = pokeDetails.base_happiness;
    pokemonSpeciesDetail.is_baby = pokeDetails.is_baby;
    pokemonSpeciesDetail.is_legendary = pokeDetails.is_legendary;
    pokemonSpeciesDetail.is_mythical = pokeDetails.is_mythical;
    pokemonSpeciesDetail.hatch_counter = pokeDetails.hatch_counter;
    return pokemonSpeciesDetail;
}

pokeApi.getPokemonsDetails = (pokemon) => {
    return fetch(pokemon.url)
        .then((response) => response.json())
        .then((pokemon) => convertPokeApiDetailToPokemon(pokemon));
}

pokeApi.getPokemons = (offset = 0, limit = 9) => {
    const url = `${API_URL.pokemon}?offset=${offset}&limit=${limit}`;
    return fetch(url)
        .then((response) => response.json())
        .then((jsonBody) => jsonBody.results)
        .then((pokemons) => pokemons.map(pokeApi.getPokemonsDetails))
        .then((detailRequests) => Promise.all(detailRequests))
        .then((pokemonsDetails) => pokemonsDetails);
};

pokeApiById.getPokemonById = async (id) => {
    const url = `${API_URL.pokemon}/${id}/`;
    const species = `${API_URL.species}/${id}/`;
    const stats = `${API_URL.stats}/${id}/`;

    const pokemonSpecies = fetch(species)
        .then((response) => response.json())
        .then((pokemonSpecies) => convertPokeApiDetailToPokemonSpecies(pokemonSpecies));
    const pokemonEvolutaion = fetch(species)
        .then((response) => response.json())
        .then((jsonBody) => jsonBody.evolution_chain.url)
        .then((evolutionChainUrl) => fetch(evolutionChainUrl))
        .then((response) => response.json())
        .then((jsonBody) => jsonBody.chain)
        .then((evolution) => convertPokeApiDetailToPokemonEvolution(evolution));
    const pokemonFetch = fetch(url)
        .then((response) => response.json())
        .then((pokemon) => convertPokeApiDetailToPokemon(pokemon));
    const pokemonStats = fetch(stats)
        .then((response) => response.json());

    const [pokemonFatchResult, pokemonSpeciesResult, pokemonEvolutaionResult, pokemonStatsResult] = await Promise.allSettled([pokemonFetch, pokemonSpecies, pokemonEvolutaion, pokemonStats]);

    return [
        pokemonFatchResult.status === 'fulfilled' ? pokemonFatchResult.value : null,
        pokemonSpeciesResult.status === 'fulfilled' ? pokemonSpeciesResult.value : null,
        pokemonEvolutaionResult.status === 'fulfilled' ? pokemonEvolutaionResult.value : null,
        pokemonStatsResult.status === 'fulfilled' ? pokemonStatsResult.value: null
    ];
};

export { pokeApiById, pokeApi };