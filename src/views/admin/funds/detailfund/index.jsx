import React, { Fragment, useEffect, useState } from "react";
import {
  Box,
  Button,
  HStack,
  Icon,
  Text,
  Textarea,
  useColorModeValue,
  VStack,
} from "@chakra-ui/react";
import Card from "components/card/Card";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheck, faCross, faXmark } from "@fortawesome/free-solid-svg-icons";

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

  const [disapproveReason, setDisapproveReason] = useState('');
  const [disapproveState, setDisapproveState] = useState(false)

  const approveHandler = () =>{

  }

  const disapproveHandler = () =>{
    setDisapproveState(!disapproveState)
  }

  const reasonHandler = () =>{

  }

  const submitHandler = () =>{
    setDisapproveState(false)
  }

  console.log("🚀 ~ file: index.jsx ~ line 4 ~ DetailFund ~ match", match);
  return (
    <VStack width={"100%"} mt="5rem" spacing="24px">
      <Card gap={2}>
        <Text
          color={textColorPrimary}
          fontWeight="bold"
          fontSize="2xl"
          mt="10px"
          mb="4px"
        >
          Funds Detail
        </Text>
        <VStack spacing={4}>
          <Card
            bg={bg}
            display={"flex"}
            flexDirection={"row"}
            justifyContent={"space-between"}
            boxShadow={bShadow}
            {...rest}
          >
            <Box display={"flex"} flexDirection={"column"} gap={4}>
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

                <Button colorScheme="teal" variant="outline" onClick={approveHandler}>
                  <FontAwesomeIcon icon={faCheck} />
                </Button>
              </VStack>
              <VStack>
                <Text fontWeight="500" color={textColorSecondary} fontSize="sm">
                  Disapprove
                </Text>
                <Button colorScheme="teal" variant="outline" onClick={disapproveHandler}>
                  <FontAwesomeIcon icon={faXmark} />
                </Button>
              </VStack>
            </Box>
          </Card>


{disapproveState && 
          <Card
            bg={bg}
            display={"flex"}
            flexDirection={"column"}
            justifyContent={"flex-start"}
            boxShadow={bShadow}
            gap={4}
            {...rest}
          >
            <Text>Reason</Text>
            <Textarea
              value={disapproveReason}
              onChange={reasonHandler}
              placeholder="Here is a sample placeholder"
              size="sm"
              borderRadius={'16px'}
            />
            <Button colorScheme="white" border={'none'} variant="outline" background={'#7551ff'} onClick={submitHandler}>
              Submit
            </Button>
          </Card>
          }
        </VStack>
      </Card>
    </VStack>
  );
};

export default DetailFund;
