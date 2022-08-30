import { Heading, Stack, VStack } from '@chakra-ui/react'
import NoTableHistory from 'components/card/NoTableHistory'
import PaginatedItems from 'components/pagination'
import React from 'react'
import WithdrawTable from './components/table/WithdrawTable'

const Withdraw = () => {
  return (
    <Stack
      width={"100%"}
      direction={"column"}
      alignItems={"center"}
      spacing={10}
      pt={{ base: "180px", md: "80px", xl: "80px" }}
    >
      
      {/* {loading ? 
      (
      <CircularProgress isIndeterminate={true} />
      )
      :
        withdrawls?.withdraws?.length > 0 ? (
        <VStack width={"100%"}>
          <WithdrawTable
            columnsData={withdrawTableData}
            tableData={withdrawls?.withdraws}
            addQuery={addQuery}
            removeQuery={removeQuery}
          />
          <PaginatedItems
            itemsPerPage={limit}
            handlePageClickForApi={handlePageClick}
            itemsCount={withdrawls?.pagination?.total}
          />
        </VStack>
      ) : (
        <Stack width={"100%"} pt={{ base: "180px", md: "60px", xl: "60px" }}>
          <NoTableHistory name={"withdrawl history"} description={'withdrawls created'} />
        </Stack>
      )} */}
    </Stack>
  )
}

export default Withdraw