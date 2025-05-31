import { useEffect, useState } from "react";
import { useParams } from "react-router";
import { fetchStarship } from "../services/StarWarsAPI";
import { Alert, Col, Container, Row } from "react-bootstrap";
import CharactersList from "../components/cards/listCards/CharactersListCard";
import FilmsList from "../components/cards/listCards/FilmsListCard";
import { Starship } from "../types/Starships.types";




const StarshipDetailsPage = () => {

    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | false>(false);
    const [starship, setStarship] = useState<Starship | null>(null); //get the singular starship user searched for


    //take the id from the params and turn it into a number
    const { id } = useParams();
    const starshipId = Number(id);


    const getStarship = async (id: number) => {
        // reset states
		setError(false);
		setIsLoading(true);
		setStarship(null);

        try {
            const data = await fetchStarship(id);
            setStarship(data);

        } catch (err) {
            // catch any error and handle it
			console.error(`Error thrown when trying to fetch starship-id ${id}:`, err);
			setError(err instanceof Error
				? err.message
				: "An error just happened..."
			);
        };

        setIsLoading(false);
    };


    useEffect(() => {
        if(!starshipId) {
            setError('Not a valid starship id');
            setIsLoading(false);
            return;
        };

        getStarship(starshipId)
    }, [starshipId]);


    

    return (
        <Container className="details-container">
            {error && <Alert variant="warning">{error}</Alert>}

            {isLoading && <p>Loading...</p>}

            {starship && (
                <>
                    <h1 className="title mb-4">{starship.name}</h1>
                    <Row className="align-items-start g-4">
                        <Col md={8}>
                            <div className="text-light">
                                <p><strong>Model:</strong> {starship.model}</p>
                                <p><strong>Crew:</strong> {starship.crew}</p>
                                <p><strong>Passengers:</strong> {starship.passengers}</p>
                                <p><strong>Manufacturer:</strong> {starship.manufacturer}</p>
                            </div>

                            <hr />

                            {starship.pilots.length > 0 && (
                                <>
                                    <h4 className="mt-4">Pilots:</h4>
                                    {starship.pilots.map((character) => (
                                        <CharactersList character={character} key={character.id}/>
                                    ))}
                                </>
                            )}
                

                            {starship.films.length > 0 && (
                                <>
                                    <h4 className="mt-4">Films:</h4>
                                    {starship.films.map((film) => (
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


export default StarshipDetailsPage;