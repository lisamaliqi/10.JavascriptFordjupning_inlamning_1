import { Film } from "./Films.types";
import { Link } from "./Links.types";
import { Planet } from "./Planets.types";
import { Specie } from "./Species.types";
import { Starship } from "./Starships.types";
import { Vehicle } from "./Vehicles.types";


export interface People {
    id: number;
    name: string;
    birth_year: string;
    eye_color: string;
    hair_color: string;
    height: string;
    mass: string;
    skin_color: string;
    wiki_link: string;
    image_url: string; 
    affiliations: string[];
    created: string;
    edited: string;
    homeworld: Planet;
    films: Film[]
    species: Specie[];
    starships: Starship[];
    vehicles: Vehicle[];
    films_count: number;
    species_count: number; 
    starships_count: number;
    vehicles_count: number;
    planets_count: number;
};


export interface PeopleResponse {
    current_page: number;
    data: People[];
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