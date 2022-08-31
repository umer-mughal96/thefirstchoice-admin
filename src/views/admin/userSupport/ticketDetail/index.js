import { Box, Button, HStack, Stack, Text, Textarea, VStack } from '@chakra-ui/react';
import { useColorModeValue } from '@chakra-ui/system';
import { faCheck, faReply } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import Card from 'components/card/Card';
import React, { useState } from 'react'

const TicketDetail = ({match}, props) => {
  const textColorPrimary = useColorModeValue("secondaryGray.900", "white");
  const bg = useColorModeValue("gray.100", "navy.700");
  const bShadow = useColorModeValue(
    "0px 18px 40px rgb(112 144 176 / 12%)",
    "unset"
  );

  const textColorSecondary = "gray.400";
  const { ...rest } = props;
  const { id } = match.params;

  const [replyTicketObj, setReplyTicketObj] = useState({
    ticketId: '',
    msg: ''
  })

  const [showReplyDialog, setShowReplyDialog] = useState(false)
  const [ifReplied, setIfReplied] = useState('');
  

  const replyHandler = () =>{
    setShowReplyDialog(true)
  }

  const submitHandler = () =>{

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
          Ticket Detail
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
            <HStack spacing={4}>
            <Box display={"flex"} flexDirection={"column"} gap={4}>
              <Text fontWeight="500" color={textColorSecondary} fontSize="sm">
                Ticket ID
              </Text>
              <Text color={textColorPrimary} fontWeight="500" fontSize="md">
                {id}
              </Text>
            </Box>

            <Box display={"flex"} flexDirection={"column"} gap={4}>
              <Text fontWeight="500" color={textColorSecondary} fontSize="sm">
                Question?
              </Text>
              <Text color={textColorPrimary} fontWeight="500" fontSize="md">
                ""
              </Text>
            </Box>
            </HStack>

            <Box display={"flex"} flexDirection={"row"} gap={6} alignItems={'center'}>
            
              <VStack>
                <Text fontWeight="500" color={textColorSecondary} fontSize="sm">
                  Reply
                </Text>

                <Button
                  colorScheme='green'
                  variant="outline"
                  onClick={replyHandler}
                >
                  <FontAwesomeIcon icon={faReply} />
                </Button>
              </VStack>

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
              <Text>Reply</Text>
              <Textarea
                value={replyTicketObj.msg}
                onChange={(e)=> setReplyTicketObj({
                  ...replyTicketObj, msg : e.target.value
                })}
                placeholder="Reply to user ticket!..."
                size="sm"
                borderRadius={"16px"}
                
              />
              <Button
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
    </Stack>
  )
}

export default TicketDetail