import { CircularProgress, Heading, Stack, VStack } from '@chakra-ui/react'
import { getAllUsersWithdraws } from 'actions/admin/admin'
import NoTableHistory from 'components/card/NoTableHistory'
import PaginatedItems from 'components/pagination'
import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useHistory, useLocation } from 'react-router-dom'
import { withdrawColumnData } from '../dataTables/variables/columnsData'
import WithdrawTable from './components/table/WithdrawTable'

const Withdraw = () => {

  const dispatch = useDispatch();
  const history = useHistory();
  const location = useLocation();
  const [limit, pageLimit] = useState(5);
  const [isLoading, setIsLoading] = useState(false)

  const { withdraws } = useSelector(s => s.Admin)
  
  console.log('all withdraws', withdraws)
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
      getAllUsersWithdraws(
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
        withdraws?.withdraws?.length > 0 ? (
        <VStack width={"100%"}>
          <WithdrawTable
            columnsData={withdrawColumnData}
            tableData={withdraws?.withdraws}
            addQuery={addQuery}
            removeQuery={removeQuery}
          />
          <PaginatedItems
            itemsPerPage={limit}
            handlePageClickForApi={handlePageClick}
            itemsCount={withdraws?.pagination?.total}
          />
        </VStack>
      ) : (
        <Stack width={"100%"} pt={{ base: "180px", md: "60px", xl: "60px" }}>
          <NoTableHistory name={"withdrawl history"} description={'withdrawls created'} />
        </Stack>
      )}
    </Stack>
  )
}

export default Withdraw