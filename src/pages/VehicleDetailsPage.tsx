import { useEffect, useState } from "react";
import { useParams } from "react-router";
import { fetchVehicle } from "../services/StarWarsAPI";
import { Alert, Col, Container, Row } from "react-bootstrap";
import CharactersList from "../components/cards/listCards/CharactersListCard";
import FilmsList from "../components/cards/listCards/FilmsListCard";
import { Vehicle } from "../types/Vehicles.types";





const VehicleDetailsPage = () => {

    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | false>(false);
    const [vehicle, setVehicle] = useState<Vehicle | null>(null); //get the singular vehicle user searched for


    //take the id from the params and turn it into a number
    const { id } = useParams();
    const vehicleId = Number(id);


    const getVehicle = async (id: number) => {
        // reset states
		setError(false);
		setIsLoading(true);
		setVehicle(null);

        try {
            const data = await fetchVehicle(id);
            setVehicle(data);

        } catch (err) {
            // catch any error and handle it
			console.error(`Error thrown when trying to fetch vehicle-id ${id}:`, err);
			setError(err instanceof Error
				? err.message
				: "An error just happened..."
			);
        };

        setIsLoading(false);
    };


    useEffect(() => {
        if(!vehicleId) {
            setError('Not a valid vehicle id');
            setIsLoading(false);
            return;
        };

        getVehicle(vehicleId)
    }, [vehicleId]);


    

    return (
        <Container className="h-100 py-4">
            {error && <Alert variant="warning">{error}</Alert>}

            {isLoading && <p>Loading...</p>}

            {vehicle && (
                <>
                <h1 className="mb-4">{vehicle.name}</h1>
                <Row className="align-items-start">
                    <Col md={8}>
                        <p><strong>Model:</strong> {vehicle.model}</p>
                        <p><strong>Crew:</strong> {vehicle.crew}</p>
                        <p><strong>Passengers:</strong> {vehicle.passengers}</p>
                        <p><strong>Manufacturer:</strong> {vehicle.manufacturer}</p>

                        <hr />

                        <h4 className="card-subtitle mb-2 text-muted">Pilots:</h4>
                        {vehicle.pilots.map((character) => (
                            <CharactersList 
                                character={character}
                                key={character.id}
                            />
                        ))}
            

                        <h4 className="card-subtitle mb-2 text-muted">Films:</h4>
                        {vehicle.films.map((film) => (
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


export default VehicleDetailsPage;