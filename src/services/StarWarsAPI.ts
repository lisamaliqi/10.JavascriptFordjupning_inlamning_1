/**
 * Star Wars API
 *
 * https://swapi.thehiveresistance.com/api
 */

import axios from "axios";
import { Film, FilmsResponse } from "../types/Films.types";
import { People, PeopleResponse } from "../types/People.types";
import { Planet, PlanetsResponse } from "../types/Planets.types";
import { Specie, SpeciesResponse } from "../types/Species.types";
import { Starship, StarshipsResponse } from "../types/Starships.types";
import { Vehicle, VehiclesResponse } from "../types/Vehicles.types";



const instance = axios.create({
	baseURL: "https://swapi.thehiveresistance.com/api",
	timeout: 10000,
	headers: {
		Accept: "application/json",
		"Content-Type": "application/json",
	},
});



const get = async <T>(endpoint: string) => {
	const res = await instance.get<T>(endpoint);
	await new Promise(r => setTimeout(r, 1500));
	return res.data;
};


/**
 * Get all films 
 */
export const getFilms = async (query: string = "", page: number = 1) => {
	const url = query
		? `/films/?search=${query}&page=${page}` //if user types in a query -> search for that query
		: `/films/?page=${page}`; //if user DO NOT type in query -> search for all films
	return get<FilmsResponse>(url);
};

/**
 * Get one film
 */
export const fetchFilm = async (id: number) => {
	return get<Film>(`/films/${id}`);
};




/**
 * Get all people 
 */
export const getPeoples = async (query: string = "", page: number = 1) => {
	const url = query
		? `/people/?search=${query}&page=${page}` 
		: `/people/?page=${page}`; 
	return get<PeopleResponse>(url);
};

/**
 * Get one people
 */
export const fetchPeople = async (id: number) => {
	return get<People>(`/people/${id}`);
};




/**
 * Get all planets
 */
export const getPlanets = async (query: string = "", page: number = 1) => {
	const url = query
		? `/planets/?search=${query}&page=${page}` 
		: `/planets/?page=${page}`; 
	return get<PlanetsResponse>(url);
};

/**
 * Get one planet
 */
export const fetchPlanet = async (id: number) => {
	return get<Planet>(`/planets/${id}`);
};





/**
 * Get all species
 */
export const getSpecies = async (query: string = "", page: number = 1) => {
	const url = query
		? `/species/?search=${query}&page=${page}` 
		: `/species/?page=${page}`; 
	return get<SpeciesResponse>(url);
};

/**
 * Get one specie
 */
export const fetchSpecie = async (id: number) => {
	return get<Specie>(`/species/${id}`);
};





/**
 * Get all starships
 */
export const getStarships = async (query: string = "", page: number = 1) => {
	const url = query
		? `/starships/?search=${query}&page=${page}` 
		: `/starships/?page=${page}`; 
	return get<StarshipsResponse>(url);
};

/**
 * Get one starship
 */
export const fetchStarship = async (id: number) => {
	return get<Starship>(`/starships/${id}`);
};





/**
 * Get all vehicles
 */
export const getVehicles = async (query: string = "", page: number = 1) => {
	const url = query
		? `/vehicles/?search=${query}&page=${page}` 
		: `/vehicles/?page=${page}`; 
	return get<VehiclesResponse>(url);
};

/**
 * Get one vehicle
 */
export const fetchVehicle = async (id: number) => {
	return get<Vehicle>(`/vehicles/${id}`);
};