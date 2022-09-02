import {
  Box,
  Button,
  Input,
  Stack,
  Text,
  Textarea,
  useColorModeValue,
  VStack,
  useToast
} from "@chakra-ui/react";
import { faCheck, faXmark } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { getUserAllWithdraws } from "actions/admin/admin";
import { disapproveWithdraw } from "actions/admin/admin";
import { approveWithdraw } from "actions/admin/admin";
import Card from "components/card/Card";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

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
  const toast = useToast();
  const {withdraws, withdrawDetail} = useSelector(s => s.Admin)
  const dispatch = useDispatch();

  const [approveObj, setApproveObj] = useState({
    sn: null,
    status: 'approved',
    trxId: null,
  });

  const [disapproveObj, setDisapproveObj] = useState({
    sn: null,
    status: 'cancelled',
    reason: null,
  })
  const [showReplyDialog, setShowReplyDialog] = useState(false);
  const [ifFundApproved, setIfFundApproved] = useState("");


  const approveDialog = () => {
    setShowReplyDialog("approve");
  };

  const disapproveDialog = () => {
    setShowReplyDialog("disapprove");
  };

  const approveHandler = () =>{
    if(approveObj.sn && approveObj.status){
      if(approveObj.trxId == null){
        toast({
          title: 'Transaction ID',
          description: 'Transaction ID should not be empty!',
          status: "error",
          duration: 3000,
          isClosable: true,
          position: "top",
          });
      }else{
        disaptch(approveWithdraw(approveObj, toast))
        setShowReplyDialog('')
      }
      
    }
  }

  const disapproveHandler = () =>{
    console.log(disapproveObj)
    if(disapproveObj.sn && disapproveObj.status){
      if(disapproveObj.reason == null){
        toast({
          title: 'Reason',
          description: 'Reason should not be empty!',
          status: "error",
          duration: 3000,
          isClosable: true,
          position: "top",
          });
      }else{
        disaptch(disapproveWithdraw(disapproveObj, toast))
        setShowReplyDialog('')
      }
      
    }
  }
  useEffect(() => {
    if (id) {
      dispatch(getUserAllWithdraws(id));
    }
  }, [id]);


  useEffect(()=>{
    if(withdraws){
      let userObj = withdraws?.withdraws?.find(u => u._id.includes(id))
      console.log("🚀 ~ file: index.jsx ~ line 79 ~ useEffect ~ status", userObj)
    
      if(userObj){
        setIfFundApproved(userObj?.status)
        setApproveObj({
          ...approveObj, sn : userObj?.serialNumber
        })
        setDisapproveObj({
          ...disapproveObj, sn : userObj?.serialNumber
        })
      }
    }
  },[withdraws])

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
            <Box display={"flex"} flexDirection={"row"} gap={2}>
			<Text fontWeight="500" color={textColorSecondary}  fontSize="sm">
                Username:
              </Text>
              <Text color={textColorPrimary} fontWeight="500"  fontSize="md">
                {withdrawDetail?.userId.username}
              </Text>
			  <Text fontWeight="500" color={textColorSecondary} ml="140px" fontSize="sm">
                Amount:
              </Text>
              <Text color={textColorPrimary} fontWeight="500" fontSize="md">
			  {withdrawDetail?.amount}
              </Text>
			  <Text fontWeight="500" color={textColorSecondary} ml="140px" fontSize="sm">
                Status:
              </Text>
              <Text color={textColorPrimary} fontWeight="500" fontSize="md">
			  {withdrawDetail?.status}
              </Text>
            </Box>

            <Box
              display={"flex"}
              flexDirection={"row"}
              gap={6}
              alignItems={"center"}
            >
              {withdrawDetail?.status == "approved" ? (
                <Text>Approved</Text>
              ) : withdrawDetail?.status == "cancelled" ? (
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
                onChange={(e)=> setApproveObj({ ...approveObj, trxId: e.target.value })}

              />
              <Button
                color={"white"}
                border={"none"}
                variant="outline"
                background={buttonBg}
                onClick={approveHandler}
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
                value={disapproveObj.reason}
                onChange={(e) =>
                  setDisapproveObj({
                    ...disapproveObj,
                    reason: e.target.value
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
                onClick={disapproveHandler}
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
