import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import { fetchPeople } from "../services/StarWarsAPI";
import { Alert, Col, Container, Row } from "react-bootstrap";
import StarshipsList from "../components/cards/listCards/StarshipsListCard";
import VehiclesList from "../components/cards/listCards/VehiclesListCard";
import SpeciesList from "../components/cards/listCards/SpeciesListCard";
import { People } from "../types/People.types";
import FilmsList from "../components/cards/listCards/FilmsListCard";




const PeopleDetailsPage = () => {

    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | false>(false);
    const [people, setPeople] = useState<People | null>(null); //get the singular person user searched for

    

    //take the id from the params and turn it into a number
    const { id } = useParams();
    const peopleId = Number(id);


    const getFilm = async (id: number) => {
        // reset states
		setError(false);
		setIsLoading(true);
		setPeople(null);

        try {
            const data = await fetchPeople(id);
            setPeople(data);

        } catch (err) {
            // catch any error and handle it
			console.error(`Error thrown when trying to fetch people-id ${id}:`, err);
			setError(err instanceof Error
				? err.message
				: "An error just happened..."
			);
        };

        setIsLoading(false);
    };


    useEffect(() => {
        if(!peopleId) {
            setError('Not a valid film id');
            setIsLoading(false);
            return;
        };

        getFilm(peopleId)
    }, [peopleId]);


    

    return (
        <Container className="h-100 py-4">
            {error && <Alert variant="warning">{error}</Alert>}

            {isLoading && <p>Loading...</p>}

            {people && (
                <>
                <h1 className="mb-4">{people.name}</h1>
                <Row className="align-items-start">
                    <Col md={8}>
                        <p><strong>Homeworld: </strong> 
                            <Link 
                                to={`/planets/${people.homeworld.id}`}
                                className="text-black"
                            >
                                {people.homeworld.name}
                            </Link>
                        </p>
                        <p><strong>Birth year:</strong> {people.birth_year}</p>
                        <p><strong>Hair color:</strong> {people.hair_color}</p>
                        <p><strong>Eye color:</strong> {people.eye_color}</p>
                        <p><strong>Affiliation:</strong></p>
                        {people.affiliations.map((affiliation) => (
                            <div className="card-body" key={affiliation}>
                                <ul className="text-black text-decoration-none">
                                    <li>{affiliation}</li>
                                </ul>
                            </div>
                        ))}

                        <hr />

                        <h4 className="card-subtitle mb-2 text-muted">Films:</h4>
                        {people.films.map((film) => (
                            <FilmsList 
                                film={film}
                                key={film.id}
                            />
                        ))}
        

                        <h4 className="card-subtitle mb-2 text-muted">Starships:</h4>
                        {people.starships.map((starship) => (
                            <StarshipsList 
                                starship={starship}
                                key={starship.id}
                            />
                        ))}


                        <h4 className="card-subtitle mb-2 text-muted">Vehicles:</h4>
                        {people.vehicles.map((vehicle) => (
                            <VehiclesList 
                                vehicle={vehicle}
                                key={vehicle.id}
                            />
                        ))}


                        <h4 className="card-subtitle mb-2 text-muted">Species:</h4>
                        {people.species.map((specie) => (
                            <SpeciesList 
                                specie={specie}
                                key={specie.id}
                            />
                        ))}


                    </Col>

                    <Col md={4}>
                    <img
                        src={people.image_url}
                        alt={people.name}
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


export default PeopleDetailsPage;