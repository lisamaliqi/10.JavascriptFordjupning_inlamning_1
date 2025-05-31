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
        <Container className="details-container">
            {error && <Alert variant="warning">{error}</Alert>}

            {isLoading && <p>Loading...</p>}

            {vehicle && (
                <>
                <h1 className="title mb-4">{vehicle.name}</h1>
                <Row className="align-items-start g-4">
                    <Col md={8}>
                        <div className="text-light">
                            <p><strong>Model:</strong> {vehicle.model}</p>
                            <p><strong>Crew:</strong> {vehicle.crew}</p>
                            <p><strong>Passengers:</strong> {vehicle.passengers}</p>
                            <p><strong>Manufacturer:</strong> {vehicle.manufacturer}</p>
                        </div>

                        <hr />

                        {vehicle.pilots.length > 0 && (
                            <>
                                <h4 className="mt-4">Pilots:</h4>
                                {vehicle.pilots.map((character) => (
                                    <CharactersList character={character} key={character.id}/>
                                ))}
                            </>
                        )}


                        {vehicle.films.length > 0 && (
                            <>
                                <h4 className="mt-4">Films:</h4>
                                {vehicle.films.map((film) => (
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


export default VehicleDetailsPage;