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
  console.log('fund detail page', id)

  const toast = useToast();
  const [disapproveReason, setDisapproveReason] = useState();
  const [disapproveState, setDisapproveState] = useState(false);
  const [approveDisapproveFundObj, setApproveDisapproveFundObj] = useState({
    id: id,
    status: 'pending'
  });
  const [ifFundApproved, setIfFundApproved] = useState('');
  const dispatch = useDispatch();
  console.log('fund Obj::::::', ifFundApproved)
  const {loading ,fundApproved, funds} = useSelector(s => s.Admin)
  console.log("🚀 ~ file: index.jsx ~ line 43 ~ DetailFund ~ fundApproved", fundApproved)
  

  
  const approveHandler = () => {
    setApproveDisapproveFundObj({ 
      ...approveDisapproveFundObj, status : 'approved'
    })
    
    if(approveDisapproveFundObj.status == 'approved'){
    dispatch(approveFund(approveDisapproveFundObj, toast));
  }
  };

  const disapproveHandler = () => {
    setDisapproveState(!disapproveState);
    setApproveDisapproveFundObj({...approveDisapproveFundObj, status: 'cancelled'})
  };

  
  
  
  const submitHandler = () => {
    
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

  useEffect(()=>{
    if(funds){
      let userObj = funds?.funds?.filter(u => u._id.includes(id))
      console.log("🚀 ~ file: index.jsx ~ line 79 ~ useEffect ~ status", userObj)
      if(userObj){
        setIfFundApproved(userObj?.map(obj => obj.status))
      }
    }
  },[funds])
  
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
                {id}
              </Text>
            </Box>

            <Box display={"flex"} flexDirection={"row"} gap={6} alignItems={'center'}>
              {ifFundApproved == 'approved' ? <Text>Approved</Text> : ifFundApproved == 'cancelled' ? <Text>Canceled</Text> : 
              <>
              <VStack>
                <Text fontWeight="500" color={textColorSecondary} fontSize="sm">
                  Approve
                </Text>

                <Button
                isLoading={loading}
                  colorScheme="green"
                  variant="outline"
                  onClick={approveHandler}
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
                  onClick={disapproveHandler}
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
