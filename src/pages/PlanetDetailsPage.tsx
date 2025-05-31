import { useEffect, useState } from "react";
import { useParams } from "react-router";
import { fetchPlanet } from "../services/StarWarsAPI";
import { Alert, Col, Container, Row } from "react-bootstrap";
import CharactersList from "../components/cards/listCards/CharactersListCard";
import { Planet } from "../types/Planets.types";
import FilmsList from "../components/cards/listCards/FilmsListCard";



const PlanetDetailsPage = () => {

    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | false>(false);
    const [planet, setPlanet] = useState<Planet | null>(null); //get the singular planet user searched for

    

    //take the id from the params and turn it into a number
    const { id } = useParams();
    const planetId = Number(id);


    const getPlanet = async (id: number) => {
        // reset states
		setError(false);
		setIsLoading(true);
		setPlanet(null);

        try {
            const data = await fetchPlanet(id);
            setPlanet(data);

        } catch (err) {
            // catch any error and handle it
			console.error(`Error thrown when trying to fetch planet-id ${id}:`, err);
			setError(err instanceof Error
				? err.message
				: "An error just happened..."
			);
        };

        setIsLoading(false);
    };


    useEffect(() => {
        if(!planetId) {
            setError('Not a valid planet id');
            setIsLoading(false);
            return;
        };

        getPlanet(planetId)
    }, [planetId]);


    

    return (
        <Container className="details-container">
            {error && <Alert variant="warning">{error}</Alert>}

            {isLoading && <p>Loading...</p>}

            {planet && (
                <>
                    <h1 className="title mb-4">{planet.name}</h1>
                    <Row className="align-items-start g-4">
                        <Col md={8}>
                            <div className="text-light">
                                <p><strong>Population:</strong> {planet.population}</p>
                                <p><strong>Climate:</strong> {planet.climate}</p>
                                <p><strong>Terrain:</strong> {planet.terrain}</p>
                                <p><strong>Rotation period:</strong> {planet.rotation_period}</p>
                                <p><strong>Orbital period:</strong> {planet.orbital_period}</p>
                            </div>

                            <hr />

                            {planet.residents.length > 0 && (
                                <>
                                    <h4 className="mt-4">Characters:</h4>
                                    {planet.residents.map((character) => (
                                        <CharactersList character={character} key={character.id}/>
                                    ))}
                                </>
                            )}
                

                            {planet.films.length > 0 && (
                                <>
                                    <h4 className="mt-4">Films:</h4>
                                    {planet.films.map((film) => (
                                        <FilmsList film={film} key={film.id}/>
                                    ))}
                                </>
                            )}

                        </Col>
                    </Row>
                </>
            )}
        </Container>
    )
};


export default PlanetDetailsPage;