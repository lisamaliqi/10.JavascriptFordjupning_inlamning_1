import { Film } from "./Films.types";
import { Link } from "./Links.types";
import { People } from "./People.types";


export interface Planet {
    id: number;
    name: string;
    rotation_period: string;
    orbital_period: string; 
    diameter: string;
    climate: string;
    gravity: string;
    terrain: string; 
    surface_water: string;
    population: string;
    created: string; 
    edited: string;
    residents: People[];
    films: Film[];
    residents_count: number;
    films_count: number;
};


export interface PlanetsResponse {
    current_page: number;
    data: Planet[]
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