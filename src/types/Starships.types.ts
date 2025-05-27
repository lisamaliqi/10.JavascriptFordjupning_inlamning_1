import { Film } from "./Films.types";
import { Link } from "./Links.types";
import { People } from "./People.types";

export interface Starship {
    id: number;
    name: string;
    model: string;
    starship_class: string; 
    manufacturer: string;
    cost_in_credits: string;
    length: string;
    crew: string; 
    passengers: string;
    max_atmosphering_speed: string;
    hyperdrive_rating: string; 
    MGLT: string; 
    cargo_capacity: string; 
    consumables: string; 
    created: string;
    edited: string;
    pilots: People[];
    films: Film[];
    pilots_count: number;
    films_count: number;
};


export interface StarshipsResponse {
    current_page: number;
    data: Starship[]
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