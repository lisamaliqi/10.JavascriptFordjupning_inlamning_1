import { Link } from "./Links.types";
import { People } from "./People.types";
import { Planet } from "./Planets.types";
import { Specie } from "./Species.types";
import { Starship } from "./Starships.types";
import { Vehicle } from "./Vehicles.types";

export interface Film {
    id: number;
    title: string;
    episode_id: string;
    opening_crawl: string;
    director: string;
    producer: string;
    release_date:string;
    image_url: string;
    created: string;
    edited: string;
    characters: People[];
    planets: Planet[];
    starships: Starship[];
    vehicles: Vehicle[];
    species: Specie[]
    characters_count: number;
    planets_count: number;
    starships_count: number;
    vehicles_count: number;
    species_count: number; 
};


export interface FilmsResponse {
	current_page: number;
	data: Film[];
	first_page_url: string;
	from: number;
	last_page: number;
	last_page_url: string;
    links: Link[];
	next_page_url: string | null;
	path: string;
	per_page: number;
	prev_page_url: string | null;
	to: number;
	total: number;
};



