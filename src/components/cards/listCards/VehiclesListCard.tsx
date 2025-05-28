import { Card } from "react-bootstrap";
import { Link } from "react-router";
import { Vehicle } from "../../../types/Vehicles.types";


interface VehiclesListProps {
    vehicle: Vehicle;
};

const VehiclesList: React.FC<VehiclesListProps> = ({ vehicle }) => {
    return (
        <Card className="mb-2" key={vehicle.id}>
            <div className="card-body">
                <Link
                    to={`/vehicles/${vehicle.id}`}
                    className="text-black text-decoration-none"
                >
                    {vehicle.name}
                </Link>
            </div>
        </Card>
    )
};


export default VehiclesList;