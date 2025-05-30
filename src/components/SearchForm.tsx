import { Button, Form } from "react-bootstrap";

interface SearchFormProps {
    inputSearch: string;
    pageName: string;
    handleSubmit: (e: React.FormEvent) => void;
    setInputSearch: (inputSearch: string) => void;
};  


const SearchForm: React.FC<SearchFormProps> = ({ inputSearch, pageName, handleSubmit, setInputSearch }) => {
    return (
        <Form className="search-form mb-4" onSubmit={handleSubmit}>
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
                    May the search be with you
                </Button>
            </div>
        </Form>
    )
};

export default SearchForm;