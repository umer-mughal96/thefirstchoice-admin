import { Box, HStack, VStack } from "@chakra-ui/react";
import PaginatedItems from "components/pagination";
import Pagination from "components/pagination";
import React, {useEffect} from "react";
import ComplexTable from "views/admin/dataTables/components/ComplexTable";
import { columnsDataComplex } from "views/admin/dataTables/variables/columnsData";
import tableDataComplex from "views/admin/dataTables/variables/tableDataComplex.json";
import {useDispatch, useSelector} from "react-redux";
import {getAllUsersAccounts} from "actions/admin/admin";






const Users = () => {
	const dispatch = useDispatch();
	useEffect(() => {
		dispatch(getAllUsersAccounts())
	},[])
  return (
    <VStack width={"100%"} mt="5rem" spacing="24px">
      <ComplexTable
        columnsData={columnsDataComplex}
        tableData={tableDataComplex}
      />
      <PaginatedItems itemsPerPage={4} />
    </VStack>
  );
};

export default Users;
