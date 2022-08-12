import { Box, Button, HStack, VStack } from "@chakra-ui/react";
import React, { Fragment, useEffect } from "react";
import ComplexTable from "views/admin/dataTables/components/ComplexTable";
import { columnsDataComplex } from "views/admin/dataTables/variables/columnsData";
import tableDataComplex from "views/admin/dataTables/variables/tableDataComplex.json";
import { useDispatch, useSelector } from "react-redux";
import { getAllUsersAccounts } from "actions/admin/admin";
import { useHistory, useLocation } from "react-router-dom";
import PaginatedItems from "components/pagination";
import { useState } from "react";

const Users = () => {
  const dispatch = useDispatch();
  const { allUsers } = useSelector((s) => s.Admin);
  const history = useHistory();
  const location = useLocation();
  const [limit, pageLimit] = useState(5);

  const addQuery = (key, value) => {
    let pathname = location.pathname;
    // returns path: '/app/books'
    let searchParams = new URLSearchParams(location.search);
    // returns the existing query string: '?type=fiction&author=fahid'
    searchParams.set(key, value);
    history.push({
      pathname: pathname,
      search: searchParams.toString(),
    });
  };

  const removeQuery = (key) => {
    let pathname = location.pathname;
    // returns path: '/app/books'
    let searchParams = new URLSearchParams(location.search);
    // returns the existing query string: '?type=fiction&author=fahid'
    searchParams.delete(key);
    history.push({
      pathname: pathname,
      search: searchParams.toString(),
    });
  };


  useEffect(() => {
    
	if(location.search){
		dispatch(getAllUsersAccounts(location.search ? location.search : `?limit=${limit}&skip=0&activated=true`));
	}else{
		// history.push(`/admin/users?limit=${limit}&skip=0&activated=true`)

	}
  }, [location.search]);

  const handlePageClick = (offset, pageCount) => {
    addQuery("skip", offset);
  };
  return (
    <VStack width={"100%"} mt="5rem" spacing="24px">
      <Button onClick={() => addQuery("activated", "true")}>Activated True</Button>
      <Button onClick={() => removeQuery("activated")}>Remove Activated</Button>
      <Button onClick={() => addQuery("username", "umerfarooq")}>
        Add Username
      </Button>
      <Button onClick={() => removeQuery("username")}>Remove Username</Button>
      <PaginatedItems
        itemsPerPage={5}
        handlePageClickForApi={handlePageClick}
      />
      {allUsers && (
        <Fragment>
          <ComplexTable columnsData={columnsDataComplex} tableData={allUsers} />
        </Fragment>
      )}
    </VStack>
  );
};

export default Users;
