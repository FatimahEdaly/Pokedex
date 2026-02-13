import { State } from "./state.js";

export async function commandMap(state:State, ...args: string[]): Promise<void> {

const data=await state.pokeapi.fetchLocations(state.nextLocationsURL??undefined);


    state.nextLocationsURL=data.next;
    state.prevLocationsURL=data.previous;

    for (const region of data.results) {
        console.log(region.name);
    }



}