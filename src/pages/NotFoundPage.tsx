import { Container } from "react-bootstrap";
import { Link } from "react-router";

const NotFoundPage = () => {
	return (
		<div className="not-found text-light">
            <Container className="py-5 text-center">
                <h1 className="display-3">
                    404 - Page Not Found
                </h1>
                <p className="lead my-4">
                    Uh oh... This page is lost in hyperspace.<br />
                    Try navigating back to the galaxy!
                </p>
                <Link to="/" className="btn glow-btn mt-3">
					Return to Home
				</Link>
            </Container>
        </div>
	)
};

export default NotFoundPage;
