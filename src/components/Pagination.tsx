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
        <div className="d-flex justify-content-between align-items-center">
            <div className="prev">
                <Button
                    disabled={!hasPreviousPage}
                    onClick={onPreviousPage}
                    variant="primary"
                >
                    Previous Page
                </Button>
            </div>

            <div className="page"> Page {page} / {totalPages}</div>

            <div className="next">
                <Button
                    disabled={!hasNextPage}
                    onClick={onNextPage}
                    variant="primary"
                >
                    Next Page
                </Button>
            </div>
        </div>
    )
};


export default Pagination;