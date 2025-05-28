import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import { fetchSpecie } from "../services/StarWarsAPI";
import { Alert, Col, Container, Row } from "react-bootstrap";
import CharactersList from "../components/cards/listCards/CharactersListCard";
import FilmsList from "../components/cards/listCards/FilmsListCard";
import { Specie } from "../types/Species.types";



const SpecieDetailsPage = () => {

    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | false>(false);
    const [specie, setSpecie] = useState<Specie | null>(null); //get the singular specie user searched for


    //take the id from the params and turn it into a number
    const { id } = useParams();
    const specieId = Number(id);


    const getSpecie = async (id: number) => {
        // reset states
		setError(false);
		setIsLoading(true);
		setSpecie(null);

        try {
            const data = await fetchSpecie(id);
            setSpecie(data);

        } catch (err) {
            // catch any error and handle it
			console.error(`Error thrown when trying to fetch specie-id ${id}:`, err);
			setError(err instanceof Error
				? err.message
				: "An error just happened..."
			);
        };

        setIsLoading(false);
    };


    useEffect(() => {
        if(!specieId) {
            setError('Not a valid specie id');
            setIsLoading(false);
            return;
        };

        getSpecie(specieId)
    }, [specieId]);


    

    return (
        <Container className="h-100 py-4">
            {error && <Alert variant="warning">{error}</Alert>}

            {isLoading && <p>Loading...</p>}

            {specie && (
                <>
                <h1 className="mb-4">{specie.name}</h1>
                <Row className="align-items-start">
                    <Col md={8}>
                        <p><strong>Homeworld: </strong> 
                            <Link 
                                to={`/planets/${specie.homeworld.id}`}
                                className="text-black"
                            >
                                {specie.homeworld.name}
                            </Link>
                        </p>
                        <p><strong>Classification:</strong> {specie.classification}</p>
                        <p><strong>Designation:</strong> {specie.designation}</p>
                        <p><strong>Average lifespan:</strong> {specie.average_lifespan}</p>
                        <p><strong>Language:</strong> {specie.language}</p>

                        <hr />

                        <h4 className="card-subtitle mb-2 text-muted">Characters:</h4>
                        {specie.people.map((character) => (
                            <CharactersList 
                                character={character}
                                key={character.id}
                            />
                        ))}
            

                        <h4 className="card-subtitle mb-2 text-muted">Films:</h4>
                        {specie.films.map((film) => (
                            <FilmsList 
                                film={film}
                                key={film.id}
                            />
                        ))}

                    </Col>
                </Row>
                </>
            )}
        </Container>
    )
};


export default SpecieDetailsPage;