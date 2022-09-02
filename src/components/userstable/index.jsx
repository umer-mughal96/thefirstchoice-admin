import {
	Flex,
	Table,
	Progress,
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
import Card from "components/card/Card";
import Menu from "components/menu/MainMenu";

// Assets
import {MdCheckCircle, MdCancel, MdOutlineError} from "react-icons/md";
import {useHistory} from "react-router-dom";
import { SearchBar } from "components/navbar/searchBar/SearchBar";
import {memberships} from "constants/membership";
export default function UsersTable(props) {
	const {columnsData, tableData} = props;
	const history = useHistory();
	const columns = useMemo(() => columnsData, [columnsData]);
	const data = useMemo(() => tableData, [tableData]);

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
					All Users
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
										data = (
											<Text color={textColor} fontSize='sm' fontWeight='700' onClick={() => history.push(`/admin/user/${cell.value}`)} >
												{cell.value}
											</Text>
										);
									} else if (cell.column.Header === "ACC STATUS") {
										data = (
											<Flex align='center'>
												<Icon
													w='24px'
													h='24px'
													me='5px'
													color={
														cell.value
															? "green.500"
															:  "red.500"
													}
													as={
														cell.value
															? MdCheckCircle
															:
															MdCancel
													}
												/>
												<Text color={textColor} fontSize='sm' fontWeight='700'>
													{cell.value}
												</Text>
											</Flex>
										);
									}
									else if (cell.column.Header === "BLOCK STATUS") {
										data = (
											<Flex align='center'>
												<Icon
													w='24px'
													h='24px'
													me='5px'
													color={
														!cell.value
															? "red.500"
															:  
															"green.500"
													}
													as={
														!cell.value
															? MdCancel
															:
															MdCheckCircle
															
													}
												/>
												<Text color={textColor} fontSize='sm' fontWeight='700'>
													{cell.value}
												</Text>
											</Flex>
										);
									}
									else if (cell.column.Header === "DATE") {
										data = (
											<Text color={textColor} fontSize='sm' fontWeight='700'>
												{cell.value}
											</Text>
										);
									} else if (cell.column.Header === "MEMBERSHIP") {
										data = (
											<Text color={textColor} fontSize='sm' fontWeight='700'>
												{cell.value == 0 ? 'NA' : memberships.find((mem) => mem.membershipId == cell.value).title  }
											</Text>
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
