import { Card } from "react-bootstrap";
import { Link } from "react-router";
import { Starship } from "../../types/Starships.types";

interface StarshipCardProps {
    hit: Starship;
};


const StarshipCard: React.FC<StarshipCardProps> = ({ hit }) => {
    return (
        <Card className="text-light h-100">
            <Card.Body className="d-flex flex-column justify-content-between">
                <Card.Title className="card-title" as="h5">{hit.name}</Card.Title>

                <Card.Text><strong>Model:</strong> {hit.model}</Card.Text>
                <Card.Text><strong>Starship class:</strong> {hit.starship_class}</Card.Text>
                <Card.Text><strong>Manufacturer:</strong> {hit.manufacturer}</Card.Text>

                <Link to={`/starships/${hit.id}`} className="btn glow-btn mt-3">
                    Read more
                </Link>
            </Card.Body>
        </Card>
    )
};

export default StarshipCard;