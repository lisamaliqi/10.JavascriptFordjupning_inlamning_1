import { useEffect, useState } from "react";
import { Alert, Col, Container, Row } from "react-bootstrap";
import { getStarships } from "../services/StarWarsAPI";
import SearchForm from "../components/SearchForm";
import Pagination from "../components/Pagination";
import { useSearchParams } from "react-router";
import { StarshipsResponse } from "../types/Starships.types";
import StarshipCard from "../components/cards/StarshipCard";
import LoadingSpinner from "../components/LoadingSpinner";



const StarshipsPage = () => {
    const [error, setError] = useState<string | false>(false);
	const [isLoading, setIsLoading] = useState(false);
	const [inputSearch, setInputSearch] = useState("");
	const [searchResult, setSearchResult] = useState<StarshipsResponse | null>(null);

	const [searchParams, setSearchParams] = useSearchParams();
	//get "query=" from URL
	const searchParamsQuery = searchParams.get('query') ?? ''; //search?query=tesla --> searchParamsQuery = tesla

	//adding page number in the url
	const currentPageQuery = searchParams.get("page") || '1';
    const currentPage = Number(currentPageQuery);


    //function to handle submit on the form
	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
        const trimmedSearchInput = inputSearch.trim(); //remove whitespace when writing a search query
		console.log(`Searching for "${inputSearch}" ...`);

		// setPage(1);
		setSearchParams({ query: trimmedSearchInput, page: '1' });

		//empty out input field when user submit search query
		setInputSearch('');
	};




    const searchStarWarsInfo = async (searchQuery: string, searchPage: number) => {
		// reset states
		setError(false);
		setIsLoading(true);
		setSearchResult(null);

		try {
			const data = await getStarships(searchQuery, searchPage);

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


	const handlePageChange = (page: number) => {
        setSearchParams({ query: searchParamsQuery, page: String(page) });
    };


	//pagination and also render out all the results when opening the page OR going pack to the "start page" when navigating forward and back-buttons in browser
	useEffect(() => {
		if (searchParamsQuery === null || searchParamsQuery === "") {
			searchStarWarsInfo("", currentPage); // Load default films
		} else {
			searchStarWarsInfo(searchParamsQuery, currentPage); // Load based on query
		}
	}, [searchParamsQuery, currentPage]);


	

    return (
        <>
            <h1>STARSHIPS</h1>

			<SearchForm 
				handleSubmit={handleSubmit}
				pageName="starship"
				setInputSearch={setInputSearch}
				inputSearch={inputSearch}
			/>
        
			{error && <Alert variant="warning">{error}</Alert>}

			{isLoading && <LoadingSpinner />}

            {searchResult && (
				<div id="search-result">
					<p>Showing {searchResult.total} search {(searchResult.total == 1 ? "result" : "results")} for {(searchParamsQuery ? searchParamsQuery : 'all starships')}...</p>

					<Container className="mb-3">
						<Row className="g-4">
							{searchResult.data.map((hit) => (
								<Col xs={12} sm={6} md={4} lg={3} className="mb-4" key={hit.id}>
									<StarshipCard hit={hit}/>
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
							onPreviousPage={() => handlePageChange(currentPage - 1)}
							onNextPage={() => handlePageChange(currentPage + 1)}
						/>
					)}

				</div>
			)}
		</>
    )
};

export default StarshipsPage;