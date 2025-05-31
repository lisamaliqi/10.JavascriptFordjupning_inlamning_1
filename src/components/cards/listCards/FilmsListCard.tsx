import { Card } from "react-bootstrap";
import { Link } from "react-router";
import { Film } from "../../../types/Films.types";


interface FilmsListProps {
    film: Film;
};

const FilmsList: React.FC<FilmsListProps> = ({ film }) => {
    return (
        <Card className="text-light mb-2" key={film.id}>
            <div className="card-body p-3">
                <Link
                    to={`/films/${film.id}`}
                    className="card-link" 
                >
                    {film.title}
                </Link>
            </div>
        </Card>
    )
};


export default FilmsList;