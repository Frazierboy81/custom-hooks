import usePagination from "../hooks/usePagination";
import { useState } from "react";



function PaginationDemo() {
    const [items, setItems] = useState(
        Array.from({length: 100 }, (_, i) => "Item" + (i + 1)),
    );

    const [itemsPerPage, setItemsPerPage] = useState(10);

    const {
        currentPage,
        totalPages,
        startIndex,
        endIndex,
        itemsOnCurrentPage,
        setPage,
        nextPage,
        prevPage,
        canNextPage,
        canPrevPage,
    } = usePagination(items.length, itemsPerPage);

    const currentItems = items.slice(startIndex, endIndex);

    return (
        <div>
            <h2>Pagination Demo</h2>
        <div>

            <select value={itemsPerPage} onChange={(event) => setItemsPerPage(parseInt(event.target.value))}>
                <option value="5">5</option>
                <option value="10">10</option>
                <option value="15">15</option>
                <option value="20">20</option>
            </select>

                <div>Total Items: {items.length}</div>

        </div>

        <div>
            
        </div>
            
        </div>
    )
}
export default PaginationDemo;
