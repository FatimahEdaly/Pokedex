
import { P } from "vitest/dist/chunks/rpc.d.RH3apGEf.js";
import { Cache ,CacheEntry} from "./pokecache.js";
import { T } from "vitest/dist/chunks/traces.d.402V_yFI.js";


export class PokeAPI {
  private static readonly baseURL = "https://pokeapi.co/api/v2";
  private cache=new Cache(5*60*1000); // 5 minutes
  constructor() {}

  async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
const url = pageURL ?? `${PokeAPI.baseURL}/location-area/`;
const cached = this.cache.get<ShallowLocations>(url);
if (cached) {

    console.log("Using cached data for locations");
    return cached;
  }

   const responce=await fetch(url);
    if(!responce.ok){
      throw new Error(`Failed to fetch locations: ${responce.status} ${responce.statusText}`);
    }
    const data = await responce.json() as ShallowLocations;
    
    this.cache.add(url, data);
    
    return data;
  }

  async fetchLocation(locationName: string): Promise<Location> {
    // implement this
    const url=`${PokeAPI.baseURL}/location-area/${locationName}`;
    const cached = this.cache.get<Location>(url);


if (cached) {

    
        console.log(`Using cached data for location ${locationName}`);
        return cached;
      }
    
    const responce=await fetch(url);
    if(!responce.ok){
      throw new Error(`Failed to fetch location: ${responce.status} ${responce.statusText}`);
    }
   const data = await responce.json() as Location;
   
this.cache.add(url, data);
return data;
  }


  async fetchPokemon(pokemonName: string): Promise<Pokemon> {
const url=`${PokeAPI.baseURL}/pokemon/${pokemonName}`;
const responce=await fetch(url);
if(!responce.ok){
  throw new Error(`Failed to fetch pokemon: ${responce.status} ${responce.statusText}`);
}
const data = await responce.json() as Pokemon;
return data;



  }
}

export type ShallowLocations = {
  // add properties here
  count: number;
  next: string | null;
  previous: string | null;  

  results: {
    name: string;
    url: string;
  }[];
};

export type Location = {
   pokemon_encounters: {
    pokemon: {
      name: string;
      url: string;
    };
  }[];
};

export type Pokemon = {
  name: string;
  base_experience: number;
  height: number;
  weight: number;

  stats: {
    base_stat: number;
    stat: {
      name: string;
      url: string;
    };
  }[];

  types: {
    slot: number;
    type: {
      name: string;
      url: string;
    };
  }[];
};
