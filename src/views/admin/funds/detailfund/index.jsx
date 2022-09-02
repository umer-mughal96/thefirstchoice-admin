import React, { Fragment, useEffect, useState } from "react";
import {
  Box,
  Button,
  Text,
  Textarea,
  useColorModeValue,
  VStack,
  useToast
} from "@chakra-ui/react";
import Card from "components/card/Card";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheck, faCross, faXmark } from "@fortawesome/free-solid-svg-icons";
import { useDispatch, useSelector } from "react-redux";
import { approveFund } from "actions/admin/admin";
import { disapproveFund } from "actions/admin/admin";
import { getUserAllFunds } from "actions/admin/admin";

const DetailFund = ({ match }, props) => {

  const textColorPrimary = useColorModeValue("secondaryGray.900", "white");
  const bg = useColorModeValue("gray.100", "navy.700");
  const bShadow = useColorModeValue(
    "0px 18px 40px rgb(112 144 176 / 12%)",
    "unset"
  );

  const textColorSecondary = "gray.400";
  const { ...rest } = props;
  const { id } = match.params;

  const toast = useToast();
  const [disapproveReason, setDisapproveReason] = useState();
  const [disapproveState, setDisapproveState] = useState(false);
  const [approveDisapproveFundObj, setApproveDisapproveFundObj] = useState({
    id: id,
    status: 'pending'
  });

  const dispatch = useDispatch();
  const {loading , funds, fundDetail} = useSelector(s => s.Admin)
const [loading1 , setFundLoading1] = useState(false)
const [loading2 , setFundLoading2] = useState(false)


  
  const approveHandler = (value,obj) => {

	setFundLoading1(true)
    if(value == 'approved'){
    dispatch(approveFund(obj, toast));
  }

  };

  const disapproveHandler = (value) => {
    setDisapproveState(!disapproveState);
    setApproveDisapproveFundObj({...approveDisapproveFundObj, status: 'cancelled'})
  };

  
  
  
  const submitHandler = (value) => {
    
    approveDisapproveFundObj['reason'] = disapproveReason;
    if(id && approveDisapproveFundObj.reason && approveDisapproveFundObj.status === 'cancelled'){
      dispatch(disapproveFund(approveDisapproveFundObj, toast))
    }
    setDisapproveState(false)
    
    
  };

  useEffect(()=>{
    if(id){
      dispatch(getUserAllFunds(id, toast))
    }

  },[id])

  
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
            <Box display={"flex"} flexDirection={"row"} gap={2}>
              <Text fontWeight="500" color={textColorSecondary}  fontSize="sm">
                Username:
              </Text>
              <Text color={textColorPrimary} fontWeight="500"  fontSize="md">
                {fundDetail?.userId.username}
              </Text>
			  <Text fontWeight="500" color={textColorSecondary} ml="140px" fontSize="sm">
                Amount:
              </Text>
              <Text color={textColorPrimary} fontWeight="500" fontSize="md">
			  {fundDetail?.amount}
              </Text>
			  <Text fontWeight="500" color={textColorSecondary} ml="140px" fontSize="sm">
                Status:
              </Text>
              <Text color={textColorPrimary} fontWeight="500" fontSize="md">
			  {fundDetail?.status}
              </Text>
			  
            </Box>

            <Box display={"flex"} flexDirection={"row"} gap={6} alignItems={'center'}>
              {fundDetail?.status == 'approved' ? <Text>Approved</Text> : fundDetail?.status == 'cancelled' ? <Text>Canceled</Text> : 
              <>
              <VStack>
                <Text fontWeight="500" color={textColorSecondary} fontSize="sm">
                  Approve
                </Text>

                <Button
                  isLoading={loading1}
                  colorScheme="green"
                  variant="outline"
                  onClick={() => approveHandler('approved' ,{id,status :'approved'})}
                >
                  <FontAwesomeIcon icon={faCheck} />
                </Button>
              </VStack>
              <VStack>
                <Text fontWeight="500" color={textColorSecondary} fontSize="sm">
                  Disapprove
                </Text>
                <Button
                isLoading={loading}
                  colorScheme="red"
                  variant="outline"
                  onClick={() => disapproveHandler('cancelled')}
                >
                  <FontAwesomeIcon icon={faXmark} />
                </Button>
              </VStack>
              </>
              }
            </Box>
          </Card>

          {disapproveState && (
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
                onChange={(e)=> setDisapproveReason(e.target.value)}
                placeholder="Reason to Decline!..."
                size="sm"
                borderRadius={"16px"}
                
              />
              <Button
              isLoading={loading}
                colorScheme="white"
                border={"none"}
                variant="outline"
                background={"#7551ff"}
                onClick={()=> submitHandler()}
              >
                Submit
              </Button>
            </Card>
          )}

          
        </VStack>
      </Card>
    </VStack>
  );
};

export default DetailFund;
