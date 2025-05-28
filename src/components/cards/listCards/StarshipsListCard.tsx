import { Card } from "react-bootstrap";
import { Link } from "react-router";
import { Starship } from "../../../types/Starships.types";


interface StarshipsListProps {
    starship: Starship;
};

const StarshipsList: React.FC<StarshipsListProps> = ({ starship }) => {
    return (
        <Card className="mb-2" key={starship.id}>
            <div className="card-body">
                <Link
                    to={`/starships/${starship.id}`}
                    className="text-black text-decoration-none"
                >
                    {starship.name}
                </Link>
            </div>
        </Card>
    )
};


export default StarshipsList;