import { Heading, Stack } from '@chakra-ui/react'
import React from 'react'

const UserSupport = () => {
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
        supportTickets?.tickets.length > 0 ? (
          <Stack width={"100%"}>
            <UserSupportTable
              columnsData={supportTableData}
              tableData={supportTickets.tickets}
              addQuery={addQuery}
              removeQuery={removeQuery}
            />
            <PaginatedItems
              itemsPerPage={limit}
              handlePageClickForApi={handlePageClick}
              itemsCount={supportTickets.pagination.total}
            />
          </Stack>
        ) : (
          <Stack width={"100%"} pt={{ base: "180px", md: "80px", xl: "80px" }}>
            <NoTableHistory name={"user tickets"} description={'tickets create'} />
          </Stack>
        )} */}
    </Stack>
  )
}

export default UserSupport