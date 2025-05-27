import { Card } from "react-bootstrap";
import { Link } from "react-router";
import { Vehicle } from "../../types/Vehicles.types";

interface VehicleCardProps {
    hit: Vehicle;
};


const VehicleCard: React.FC<VehicleCardProps> = ({ hit }) => {
    return (
        <Card className="d-flex flex-column h-100 mx-auto"
            style={{ alignItems: "center", width: "100%" }}
        >
            <Card.Body className="d-flex flex-column flex-grow-1">
                <Card.Title style={{ textAlign: "center"}} as="h5">{hit.name}</Card.Title>

                <Card.Text>Model: {hit.model}</Card.Text>
                <Card.Text>Vehicle class: {hit.vehicle_class}</Card.Text>
                <Card.Text>Manufacturer: {hit.manufacturer}</Card.Text>

                <div className="mt-auto">
                    <Link to={`/vehicles/${hit.id}`} className="btn btn-secondary w-100">
                        Read more
                    </Link>
                </div>
            </Card.Body>
        </Card>
    )
};

export default VehicleCard;