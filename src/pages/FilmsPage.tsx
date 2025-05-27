import { useEffect, useState } from "react";
import { Alert, Col, Container, Row } from "react-bootstrap";
import { FilmsResponse } from "../types/Films.types";
import { getFilms } from "../services/StarWarsAPI";
import SearchForm from "../components/SearchForm";
import FilmCard from "../components/cards/FilmCard";
import Pagination from "../components/Pagination";
import { useSearchParams } from "react-router";

const FilmsPage = () => {

    const [error, setError] = useState<string | false>(false);
	const [isLoading, setIsLoading] = useState(false);
	const [inputSearch, setInputSearch] = useState("");
	const [searchResult, setSearchResult] = useState<FilmsResponse | null>(null);
	const [page, setPage] = useState(1);

	const [searchParams, setSearchParams] = useSearchParams();
	//get "query=" from URL
	const searchParamsQuery = searchParams.get('query'); //search?query=tesla --> searchParamsQuery = tesla



    //function to handle submit on the form
	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
        const trimmedSearchInput = inputSearch.trim(); //remove whitespace when writing a search query
		console.log(`Searching for "${inputSearch}" ...`);

		setPage(1);
		setSearchParams({ query: trimmedSearchInput })
	};




    const searchStarWarsInfo = async (searchQuery: string, searchPage: number) => {
		// reset states
		setError(false);
		setIsLoading(true);
		setSearchResult(null);

		try {
			const data = await getFilms(searchQuery, searchPage);

			// update state with search result
			setSearchResult(data);

		} catch (err) {
			// catch any error and handle it
			console.error(`Error thrown when searching for "${searchQuery}":`, err);
			setError(err instanceof Error
				? err.message
				: "An error just happened..."
			);
		};

		// set loading to false
		setIsLoading(false);
	};



	//pagination and also render out all the results when opening the page OR going pack to the "start page" when navigating forward and back-buttons in browser
	useEffect(() => {
		if (searchParamsQuery === null || searchParamsQuery === "") {
			searchStarWarsInfo("", page); // Load default films
		} else {
			searchStarWarsInfo(searchParamsQuery, page); // Load based on query
		}
	}, [searchParamsQuery, page]);


	

    return (
        <>
            <h1>FILMS</h1>

			<SearchForm 
				handleSubmit={handleSubmit}
				pageName="film"
				setInputSearch={setInputSearch}
				inputSearch={inputSearch}
			/>
        
			{error && <Alert variant="warning">{error}</Alert>}

			{isLoading && <p>Searching for "{searchParamsQuery}"</p>}

            {searchResult && (
				<div id="search-result">
					<p>Showing {searchResult.total} search {(searchResult.total == 1 ? "result" : "results")} for {(searchParamsQuery ? searchParamsQuery : 'all films')}...</p>

					<Container className="mb-3">
						<Row className="g-4">
							{searchResult.data.map((hit) => (
								<Col xs={12} sm={6} md={4} lg={3} className="mb-4" key={hit.id}>
									<FilmCard hit={hit}/>
							  	</Col>
							))}
						</Row>
					</Container>

					{/* Only show pagination if there are any other pages that the first page */}
					{searchResult.last_page > 1 && (
						<Pagination 
							hasPreviousPage={searchResult.prev_page_url !== null}
							hasNextPage={searchResult.next_page_url !== null}
							page={searchResult.current_page}
							totalPages={searchResult.last_page}
							onPreviousPage={() => setPage(prevValue => prevValue - 1)}
							onNextPage={() => setPage(prevValue => prevValue + 1)}
						/>
					)}

				</div>
			)}
		</>
    )
};

export default FilmsPage;