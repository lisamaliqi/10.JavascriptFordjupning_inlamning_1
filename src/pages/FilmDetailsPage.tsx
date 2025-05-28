import { useEffect, useState } from "react";
import { useParams } from "react-router";
import { Film } from "../types/Films.types";
import { fetchFilm } from "../services/StarWarsAPI";
import { Alert, Col, Container, Row } from "react-bootstrap";
import CharactersList from "../components/cards/listCards/CharactersListCard";
import PlanetsList from "../components/cards/listCards/PlanetsListCard";
import StarshipsList from "../components/cards/listCards/StarshipsListCard";
import VehiclesList from "../components/cards/listCards/VehiclesListCard";
import SpeciesList from "../components/cards/listCards/SpeciesListCard";


const FilmDetailsPage = () => {
    
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | false>(false);
    const [film, setFilm] = useState<Film | null>(null); //get the singular film user searched for

    

    //take the id from the params and turn it into a number
    const { id } = useParams();
    const filmId = Number(id);


    const getFilm = async (id: number) => {
        // reset states
		setError(false);
		setIsLoading(true);
		setFilm(null);

        try {
            const data = await fetchFilm(id);
            setFilm(data);

        } catch (err) {
            // catch any error and handle it
			console.error(`Error thrown when trying to fetch film-id ${id}:`, err);
			setError(err instanceof Error
				? err.message
				: "An error just happened..."
			);
        };

        setIsLoading(false);
    };


    useEffect(() => {
        if(!filmId) {
            setError('Not a valid film id');
            setIsLoading(false);
            return;
        };

        getFilm(filmId)
    }, [filmId]);


    

    return (
        <Container className="h-100 py-4">
            {error && <Alert variant="warning">{error}</Alert>}

            {isLoading && <p>Loading...</p>}

            {film && (
                <>
                <h1 className="mb-4">{film.title}</h1>
                <Row className="align-items-start">
                    <Col md={8}>
                        <p><strong>Episode:</strong> {film.episode_id}</p>
                        <p><strong>Release Date:</strong> {film.release_date}</p>
                        <p><strong>Director:</strong> {film.director}</p>
                        <p><strong>Producer:</strong> {film.producer}</p>
                        <p><strong>Description:</strong></p>
                        <pre className="bg-dark text-warning p-3 rounded" style={{ whiteSpace: "pre-wrap" }}>
                            {film.opening_crawl}
                        </pre>

                        <hr />

                        <h4 className="card-subtitle mb-2 text-muted">Characters:</h4>
                        {film.characters.map((character) => (
                            <CharactersList 
                                character={character}
                                key={character.id}
                            />
                        ))}
            

                        <h4 className="card-subtitle mb-2 text-muted">Planets:</h4>
                        {film.planets.map((planet) => (
                            <PlanetsList 
                                planet={planet}
                                key={planet.id}
                            />
                        ))}


                        <h4 className="card-subtitle mb-2 text-muted">Starships:</h4>
                        {film.starships.map((starship) => (
                            <StarshipsList 
                                starship={starship}
                                key={starship.id}
                            />
                        ))}


                        <h4 className="card-subtitle mb-2 text-muted">Vehicles:</h4>
                        {film.vehicles.map((vehicle) => (
                            <VehiclesList 
                                vehicle={vehicle}
                                key={vehicle.id}
                            />
                        ))}


                        <h4 className="card-subtitle mb-2 text-muted">Species:</h4>
                        {film.species.map((specie) => (
                            <SpeciesList 
                                specie={specie}
                                key={specie.id}
                            />
                        ))}


                    </Col>

                    <Col md={4}>
                    <img
                        src={film.image_url}
                        alt={film.title}
                        className="img-fluid rounded shadow"
                        style={{ maxHeight: "100%", objectFit: "cover", width: "100%" }}
                    />
                    </Col>
                </Row>
                </>
            )}
        </Container>
    )
};


export default FilmDetailsPage;