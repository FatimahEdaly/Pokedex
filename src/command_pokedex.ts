import { State } from "./state.js";     


export async function commandPokedex(state: State, ...args: string[]): Promise<void> {

const pokmons=state.pokedex;

if( Object.keys(pokmons).length>0){
    console.log("Your Pokedex:");
    for(const pok of Object.values(pokmons)){
        console.log(` - ${pok.name}`);
    }

}
else
    console.log("Your pokedex is empty. Catch some pokemon to fill it up!");
}
