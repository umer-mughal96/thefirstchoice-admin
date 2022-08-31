import {
    Flex,
    Table,
    Icon,
    Tbody,
    Td,
    Text,
    Th,
    Thead,
    Tr,
    useColorModeValue,
  } from "@chakra-ui/react";
  import React, {useMemo} from "react";
  import {
    useGlobalFilter,
    usePagination,
    useSortBy,
    useTable,
  } from "react-table";
  // Custom components
  import Card from "../../../../../components/card/Card";
  // Assets
  import {MdCheckCircle, MdCancel} from "react-icons/md";
import { useHistory } from "react-router-dom/cjs/react-router-dom";
  const WithdrawTable
   = (props) => {
    const {columnsData, tableData} = props;
    const columns = useMemo(() => columnsData, [columnsData]);
    const data = useMemo(() => tableData, [tableData]);
    const history = useHistory();
    const tableInstance = useTable(
        {
            columns,
            data,
        },
        useGlobalFilter,
        useSortBy,
        usePagination
    );
    const {
        getTableProps,
        getTableBodyProps,
        headerGroups,
        page,
        prepareRow,
        initialState,
    } = tableInstance;
    initialState.pageSize = 5;
    const textColor = useColorModeValue("secondaryGray.900", "white");
    const borderColor = useColorModeValue("gray.200", "whiteAlpha.100");
    console.log(headerGroups)
    return (
        <Card
            direction='column'
            w='100%'
            px='0px'
            overflowX={{sm: "scroll", lg: "hidden"}}>
            <Flex px='25px' justify='space-between' mb='20px' align='center'>
                <Text
                    color={textColor}
                    fontSize='22px'
                    fontWeight='700'
                    lineHeight='100%'>
                    Withdraw Request
                </Text>
            </Flex>
            <Table {...getTableProps()} variant='simple' color='gray.500' mb='24px'>
                <Thead>
                    {headerGroups.map((headerGroup, index) => (
                        <Tr {...headerGroup.getHeaderGroupProps()} key={index}>
                            {headerGroup.headers.map((column, index) => (
                                <Th
                                    {...column.getHeaderProps(column.getSortByToggleProps())}
                                    pe='10px'
                                    key={index}
                                    borderColor={borderColor}>
                                    <Flex
                                        justify='space-between'
                                        align='center'
                                        fontSize={{sm: "10px", lg: "12px"}}
                                        color='gray.400'>
                                        {column.render("Header")}
                                    </Flex>
                                </Th>
                            ))}
                        </Tr>
                    ))}
                </Thead>
                <Tbody {...getTableBodyProps()}>
                    {page.map((row, index) => {
                        prepareRow(row);
                        return (
                            <Tr {...row.getRowProps()} key={index}>
                                {row.cells.map((cell, index) => {
                                    let data = "";
                                    if (cell.column.Header === "USERNAME") {
                                        console.log('cell vallue', cell)
                                        data = (
                                            <Text color={textColor} fontSize='sm' fontWeight='700' onClick={() => history.push(`/admin/withdraw/${cell.row.original._id}`)}>
                                                {cell.value}
                                            </Text>
                                        );
                                    }
                                      else if (cell.column.Header === "DATE") {
                                        data = (
                                            <Text color={textColor} fontSize='sm' fontWeight='700'>
                                                {cell.value}
                                            </Text>
                                        );
                                    } else if (cell.column.Header === "AMOUNT") {
                                        data = (
                                            <Text color={textColor} fontSize='sm' fontWeight='700'>
                                                $ {cell.value}
                                            </Text>
                                        );
                                    }
                                    else if (cell.column.Header === "WITHDRAWL FEE") {
                                        const withdrawlFee = 2;
                                        data = (
                                            <Text color={textColor} fontSize='sm' fontWeight='700'>
                                                $ {withdrawlFee}
                                            </Text>
                                        );
                                    }
                                    else if (cell.column.Header === "TRX ID") {
                                        let trxId = '';
                                        if(!cell.value){
                                            trxId = <span style={{color: 'orange'}}>waiting...</span>;
                                        }else{
											data = (
												<Text color={textColor} fontSize='sm' fontWeight='700'>
													{cell.value}
												</Text>
											);
										}
                                        
                                    }else if (cell.column.Header === "REASON") {
                                        data = (
                                            <Text color={textColor} fontSize='sm' fontWeight='700'>
                                                {cell.value}
                                            </Text>
                                        );
                                    }
                                    else if (cell.column.Header === "STATUS") {
                                        data = (
                                            <Flex align='center'>
                                                <Icon
                                                    w='24px'
                                                    h='24px'
                                                    me='5px'
                                                    color={
                                                        cell.value == 'approved'
                                                            ? "green.500"
                                                            :  "red.500"
                                                    }
                                                    as={
                                                        cell.value == "approved"
                                                             ? MdCheckCircle
                                                             :MdCancel
                                                            
                                                    }
                                                />
                                                <Text color={textColor} fontSize='sm' fontWeight='700'>
                                                    {cell.value}
                                                </Text>
                                            </Flex>
                                        );
                                    }
                                    return (
                                        <Td
                                            {...cell.getCellProps()}
                                            key={index}
                                            fontSize={{sm: "14px"}}
                                            minW={{sm: "150px", md: "200px", lg: "auto"}}
                                            borderColor='transparent'>
                                            {data}
                                        </Td>
                                    );
                                })}
                            </Tr>
                        );
                    })}
                </Tbody>
            </Table>
        </Card>
    );
}

    export default WithdrawTable
