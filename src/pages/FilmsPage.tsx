import axios from "axios";
import { useEffect, useRef, useState } from "react";
import { Alert, Button, Form, ListGroup } from "react-bootstrap";
import { FilmsResponse } from "../types/Films.types";
import { getFilms } from "../services/StarWarsAPI";

const FilmsPage = () => {

    const pageName: string = 'film'; //FIX THIS (prop???)

    const [error, setError] = useState<string | false>(false);
	const [isLoading, setIsLoading] = useState(false);
	const [inputSearch, setInputSearch] = useState("");
	const [searchResult, setSearchResult] = useState<FilmsResponse | null>(null);
    const queryRef = useRef("");



    //function to handle submit on the form
	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
        const trimmedSearchInput = inputSearch.trim(); //remove whitespace when writing a search query
		console.log(`Would search for "${inputSearch}"`);

        //send the trimmed input as an argument to searchStarWarsInfo function
        searchStarWarsInfo(trimmedSearchInput);
	};




    const searchStarWarsInfo = async (searchQuery: string) => {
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


    //render out all the results when opening the page just once
    useEffect(() => {
        searchStarWarsInfo("");
    }, []);



    return (
        <>
            <h1>FILMS</h1>
			<Form className="mb-4" onSubmit={handleSubmit}>
				<Form.Group className="mb-3" controlId="searchQuery">
					<Form.Label>Search for a {pageName}</Form.Label>
					<Form.Control
						onChange={e => setInputSearch(e.target.value)}
						placeholder="Your search query, enter you must"
						type="text"
						value={inputSearch}
						required
					/>
				</Form.Group>

				<div className="d-flex justify-content-end">
					<Button
						type="submit"
						variant="success"
					>
						Search
					</Button>
				</div>
			</Form>
        
			{error && <Alert variant="warning">{error}</Alert>}

			{isLoading && <p>Searching for "{queryRef.current}"</p>}

            {searchResult && (
				<div id="search-result">
					<p>Showing {searchResult.total} search results for "{queryRef.current}"...</p>

					<ListGroup className="mb-3">
						{searchResult.data.map((hit) => (
							<ListGroup.Item  /* href={hit.url} */ key={hit.id}>
								<h2 className="h4">{hit.title}</h2>
								<p className="text-muted small mb-0">Episode {hit.episode_id}, directed by {hit.director}</p>
							</ListGroup.Item>
						))}
					</ListGroup>


				</div>
			)}
		</>
    )
};

export default FilmsPage;