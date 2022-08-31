import { Box, Button, CircularProgress, HStack, VStack } from "@chakra-ui/react";
import React, { Fragment, useEffect } from "react";
import { columnsDataComplex } from "views/admin/dataTables/variables/columnsData";
import { useDispatch, useSelector } from "react-redux";
import { getAllUsersAccounts } from "actions/admin/admin";
import { useHistory, useLocation } from "react-router-dom";
import PaginatedItems from "components/pagination";
import { useState } from "react";
import FundsTable from "components/fundstable";
import {getAllUsersFunds} from "actions/admin/admin";
import {fundsColumnData} from "../dataTables/variables/columnsData";

const Funds = () => {
  const dispatch = useDispatch();
  const { funds, loading } = useSelector((s) => s.Admin);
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
      getAllUsersFunds(
        location.search ? location.search : `?limit=${limit}&skip=0`
      )
    );
    setIsLoading(false)
  }, [location.search]);

  const handlePageClick = (offset, pageCount) => {
    addQuery("skip", offset);
  };
  return (
    <VStack width={"100%"} mt="5rem" spacing="24px">
      {isLoading ? 
      (
      <CircularProgress isIndeterminate={true} />
      )
      :
      funds?.funds.length > 0 && (
        <Fragment>
          <FundsTable
            columnsData={fundsColumnData}
            tableData={funds.funds}
            addQuery={addQuery}
            removeQuery={removeQuery}
          />
          <PaginatedItems
            itemsPerPage={limit}
            handlePageClickForApi={handlePageClick}
            itemsCount={funds.pagination.total}
          />
        </Fragment>
      )}
    </VStack>
  );
};

export default Funds;
