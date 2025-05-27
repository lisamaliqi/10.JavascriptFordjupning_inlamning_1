import Container from "react-bootstrap/Container";
import { Route, Routes } from "react-router";
import "./assets/scss/App.scss";
import HomePage from "./pages/HomePage";
import NotFoundPage from "./pages/NotFoundPage";
import Navigation from "./components/Navigation";
import FilmsPage from "./pages/FilmsPage";
import PeoplePage from "./pages/PeoplePage";
import PlanetsPage from "./pages/PlanetsPage";
import SpeciesPage from "./pages/SpeciesPage";
import StarshipsPage from "./pages/StarshipsPage";
import VehiclesPage from "./pages/VehiclesPage";
import FilmDetailsPage from "./pages/FilmDetailsPage";
import PeopleDetailsPage from "./pages/PeopleDetailsPage";
import PlanetDetailsPage from "./pages/PlanetDetailsPage";
import SpecieDetailsPage from "./pages/SpecieDetailsPage";
import StarshipDetailsPage from "./pages/StarshipDetailsPage";
import VehicleDetailsPage from "./pages/VehicleDetailsPage";

function App() {
	return (
		<div className="app">
			<Navigation />

			<Container className="py-4">
				<Routes>
					<Route path="/" element={<HomePage />} />

					<Route path="/films/" element={<FilmsPage />} />
					<Route path="/films/:id" element={<FilmDetailsPage />} />
					<Route path="/people/" element={<PeoplePage />} />
					<Route path="/people/:id" element={<PeopleDetailsPage />} />
					<Route path="/planets/" element={<PlanetsPage />} />
					<Route path="/planets/:id" element={<PlanetDetailsPage />} />
					<Route path="/species/" element={<SpeciesPage />} />
					<Route path="/species/:id" element={<SpecieDetailsPage />} />
					<Route path="/starships/" element={<StarshipsPage />} />
					<Route path="/starships/:id" element={<StarshipDetailsPage />} />
					<Route path="/vehicles/" element={<VehiclesPage />} />
					<Route path="/vehicles/:id" element={<VehicleDetailsPage />} />

					<Route path="*" element={<NotFoundPage />} />
				</Routes>
			</Container>
		</div>
	)
};

export default App;
