import { CircularProgress, Heading, Stack } from '@chakra-ui/react'
import { getAllUsersTickets } from 'actions/admin/admin';
import NoTableHistory from 'components/card/NoTableHistory';
import PaginatedItems from 'components/pagination';
import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { useHistory, useLocation } from 'react-router-dom';
import { userSupportColumnData } from '../dataTables/variables/columnsData';
import UserSupportTable from './components/table/UserSupportTable';

const UserSupport = () => {

  const dispatch = useDispatch();
  const { tickets, loading } = useSelector((s) => s.Admin);
  const history = useHistory();
  const location = useLocation();
  const [limit, pageLimit] = useState(5);
  const [isLoading, setIsLoading] = useState(false)

  const addQuery = (key, value) => {
    let pathname = location.pathname;
    let searchParams = new URLSearchParams(location.search);
    searchParams.set(key, value);
    history.push({
      pathname: pathname,
      search: searchParams.toString(),
    });
  };

  const removeQuery = (key) => {
    let pathname = location.pathname;
    let searchParams = new URLSearchParams(location.search);
    searchParams.delete(key);
    history.push({
      pathname: pathname,
      search: searchParams.toString(),
    });
  };

  useEffect(() => {
    setIsLoading(true)
    dispatch(
      getAllUsersTickets(
        location.search ? location.search : `?limit=${limit}&skip=0`
      )
    );
    setIsLoading(false)
  }, [location.search]);

  const handlePageClick = (offset, pageCount) => {
    addQuery("skip", offset);
  };

  return (
    <Stack
      width={"100%"}
      direction={"column"}
      alignItems={"center"}
      spacing={10}
      pt={{ base: "180px", md: "80px", xl: "80px" }}
    >
      {isLoading ? 
      (
      <CircularProgress isIndeterminate={true} />
      )
      :
        tickets?.supports?.length > 0 ? (
          <Stack width={"100%"}>
            <UserSupportTable
              columnsData={userSupportColumnData}
              tableData={tickets.supports}
              addQuery={addQuery}
              removeQuery={removeQuery}
            />
            <PaginatedItems
              itemsPerPage={limit}
              handlePageClickForApi={handlePageClick}
              itemsCount={tickets.pagination.total}
            />
          </Stack>
        ) : (
          <Stack width={"100%"} pt={{ base: "180px", md: "80px", xl: "80px" }}>
            <NoTableHistory name={"user tickets"} description={'tickets create'} />
          </Stack>
        )}
    </Stack>
  )
}

export default UserSupport