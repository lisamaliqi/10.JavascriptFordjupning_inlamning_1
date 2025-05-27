import { useEffect, useRef, useState } from "react";
import { Alert, Col, Container, Row } from "react-bootstrap";
import { FilmsResponse } from "../types/Films.types";
import { getFilms } from "../services/StarWarsAPI";
import SearchForm from "../components/SearchForm";
import FilmCard from "../components/cards/FilmCard";
import Pagination from "../components/Pagination";

const FilmsPage = () => {

    const [error, setError] = useState<string | false>(false);
	const [isLoading, setIsLoading] = useState(false);
	const [inputSearch, setInputSearch] = useState("");
	const [searchResult, setSearchResult] = useState<FilmsResponse | null>(null);
	const [page, setPage] = useState(1);
    const queryRef = useRef("");



    //function to handle submit on the form
	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
        const trimmedSearchInput = inputSearch.trim(); //remove whitespace when writing a search query
		console.log(`Would search for "${inputSearch}"`);

		setPage(1);

        //send the trimmed input as an argument to searchStarWarsInfo function
        searchStarWarsInfo(trimmedSearchInput, page);
	};




    const searchStarWarsInfo = async (searchQuery: string, searchPage: number) => {
		// reset states
		setError(false);
		setIsLoading(true);
		setSearchResult(null);

        // save searchQuery to queryRef
		queryRef.current = searchQuery;

		try {
			const data = await getFilms(searchQuery);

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


	//pagination with useState
	useEffect(() => {
		if (!queryRef.current) {
			return;
		};

		searchStarWarsInfo(queryRef.current, page)
	}, [page]);


    //render out all the results when opening the page just once
    useEffect(() => {
        searchStarWarsInfo("", page);
    }, []);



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

			{isLoading && <p>Searching for "{queryRef.current}"</p>}

            {searchResult && (
				<div id="search-result">
					<p>Showing {searchResult.total} search results for "{queryRef.current}"...</p>

					<Container className="mb-3">
						<Row className="g-4">
							{searchResult.data.map((hit) => (
								<Col xs={12} sm={6} md={4} lg={3} className="mb-4">
									<FilmCard 
										hit={hit}
									/>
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