import { Card } from "react-bootstrap";
import { Link } from "react-router";
import { Planet } from "../../../types/Planets.types";


interface PlanetsListProps {
    planet: Planet;
};

const PlanetsList: React.FC<PlanetsListProps> = ({ planet }) => {
    return (
        <Card className="mb-2" key={planet.id}>
            <div className="card-body">
                <Link
                    to={`/planets/${planet.id}`}
                    className="text-black text-decoration-none"
                >
                    {planet.name}
                </Link>
            </div>
        </Card>
    )
};


export default PlanetsList;