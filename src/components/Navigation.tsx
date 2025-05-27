import { Container, Nav, Navbar } from "react-bootstrap";
import { Link, NavLink } from "react-router";

const Navigation = () => {
    return (
        <Navbar expand='lg' bg="dark" variant="dark">
            <Container>
				<Navbar.Brand as={Link} to="/">Star Wars Encyclopedia</Navbar.Brand>

				<Navbar.Toggle aria-controls="basic-navbar-nav" />
                <Navbar.Collapse id="basic-navbar-nav">
					<Nav className="ms-auto">
						<Nav.Link as={NavLink} end to="/films/">Films</Nav.Link>
						<Nav.Link as={NavLink} end to="/people/">People</Nav.Link>
						<Nav.Link as={NavLink} end to="/planets/">Planets</Nav.Link>
						<Nav.Link as={NavLink} end to="/species/">Species</Nav.Link>
						<Nav.Link as={NavLink} end to="/starships/">Starships</Nav.Link>
						<Nav.Link as={NavLink} end to="/vehicles/">Vehicles</Nav.Link>
					</Nav>
				</Navbar.Collapse>
            </Container>
        </Navbar>
    )
};

export default Navigation;