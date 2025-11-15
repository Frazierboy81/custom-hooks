import usePagination from "../hooks/usePagination";
import { useState } from "react";
import DebounceSearchDemo from "./DebounceSearchDemo";



function PaginationDemo() {
    const [items, setItems] = useState(
        Array.from({length: 100 }, (_, i) => "Item" + (i + 1)),
        setItems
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

    if (currentPage) {
        return items
    }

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
                <div>{currentItems}</div>
                <div>Total Pages: {totalPages}</div>
                <div>Current Page: {currentPage}</div>
                <div> Items: {itemsOnCurrentPage}</div>


        </div>

        <div>
                {items.map(t => (
                    <ul key={t.id}>
                        <div>{t.length}</div>
                        <div>
                            
                        </div>
                        {/* <button onClick={() => handleDelete(t.id)}>delete</button> */}
                    </ul>
                ))}
            </div>
            
        </div>
    )
}
export default PaginationDemo;
