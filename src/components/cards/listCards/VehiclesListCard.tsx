import { Card } from "react-bootstrap";
import { Link } from "react-router";
import { Vehicle } from "../../../types/Vehicles.types";


interface VehiclesListProps {
    vehicle: Vehicle;
};

const VehiclesList: React.FC<VehiclesListProps> = ({ vehicle }) => {
    return (
        <Card className="text-light mb-2" key={vehicle.id}>
            <div className="card-body p-3">
                <Link
                    to={`/vehicles/${vehicle.id}`}
                    className="card-link"
                >
                    {vehicle.name}
                </Link>
            </div>
        </Card>
    )
};


export default VehiclesList;