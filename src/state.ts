import { createInterface, type Interface } from "readline";
import { commandHelp } from "./command_help.js";
import { commandExit } from "./command_exit.js";
import { PokeAPI, Pokemon } from "./pokeapi.js";
import { commandMapb } from "./command_mapb.js";
import { commandMap } from "./command_map.js";
import { commandExplore } from "./command_explore.js";
import { commandCatch } from "./command_catch.js";
import { inspect } from "util";
import { commandInspect } from "./command_inspect.js";
import { commandPokedex } from "./command_pokedex.js";


export type CLICommand = {
  name: string;
  description: string;
  callback: (state: State, ...args: string[]) => Promise<void>;
};

export type State = {
  rl: Interface,
  commands: Record<string, CLICommand>,
  pokedex: Record<string, Pokemon>,
  pokeapi:PokeAPI,
  nextLocationsURL:string|null ,
  prevLocationsURL:string|null,

}



export function initState(): State {

  const rl=createInterface({
    input:process.stdin,
    output:process.stdout,
    prompt:"Pokedex > ",
  
  
  });
  const commands={ exit: {
        name: "exit",
        description: "Exits the pokedex",
        callback: commandExit,
      },
      help: {
  name: "help",
  description: "Displays a help message",
  callback: commandHelp,
  
      },
    map:
    
    {
      name:"map",
    description: "Displays next 20 locations",
    callback: commandMap,
    },
    
    mapb:
    {
      name: "mapb",
      description: "Displays previous 20 locations",
      callback: commandMapb,},

      explore:{
        name:"explore",
        description:"Explore information about the location area.",
        callback: commandExplore,


      },

      catch:{
        name:"catch",
        description:"Catch a pokemon ",
        callback: commandCatch, // Placeholder for the actual catch command callback function
      },
      inspect:{
        name:"inspect",
        description:"Inspect a pokemon in your pokedex",
        callback: commandInspect,

      },
      pokedex:{

        name:"pokedex",
        description:"List all the pokemon you have caught",
        callback: commandPokedex,
      },
    };

return { rl, commands ,pokedex: {},pokeapi: new PokeAPI(),
nextLocationsURL: null,
prevLocationsURL: null,  };
  
  
  }
