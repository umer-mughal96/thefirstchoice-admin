import React, { Fragment, useEffect } from "react";
import {
  Box,
  Button,
  HStack,
  Icon,
  Text,
  useColorModeValue,
  VStack,
} from "@chakra-ui/react";
import Card from "components/card/Card";

const DetailFund = ({ match }, props) => {
  const textColorPrimary = useColorModeValue("secondaryGray.900", "white");
  const bg = useColorModeValue("gray.100", "navy.700");
  const bShadow = useColorModeValue(
    "0px 18px 40px rgb(112 144 176 / 12%)",
    "unset"
  );

  const textColorSecondary = "gray.400";
  const { ...rest } = props;
  const { username } = match.params;

  console.log("🚀 ~ file: index.jsx ~ line 4 ~ DetailFund ~ match", match);
  return (
    <VStack width={"100%"} mt="5rem" spacing="24px">
      <Card>
        <Text
          color={textColorPrimary}
          fontWeight="bold"
          fontSize="2xl"
          mt="10px"
          mb="4px"
        >
          Funds Detail
        </Text>
        <VStack>
          <Card
            bg={bg}
            display={"flex"}
            flexDirection={"row"}
            justifyContent={"space-between"}
            boxShadow={bShadow}
            {...rest}
          >
            <Box>
              <Text fontWeight="500" color={textColorSecondary} fontSize="sm">
                User Fund
              </Text>
              <Text color={textColorPrimary} fontWeight="500" fontSize="md">
                Username
              </Text>
            </Box>

            <Box display={"flex"} flexDirection={"row"} gap={6}>
              <VStack>
                <Text fontWeight="500" color={textColorSecondary} fontSize="sm">
                  Approve
                </Text>

                <Button colorScheme="teal" variant="outline">
                  {/* <Icon as={fa} width='20px' height='20px' color='inherit'/> */}
                </Button>
              </VStack>
              <VStack>
                <Text fontWeight="500" color={textColorSecondary} fontSize="sm">
                  Disapprove
                </Text>
              </VStack>
            </Box>
          </Card>
        </VStack>
      </Card>
    </VStack>
  );
};

export default DetailFund;
