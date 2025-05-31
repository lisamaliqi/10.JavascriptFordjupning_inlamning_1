import { Card } from "react-bootstrap";
import { Link } from "react-router";
import { Vehicle } from "../../types/Vehicles.types";

interface VehicleCardProps {
    hit: Vehicle;
};


const VehicleCard: React.FC<VehicleCardProps> = ({ hit }) => {
    return (
        <Card className="text-light h-100">
            <Card.Body className="d-flex flex-column justify-content-between">
                <Card.Title className="card-title" as="h5">{hit.name}</Card.Title>

                <Card.Text><strong>Model:</strong> {hit.model}</Card.Text>
                <Card.Text><strong>Vehicle class:</strong> {hit.vehicle_class}</Card.Text>
                <Card.Text><strong>Manufacturer:</strong> {hit.manufacturer}</Card.Text>

                <Link to={`/vehicles/${hit.id}`} className="btn glow-btn mt-3">
                    Read more
                </Link>
            </Card.Body>
        </Card>
    )
};

export default VehicleCard;