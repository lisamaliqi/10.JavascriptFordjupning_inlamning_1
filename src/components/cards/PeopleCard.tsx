import { Card } from "react-bootstrap";
import { Film } from "../../types/Films.types";
import { Link } from "react-router";
import { People } from "../../types/People.types";

interface PeopleCardProps {
    hit: People;
};


const PeopleCard: React.FC<PeopleCardProps> = ({ hit }) => {
    return (
        <Card className="d-flex flex-column h-100 mx-auto"
            style={{ alignItems: "center", width: "100%" }}
        >
            <Card.Img
                variant="top"
                src={hit.image_url}
                alt={hit.name}
                style={{ objectFit: "cover", height: "300px", maxWidth: "200px" }}
            />

            <Card.Body className="d-flex flex-column flex-grow-1">
                <Card.Title style={{ textAlign: "center"}} as="h5">{hit.name}</Card.Title>

                <div className="mt-auto">
                    <Link to={`/films/${hit.id}`} className="btn btn-secondary w-100">
                        Read more
                    </Link>
                </div>
            </Card.Body>
        </Card>
    )
};

export default PeopleCard;