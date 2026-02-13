import { State } from "./state.js";     


export async function commandInspect(state: State, ...args: string[]): Promise<void> {

const pok=state.pokedex[args[0]];

if(pok){
console.log(`Name: ${pok.name}`);
console.log(`Height: ${pok.height}`);
console.log(`Weight: ${pok.weight}`);
console.log(`Stats:`);
for(const s of pok.stats){

    console.log(` - ${s.stat.name}: ${s.base_stat}`);
}
console.log(`Types:`);

for (const t of pok.types) {
  console.log(` - ${t.type.name}`);

}





}
else
    console.log(`you have not caught that pokemon`);

}