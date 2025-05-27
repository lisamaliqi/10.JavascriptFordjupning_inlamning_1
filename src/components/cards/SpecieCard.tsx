import { Card } from "react-bootstrap";
import { Link } from "react-router";
import { Specie } from "../../types/Species.types";

interface SpecieCardProps {
    hit: Specie;
};


const SpecieCard: React.FC<SpecieCardProps> = ({ hit }) => {
    return (
        <Card className="d-flex flex-column h-100 mx-auto"
            style={{ alignItems: "center", width: "100%" }}
        >
            <Card.Body className="d-flex flex-column flex-grow-1">
                <Card.Title style={{ textAlign: "center"}} as="h5">{hit.name}</Card.Title>

                <Card.Text>Classification: {hit.classification}</Card.Text>
                <Card.Text>Designation: {hit.designation}</Card.Text>
                <Card.Text>Language: {hit.language}</Card.Text>

                <div className="mt-auto">
                    <Link to={`/species/${hit.id}`} className="btn btn-secondary w-100">
                        Read more
                    </Link>
                </div>
            </Card.Body>
        </Card>
    )
};

export default SpecieCard;