import Container from "react-bootstrap/Container";
import { Route, Routes } from "react-router";
import "./assets/scss/App.scss";
import HomePage from "./pages/HomePage";
import NotFoundPage from "./pages/NotFoundPage";

function App() {
	return (
		<div className="app">
			<Container className="py-4">
				<Routes>
					<Route path="/" element={<HomePage />} />

					<Route path="*" element={<NotFoundPage />} />
				</Routes>
			</Container>
		</div>
	)
}

export default App;
