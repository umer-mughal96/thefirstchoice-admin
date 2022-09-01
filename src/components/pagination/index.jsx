import React, { useEffect, useState } from 'react';
import './pagination.css'
import ReactPaginate from 'react-paginate';

const items = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14];

function PaginatedItems({ itemsPerPage, handlePageClickForApi , itemsCount }) {
  // We start with an empty list of items.
  const [currentItems, setCurrentItems] = useState(null);
  const [pageCount, setPageCount] = useState(0);
  // Here we use item offsets; we could also use page offsets
  // following the API or data you're working with.
  const [itemOffset, setItemOffset] = useState(0);

  useEffect(() => {
    // Fetch items from another resources.
    const endOffset = itemOffset + itemsPerPage;
    console.log(`Loading items from ${itemOffset} to ${endOffset}`);
    setCurrentItems(items.slice(itemOffset, endOffset));
    setPageCount(Math.ceil(itemsCount / itemsPerPage));
  }, [itemOffset, itemsPerPage]);

  // Invoke when user click to request another page.
  const handlePageClick = (event) => {
    const newOffset = (event.selected * itemsPerPage) % itemsCount;
    console.log(
      `User requested page number ${event.selected}, which is offset ${newOffset}`
    );
    setItemOffset(newOffset);
	handlePageClickForApi(newOffset , pageCount)
  };

  return (
	<div style={{display : 'flex' , flexDirection : 'row' , justifyContent : 'center' , marginTop : '20px'}}>
	{/* <Items currentItems={currentItems} /> */}
	<ReactPaginate
	  breakLabel="..."
	  nextLabel=">"
	  onPageChange={handlePageClick}
	  pageRangeDisplayed={5}
	  pageCount={pageCount}
	  previousLabel="<"
	  renderOnZeroPageCount={null}
	  disabledClassName={'disabled-next-previous'}
	  activeLinkClassName={'active-page'}
	  pageClassName={'inactive-li'}
	  previousLinkClassName='prev-arrow'
	  nextLinkClassName='next-arrow'
	/>
  </div>
  );
}


export default PaginatedItems;
