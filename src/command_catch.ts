import { State } from "./state.js";     


export async function commandCatch(state: State, ...args: string[]): Promise<void> {

console.log(`Throwing a Pokeball at ${args[0]}...`);

    try{

const pokemon=await state.pokeapi.fetchPokemon(args[0]);

const  catchChance= 1 - pokemon.base_experience / 300; // Adjust the catch chance based on the Pokemon's base experience
if(catchChance>Math.random()){
    console.log(`${pokemon.name} was caught!`);
    state.pokedex[pokemon.name]=pokemon;
    console.log("You may now inspect it with the inspect command.");
}
else{

    console.log(`${pokemon.name} escaped!`);
}




    }catch(error){
      console.error("Error  pokemon not found");
    }
}