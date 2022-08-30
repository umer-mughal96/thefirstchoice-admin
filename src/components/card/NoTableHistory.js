import {
  Heading,
  HStack,
  Text,
  useColorModeValue,
  VStack,
} from "@chakra-ui/react";
import React from "react";

const NoTableHistory = ({ name, description }) => {
  const textColorPrimary = useColorModeValue("secondaryGray.900", "white");
  const bgSecondary = useColorModeValue("#FCEAEA", "navy.700");
  const bg = useColorModeValue("white", "navy.800");
  return (
    <VStack width={"100%"} alignItems={"center"} spacing={10}>
      <VStack
        width={"70%"}
        py={"34px"}
        px={"26px"}
        background={bg}
        borderRadius={"20px"}
      >
        <HStack
          width={"100%"}
          background={bgSecondary}
          color={"#EB5F60"}
          p={"10px"}
          borderRadius={"0.358rem"}
          justifyContent={"center"}
        >
          <Text>There is no {name}</Text>
        </HStack>
      </VStack>
      <Text color={"#EB5F60"}>
        <b>Note:</b> When your {description} ,then the table wll be displayed! 
      </Text>
    </VStack>
  );
};

export default NoTableHistory;
