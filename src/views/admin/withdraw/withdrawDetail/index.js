import {
  Box,
  Button,
  Input,
  Stack,
  Text,
  Textarea,
  useColorModeValue,
  VStack,
} from "@chakra-ui/react";
import { faCheck, faXmark } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { approveWithdraw } from "actions/admin/admin";
import Card from "components/card/Card";
import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";

const WithdrawDetail = ({ match }, props) => {
  const textColorPrimary = useColorModeValue("secondaryGray.900", "white");
  const bg = useColorModeValue("gray.100", "navy.700");
  const bShadow = useColorModeValue(
    "0px 18px 40px rgb(112 144 176 / 12%)",
    "unset"
  );
  const buttonBg = useColorModeValue("#422AFB", "#7551FF");

  const textColorSecondary = "gray.400";
  const { ...rest } = props;
  const { id } = match.params;
  const disaptch = useDispatch()

  const [approveDisapproveObj, setApproveDispproveObj] = useState({
    sn: null,
    status: null,
    trxId: null,
    reason: null,
  });
  const [showReplyDialog, setShowReplyDialog] = useState(false);
  const [ifFundApproved, setIfFundApproved] = useState("");

  const submitHandler = (status) => {
    if(status == 'approved'){
      setApproveDispproveObj({
        ...approveDisapproveObj, status : status
      })
      console.log(approveDisapproveObj)
      // disaptch(approveWithdraw(approveDisapproveObj))
    }
    if(status == 'cancelled'){

    }
  };

  const approveDialog = () => {
    setShowReplyDialog("approve");
  };

  const disapproveDialog = () => {
    setShowReplyDialog("disapprove");
  };

  useEffect(()=>{
    if(id){
      
    }
    setApproveDispproveObj({
      ...approveDisapproveObj, sn : id
    })
  },[])

  return (
    <Stack
      width={"100%"}
      direction={"column"}
      alignItems={"center"}
      spacing={10}
      pt={{ base: "180px", md: "80px", xl: "80px" }}
    >
      <Card gap={2}>
        <Text
          color={textColorPrimary}
          fontWeight="bold"
          fontSize="2xl"
          mt="10px"
          mb="4px"
        >
          Withdraw Detail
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
                Withdrawl ID
              </Text>
              <Text color={textColorPrimary} fontWeight="500" fontSize="md">
                {id}
              </Text>
            </Box>

            <Box
              display={"flex"}
              flexDirection={"row"}
              gap={6}
              alignItems={"center"}
            >
              {ifFundApproved == "approve" ? (
                <Text>Approved</Text>
              ) : ifFundApproved == "disapprove" ? (
                <Text>Canceled</Text>
              ) : (
                <>
                  <VStack>
                    <Text
                      fontWeight="500"
                      color={textColorSecondary}
                      fontSize="sm"
                    >
                      Approve
                    </Text>

                    <Button
                      colorScheme="green"
                      variant="outline"
                      onClick={approveDialog}
                    >
                      <FontAwesomeIcon icon={faCheck} />
                    </Button>
                  </VStack>

                  <VStack>
                    <Text
                      fontWeight="500"
                      color={textColorSecondary}
                      fontSize="sm"
                    >
                      Disapprove
                    </Text>

                    <Button
                      colorScheme="red"
                      variant="outline"
                      onClick={disapproveDialog}
                    >
                      <FontAwesomeIcon icon={faXmark} />
                    </Button>
                  </VStack>
                </>
              )}
            </Box>
          </Card>

          {showReplyDialog == "approve" ? (
            <Card
              bg={bg}
              display={"flex"}
              flexDirection={"column"}
              justifyContent={"flex-start"}
              boxShadow={bShadow}
              gap={4}
              {...rest}
            >
              <Text>Transaction ID</Text>
              <Input
                isRequired={true}
                variant="auth"
                fontSize="sm"
                ms={{ base: "0px", md: "0px" }}
                type="text"
                name="trxId"
                placeholder="Enter Transaction ID!..."
                mb="24px"
                fontWeight="500"
                size="lg"
                onChange={(e)=> setApproveDispproveObj({ ...approveDisapproveObj, trxId: e.target.value })}

              />
              <Button
                color={"white"}
                border={"none"}
                variant="outline"
                background={buttonBg}
                onClick={() => submitHandler('approved')}
              >
                Submit
              </Button>
            </Card>
          ) : showReplyDialog == "disapprove" ? (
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
                value={approveDisapproveObj.msg}
                onChange={(e) =>
                  setApproveDispproveObj({
                    ...approveDisapproveObj,
                    reason: e.target.value,
                  })
                }
                placeholder="Reply to Decline!..."
                size="sm"
                borderRadius={"16px"}
              />
              <Button
                color={"white"}
                border={"none"}
                variant="outline"
                background={buttonBg}
                onClick={() => submitHandler('cancelled')}
              >
                Submit
              </Button>
            </Card>
          ) : (
            ""
          )}
        </VStack>
      </Card>
    </Stack>
  );
};

export default WithdrawDetail;
