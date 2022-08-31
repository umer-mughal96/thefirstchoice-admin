import { Box, Button, CircularProgress, Heading, HStack, VStack } from "@chakra-ui/react";
import React, { Fragment, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getAllUsersAccounts } from "actions/admin/admin";
import { useHistory, useLocation } from "react-router-dom";
import PaginatedItems from "components/pagination";
import { useState } from "react";
import UsersTable from "components/userstable";
import {usersColumnData} from "../dataTables/variables/columnsData";
import { SearchBar } from "components/navbar/searchBar/SearchBar";

const Users = () => {
  const dispatch = useDispatch();
  const { users, loading } = useSelector((s) => s.Admin);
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
      getAllUsersAccounts(
        location.search ? location.search : `?limit=${limit}&skip=0`
      )
    );
    setIsLoading(false)
  }, [location.search]);

  const handlePageClick = (offset, pageCount) => {
    addQuery("skip", offset);
  };

  const [searchedMembers, setSearchedMembers] = useState([]);
  console.log("🚀 ~ file: index.jsx ~ line 52 ~ Users ~ searchedMembers", searchedMembers)

  const searchHandler = (value) =>{
    console.log("🚀 ~ file: SearchBar.js ~ line 21 ~ searchHandler ~ value", value)
    const arr = users?.users?.filter(u => u?.username.includes(value))
    setSearchedMembers(arr)
    console.log('filtered array :', arr)

  }


  return (
    <VStack width={"100%"} mt="5rem" spacing="24px">
      {/* <HStack width={'100%'} justifyContent={'flex-end'}>
        <HStack padding={'10px'} width={'40%'} borderRadius={'30px'} background={'white'}>
      <SearchBar barSize={'100%'} searchHandler={searchHandler}/>
      </HStack>
      </HStack> */}
      
      {/* {loading ? 
      (
      <CircularProgress isIndeterminate={true} />
      )
      :
      searchedMembers?.length > 0 ?  
      (
        <Fragment>
          <UsersTable
            columnsData={usersColumnData}
            tableData={searchedMembers}
            addQuery={addQuery}
            removeQuery={removeQuery}
          />
          <PaginatedItems
            itemsPerPage={limit}
            handlePageClickForApi={handlePageClick}
            itemsCount={users?.pagination.total}
          />
        </Fragment>
      )
      : */}
      {
      isLoading ? 
      (
      <CircularProgress isIndeterminate={true} />
      )
      :
      users?.users?.length > 0 &&
      (
        <Fragment>
          <UsersTable
            columnsData={usersColumnData}
            tableData={users?.users}
            addQuery={addQuery}
            removeQuery={removeQuery}
          />
          <PaginatedItems
            itemsPerPage={limit}
            handlePageClickForApi={handlePageClick}
            itemsCount={users.pagination.total}
          />
        </Fragment>
      )
    }
    </VStack>
  );
};

export default Users;
