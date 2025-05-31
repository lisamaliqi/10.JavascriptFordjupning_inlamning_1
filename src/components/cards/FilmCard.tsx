import { Card } from "react-bootstrap";
import { Film } from "../../types/Films.types";
import { Link } from "react-router";

interface FilmCardProps {
    hit: Film;
};


const FilmCard: React.FC<FilmCardProps> = ({ hit }) => {
    return (
        <Card className="text-light h-100">
            <Card.Img
                variant="top"
                src={hit.image_url}
                alt={hit.title}
                className="card-img"
            />

            <Card.Body className="d-flex flex-column justify-content-between"> 
                <Card.Title  className="card-title" as="h5">{hit.title}</Card.Title>

                <Link to={`/films/${hit.id}`} className="btn glow-btn mt-3">
                    Read more
                </Link>
            </Card.Body>
        </Card>
    )
};

export default FilmCard;