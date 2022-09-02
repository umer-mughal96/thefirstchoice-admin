import { Box, Button, HStack, Stack, Text, Textarea, useToast, VStack } from '@chakra-ui/react';
import { useColorModeValue } from '@chakra-ui/system';
import { faCheck, faReply } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { getUserTicket } from 'actions/admin/admin';
import { getTicketAllReplies } from 'actions/admin/admin';
import { ticketReply } from 'actions/admin/admin';
import Card from 'components/card/Card';
import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';

const TicketDetail = ({match}, props) => {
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
  const dispacth = useDispatch()
  const {ticketDetail, ticketReplies} = useSelector(s => s.Admin);
  const toast = useToast();

  const [replyTicketObj, setReplyTicketObj] = useState({
    ticketNumber: null,
    text: ''
  })
  console.log("🚀 ~ file: index.js ~ line 28 ~ TicketDetail ~ replyTicketObj", replyTicketObj)

  const [showReplyDialog, setShowReplyDialog] = useState(false)
  const [ifReplied, setIfReplied] = useState('');
  

  const replyHandler = () =>{
    setShowReplyDialog(!showReplyDialog)
  }

  const submitHandler = () =>{
    if(replyTicketObj.ticketNumber){
      if(replyTicketObj.text == ''){
      toast({
        title: 'Reply Message',
        description: 'Reply Message should not be empty!',
        status: "error",
        duration: 3000,
        isClosable: true,
        position: "top",
        });
      }else{
        dispacth(ticketReply(replyTicketObj, toast))
        setReplyTicketObj({
          ...replyTicketObj, text: ''
        })
      }
    }
    
  }


  useEffect(()=>{
    if(ticketDetail){
      setReplyTicketObj({
        ...replyTicketObj, ticketNumber: ticketDetail?.ticketNumber 
      })
    }
  },[ticketDetail])


  useEffect(()=>{
    if(id){
      dispacth(getUserTicket(id))
      dispacth(getTicketAllReplies(ticketDetail?.ticketNumber))
    }
  },[id])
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
      
          <Card
            bg={bg}
            display={"flex"}
            flexDirection={"row"}
            justifyContent={"space-between"}
            boxShadow={bShadow}
            {...rest}
          >
            <HStack spacing={6}>
            <Box display={"flex"} flexDirection={"column"} gap={4}>
              <Text fontWeight="500" color={textColorSecondary} fontSize="sm">
                Ticket NO
              </Text>
              <Text color={textColorPrimary} fontWeight="500" fontSize="md">
                {ticketDetail?.ticketNumber}
              </Text>
            </Box>

            <Box display={"flex"} flexDirection={"column"} gap={4}>
              <Text fontWeight="500" color={textColorSecondary} fontSize="sm">
                Question?
              </Text>
              <Text color={textColorPrimary} fontWeight="500" fontSize="md">
                {ticketDetail?.question}
              </Text>
            </Box>

            <Box display={"flex"} flexDirection={"column"} gap={4}>
              <Text fontWeight="500" color={textColorSecondary} fontSize="sm">
                Message
              </Text>
              <Text color={textColorPrimary} fontWeight="500" fontSize="md">
                {ticketDetail?.message}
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
        
      </Card>

      {showReplyDialog && (
<Card gap={2}>

          <VStack>

              <Card
              bg={bg}
              display={"flex"}
              flexDirection={"column"}
              justifyContent={"flex-start"}
              boxShadow={bShadow}
              gap={4}
              {...rest}
              
            >
            <Text
          color={textColorPrimary}
          fontWeight="bold"
          fontSize="2xl"
          mt="10px"
          mb="4px"
          textAlign={'center'}
        >
          Support Messages
        </Text>
              {ticketReplies?.length > 0 && 
            ticketReplies?.map((reply, index)=>(
              <Box key={index} display={"flex"} flexDirection={"column"} width={'100%'} alignItems={reply?.userId?.username == 'admin' ? 'flex-start' : 'flex-end'}>
              <VStack width={'50%'} borderRadius={'20px'} background={'rgba(154, 230, 180, 0.16)'} padding={4} alignItems={reply?.userId?.username == 'admin' ? 'flex-start' : 'flex-end'}>
              <Text fontWeight="500" color={textColorSecondary} fontSize="sm">
                {reply?.userId?.username}
              </Text>
              <Text color={textColorPrimary} fontWeight="500" fontSize="md">
                {reply?.text}
              </Text>
              </VStack>
            </Box>
            ))
          }
          </Card>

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
                value={replyTicketObj.text}
                onChange={(e)=> setReplyTicketObj({
                  ...replyTicketObj, text : e.target.value
                })}
                placeholder="Reply to user ticket!..."
                size="sm"
                borderRadius={"16px"}
                
              />
              <Button
                color="white"
                border={"none"}
                variant="outline"
                background={buttonBg}
                onClick={submitHandler}
              >
                Submit
              </Button>
            </Card>
            </VStack>
          </Card>
          )}
    </Stack>
  )
}

export default TicketDetail