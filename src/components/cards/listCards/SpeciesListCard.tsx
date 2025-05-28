import { Card } from "react-bootstrap";
import { Link } from "react-router";
import { Specie } from "../../../types/Species.types";


interface SpeciesListProps {
    specie: Specie;
};

const SpeciesList: React.FC<SpeciesListProps> = ({ specie }) => {
    return (
        <Card className="mb-2" key={specie.id}>
            <div className="card-body">
                <Link
                    to={`/species/${specie.id}`}
                    className="text-black text-decoration-none"
                >
                    {specie.name}
                </Link>
            </div>
        </Card>
    )
};


export default SpeciesList;