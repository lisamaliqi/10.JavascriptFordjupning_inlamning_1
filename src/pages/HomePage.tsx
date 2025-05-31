import { Col, Container, ListGroup, Row } from "react-bootstrap";
import { Link } from "react-router";

const HomePage = () => {

	return (
        <div className="homepage text-light">
            <Container className="py-5">
                <Row className="mb-4 text-center">
                    <Col>
                        <h1 className="display-4 mb-3">Welcome to the Star Wars Encyclopedia</h1>
                        <p className="lead">
                            Explore a galaxy far, far away... Dive into detailed information about your favorite characters, planets, vehicles, and more from the Star Wars universe. May the Force be with you!
                        </p>
                    </Col>
                </Row>

                <div className="homepage-info d-flex justify-content-center">
                    <ListGroup horizontal="lg" className="wrapper-homepage-links flex-wrap justify-content-center">
                        <ListGroup.Item className="homepage-links" as={Link} to="/films">Films</ListGroup.Item>
                        <ListGroup.Item className="homepage-links" as={Link} to="/people">People</ListGroup.Item>
                        <ListGroup.Item className="homepage-links" as={Link} to="/planets">Planets</ListGroup.Item>
                        <ListGroup.Item className="homepage-links" as={Link} to="/species">Species</ListGroup.Item>
                        <ListGroup.Item className="homepage-links" as={Link} to="/starships">Starships</ListGroup.Item>
                        <ListGroup.Item className="homepage-links" as={Link} to="/vehicles">Vehicles</ListGroup.Item>
                    </ListGroup>
                </div>
            </Container>
        </div>
	)
};

export default HomePage;
