import { State } from "./state.js";

export async function commandExplore(state:State, ...args: string[]): Promise<void> {



const responce=await state.pokeapi.fetchLocation(args[0]);

for(const pok of responce.pokemon_encounters){
    console.log(pok.pokemon.name);
}



}