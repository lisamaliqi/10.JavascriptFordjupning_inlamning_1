import { Card } from "react-bootstrap";
import { Link } from "react-router";
import { Specie } from "../../../types/Species.types";


interface SpeciesListProps {
    specie: Specie;
};

const SpeciesList: React.FC<SpeciesListProps> = ({ specie }) => {
    return (
        <Card className="text-light mb-2" key={specie.id}>
            <div className="card-body p-3">
                <Link
                    to={`/species/${specie.id}`}
                    className="card-link"
                >
                    {specie.name}
                </Link>
            </div>
        </Card>
    )
};


export default SpeciesList;