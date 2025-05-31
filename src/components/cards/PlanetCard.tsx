import { Card } from "react-bootstrap";
import { Link } from "react-router";
import { Planet } from "../../types/Planets.types";

interface PlanetCardProps {
    hit: Planet;
};


const PlanetCard: React.FC<PlanetCardProps> = ({ hit }) => {
    return (
        <Card className="text-light h-100">
            <Card.Body className="d-flex flex-column justify-content-between">
                <Card.Title className="card-title" as="h5">{hit.name}</Card.Title>

                <Card.Text><strong>Population:</strong> {hit.population}</Card.Text>
                <Card.Text><strong>Gravity:</strong> {hit.gravity}</Card.Text>
                <Card.Text><strong>Terrain:</strong> {hit.terrain}</Card.Text>

                <Link to={`/planets/${hit.id}`} className="btn glow-btn mt-3">
                    Read more
                </Link>
            </Card.Body>
        </Card>
    )
};

export default PlanetCard;