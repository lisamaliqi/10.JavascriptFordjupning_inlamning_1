import { Card } from "react-bootstrap";
import { Link } from "react-router";
import { Planet } from "../../types/Planets.types";

interface PlanetCardProps {
    hit: Planet;
};


const PlanetCard: React.FC<PlanetCardProps> = ({ hit }) => {
    return (
        <Card className="d-flex flex-column h-100 mx-auto"
            style={{ alignItems: "center", width: "100%" }}
        >
            {/* <Card.Img
                variant="top"
                src={hit.image_url}
                alt={hit.name}
                style={{ objectFit: "cover", height: "300px", maxWidth: "200px" }}
            /> */}

            <Card.Body className="d-flex flex-column flex-grow-1">
                <Card.Title style={{ textAlign: "center"}} as="h5">{hit.name}</Card.Title>

                <Card.Text>Population: {hit.population}</Card.Text>
                <Card.Text>Gravity: {hit.gravity}</Card.Text>
                <Card.Text>Terrain: {hit.terrain}</Card.Text>

                <div className="mt-auto">
                    <Link to={`/films/${hit.id}`} className="btn btn-secondary w-100">
                        Read more
                    </Link>
                </div>
            </Card.Body>
        </Card>
    )
};

export default PlanetCard;