
import React, { Fragment, useEffect } from "react";
import { Box, Button, HStack, VStack } from "@chakra-ui/react";





const DetailFund = ({ match }) => {
  const { username } = match.params;

  console.log("🚀 ~ file: index.jsx ~ line 4 ~ DetailFund ~ match", match);
  return (
	<VStack width={"100%"} mt="5rem" spacing="24px">

	<Button>
	   Username: {username}
	</Button>

  </VStack>)
};

export default DetailFund;
