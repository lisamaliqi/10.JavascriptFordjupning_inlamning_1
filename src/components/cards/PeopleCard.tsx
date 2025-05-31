import { Card } from "react-bootstrap";
import { Link } from "react-router";
import { People } from "../../types/People.types";

interface PeopleCardProps {
    hit: People;
};


const PeopleCard: React.FC<PeopleCardProps> = ({ hit }) => {
    return (
        <Card className="text-light h-100">
            <Card.Img
                variant="top"
                src={hit.image_url}
                alt={hit.name}
                className="card-img"
            />

            <Card.Body className="d-flex flex-column justify-content-between">
                <Card.Title className="card-title" as="h5">{hit.name}</Card.Title>

                <Link to={`/people/${hit.id}`} className="btn glow-btn mt-3">
                    Read more
                </Link>
            </Card.Body>
        </Card>
    )
};

export default PeopleCard;