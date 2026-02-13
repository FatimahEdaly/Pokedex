

import { State } from "./state.js";

export async function commandHelp(state:State, ...args: string[]): Promise<void> {
console.log("Welcome to the Pokedex!\nUsage:");
for (const commandName in state.commands) {
  
  console.log(`${commandName}: ${state.commands[commandName].description}`);


}


}