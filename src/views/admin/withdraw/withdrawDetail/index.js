import { Box, Button, Stack, Text, Textarea, useColorModeValue, VStack } from '@chakra-ui/react'
import { faCheck, faXmark } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import Card from 'components/card/Card'
import React, { useState } from 'react'

const WithdrawDetail = ({match}, props) => {
  const textColorPrimary = useColorModeValue("secondaryGray.900", "white");
  const bg = useColorModeValue("gray.100", "navy.700");
  const bShadow = useColorModeValue(
    "0px 18px 40px rgb(112 144 176 / 12%)",
    "unset"
  );
  const buttonBg = useColorModeValue("#422AFB","#7551FF")

  const textColorSecondary = "gray.400";
  const { ...rest } = props;
  const { id } = match.params;

  const [approveDisapproveObj, setApproveDispproveObj] = useState({
    withdrawId: '',
    msg: ''
  })
  const [showReplyDialog, setShowReplyDialog] = useState(false)
  const [ifFundApproved, setIfFundApproved] = useState('');

  const submitHandler = () =>{
    
  }

  const approveHandler = () =>{

  }

  const disapproveHandler = () =>{
    setShowReplyDialog(true)
  }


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

            <Box display={"flex"} flexDirection={"row"} gap={6} alignItems={'center'}>
              {ifFundApproved == 'approve' ? <Text>Approved</Text> : ifFundApproved == 'disapprove' ? <Text>Canceled</Text> : 
              <>
              <VStack>
                <Text fontWeight="500" color={textColorSecondary} fontSize="sm">
                  Approve
                </Text>

                <Button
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

          {showReplyDialog && (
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
                onChange={(e)=> setApproveDispproveObj({
                  ...approveDisapproveObj, msg : e.target.value
                })}
                placeholder="Reply to Decline!..."
                size="sm"
                borderRadius={"16px"}
                
              />
              <Button
                
                color={"white"}
                border={"none"}
                variant="outline"
                background={buttonBg}
                onClick={()=> submitHandler()}
              >
                Submit
              </Button>
            </Card>
          )}

          
        </VStack>
      </Card>
    </Stack>
  )
}

export default WithdrawDetail