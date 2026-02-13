import readline from "readline";
import {commandExit} from "./command_exit.js";

import { commandHelp } from "./command_help.js";
import { State } from "./state.js";






export function cleanInput(input: string): string[] {
  return input
    .toLowerCase()
    .trim() // Remove leading and trailing whitespace
    .split(/\s+/);//  Split the string into an array of words based on one or more whitespace characters
    
}

export function startREPL(state:State) {


state.rl.prompt();
state.rl.on("line",async (line: string)=>{// method to listen for input
  const input=cleanInput(line);
 const command=state.commands[input[0]]; // trim the input to remove extra spaces
 if(command){
  await command.callback(state,input[1]); // call the callback function associated with the command
 }
  else{
 console.log(`Unknown command`);
  
  }

state.rl.prompt();
});




}



