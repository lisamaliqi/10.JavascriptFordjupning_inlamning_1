import { Button } from "react-bootstrap";

interface PaginationProps {
    hasPreviousPage: boolean,
    hasNextPage: boolean,
    page: number,
    totalPages?: number,
    onPreviousPage: () => void,
    onNextPage: () => void,
};


const Pagination: React.FC<PaginationProps> = ({ hasPreviousPage, hasNextPage, page, totalPages, onPreviousPage, onNextPage }) => {
    return (
        <div className="pagination d-flex justify-content-between align-items-center">
            <div className="prev">
                <Button
                    disabled={!hasPreviousPage}
                    onClick={onPreviousPage}
                    className="glow-btn"
                >
                    Previous Page
                </Button>
            </div>

            <div className="page text-warning fw-bold"> Page {page} / {totalPages}</div>

            <div className="next">
                <Button
                    disabled={!hasNextPage}
                    onClick={onNextPage}
                    className="glow-btn"
                >
                    Next Page
                </Button>
            </div>
        </div>
    )
};


export default Pagination;