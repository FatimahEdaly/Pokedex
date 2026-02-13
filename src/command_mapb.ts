import { State } from "./state.js";

export async function commandMapb(state:State, ...args: string[]): Promise<void> {

const data=await state.pokeapi.fetchLocations(state.prevLocationsURL??undefined);

    state.nextLocationsURL=data.next;               
    state.prevLocationsURL=data.previous;

    for (const region of data.results) {
        console.log(region.name);
    }



}