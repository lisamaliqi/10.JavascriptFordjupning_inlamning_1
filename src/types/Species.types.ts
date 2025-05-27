import { Film } from "./Films.types";
import { Link } from "./Links.types";
import { People } from "./People.types";
import { Planet } from "./Planets.types";


export interface Specie {
    id: number;
    name: string;
    classification: string;
    designation: string; 
    average_height: string;
    average_lifespan: string;
    eye_colors: string;
    hair_colors: string; 
    skin_colors: string;
    language: string;
    created: string; 
    edited: string;
    people: People[];
    homeworld: Planet;
    films: Film[];
    people_count: number;
    films_count: number;
};


export interface SpeciesResponse {
    current_page: number;
    data: Specie[]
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