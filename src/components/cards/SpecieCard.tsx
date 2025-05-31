import { Card } from "react-bootstrap";
import { Link } from "react-router";
import { Specie } from "../../types/Species.types";

interface SpecieCardProps {
    hit: Specie;
};


const SpecieCard: React.FC<SpecieCardProps> = ({ hit }) => {
    return (
        <Card className="text-light h-100">
            <Card.Body className="d-flex flex-column justify-content-between">
                <Card.Title className="card-title" as="h5">{hit.name}</Card.Title>

                <Card.Text><strong>Classification:</strong> {hit.classification}</Card.Text>
                <Card.Text><strong>Designation:</strong> {hit.designation}</Card.Text>
                <Card.Text><strong>Language:</strong> {hit.language}</Card.Text>

                <Link to={`/species/${hit.id}`} className="btn glow-btn mt-3">
                    Read more
                </Link>
            </Card.Body>
        </Card>
    )
};

export default SpecieCard;