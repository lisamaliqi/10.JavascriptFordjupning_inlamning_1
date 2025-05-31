import { Card } from "react-bootstrap";
import { Link } from "react-router";
import { Starship } from "../../../types/Starships.types";


interface StarshipsListProps {
    starship: Starship;
};

const StarshipsList: React.FC<StarshipsListProps> = ({ starship }) => {
    return (
        <Card className="text-light mb-2" key={starship.id}>
            <div className="card-body p-3">
                <Link
                    to={`/starships/${starship.id}`}
                    className="card-link"
                >
                    {starship.name}
                </Link>
            </div>
        </Card>
    )
};


export default StarshipsList;