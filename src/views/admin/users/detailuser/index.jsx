import React, { Fragment, useEffect, useState } from "react";
import {
  Text,
  Button,
  HStack,
  VStack,
  useColorModeValue,
  Switch,
  Stack,
  FormControl,
  FormLabel,
  InputGroup,
  InputLeftElement,
  Input,
} from "@chakra-ui/react";
import Card from "components/card/Card";
import { useDispatch, useSelector } from "react-redux";
import { getUserAllDetail } from "actions/admin/admin";
import { blockUser } from "actions/admin/admin";
import { unBlockUser } from "actions/admin/admin";
import { bypassEmail } from "actions/admin/admin";
import GeneralInformation from "views/admin/profile/components/General";
import { addManualFund } from "actions/admin/admin";

const DetailUser = ({ match }) => {
  const bgColor = useColorModeValue("white", "navy.700");
  const brandStars = useColorModeValue("brand.500", "brand.400");
  const { userDetail } = useSelector((s) => s.Admin);
  const { username } = match.params;
  console.log('first', match.params)
  const [checked, setIsChecked] = useState(userDetail?.user?.blocked);
  const textColor = useColorModeValue("secondaryGray.900", "white");
  const dispatch = useDispatch();
  const [addFundObj, setAddFundObj] = useState({
    userId: '',
    fundAmount: null
  })


  const addFundHandler = () =>{
      setAddFundObj({
        ...addFundObj, userId: userDetail?.user?._id 
      })
    if(addFundObj.userId && addFundObj.fundAmount){
      dispatch(addManualFund(addFundObj))
    }
  }

  useEffect(() => {
    if (username) {
      dispatch(getUserAllDetail(username));
    }
  }, [username]);
  return (
    <VStack width={"100%"} mt="5rem" spacing={6} alignItems={"flex-start"}>
      {true && (
        <Fragment>
          <GeneralInformation width={"100%"}/>

          <HStack width={'100%'} justifyContent={'space-between'} alignItems={'flex-start'}>
          <Stack
            direction="column"
            w={{ base: "100%", md: "50%" }}
            background={bgColor}
            borderRadius="20px"
            mx={{ base: "auto", lg: "unset" }}
            p={"20px"}
            alignItems={"flex-start"}
          >
            <Stack>
              <Text
                color={textColor}
                fontSize="22px"
                fontWeight="700"
                lineHeight="100%"
              >
                Add Funds
              </Text>
            </Stack>
            <FormControl flexDirection={"column"} pt={4}>
              <FormLabel
                display="flex"
                ms="4px"
                fontSize="sm"
                fontWeight="500"
                color={textColor}
                mt="16px"
                name="amount"
              >
                Amount<Text color={brandStars}>*</Text>
              </FormLabel>
              <InputGroup
                display={"flex"}
                flexDirection={"row"}
                alignItems={"center"}
              >
                <InputLeftElement
                  pointerEvents="none"
                  color="gray.300"
                  fontSize="1.2em"
                  children="$"
                  height="70%"
                />
                <Input
                  isRequired={true}
                  variant="auth"
                  fontSize="sm"
                  ms={{ base: "0px", md: "0px" }}
                  type="number"
                  name="amount"
                  placeholder="Enter amount"
                  mb="24px"
                  fontWeight="500"
                  size="lg"
                  onChange={(e)=> setAddFundObj({...addFundObj, fundAmount : e.target.value})}
                />
              </InputGroup>

              <Button
                fontSize="sm"
                variant="brand"
                fontWeight="500"
                w="100%"
                h="50"
                mb="24px"
                onClick={addFundHandler}
              >
                Submit
              </Button>
            </FormControl>
        </Stack>


        <VStack>
            <Card>
              <HStack width={"100%"} spacing="24px">
                <Text color={textColor} fontSize="md" fontWeight="700">
                  Block User
                </Text>
                <Switch
                  isChecked={userDetail?.user?.blocked}
                  id={"id"}
                  variant="main"
                  colorScheme="brandScheme"
                  size="md"
                  onChange={(val) => {
                    console.log(
                      "🚀 ~ file: index.jsx ~ line 85 ~ DetailUser ~ val",
                      val.target.checked
                    );
                    if (!val.target.checked) {
                      dispatch(unBlockUser(userDetail?.user._id));
                    } else {
                      dispatch(blockUser(userDetail?.user._id));
                    }
                  }}
                />
              </HStack>
            </Card>
            <Card>
              <HStack width={"100%"} spacing="24px">
                <Text color={textColor} fontSize="md" fontWeight="700">
                  Bypass Email
                </Text>
                <Switch
                  isChecked={userDetail?.user?.activated}
                  id={"id"}
                  variant="main"
                  colorScheme="brandScheme"
                  size="md"
                  onChange={(val) => {
                    console.log(
                      "🚀 ~ file: index.jsx ~ line 85 ~ DetailUser ~ val",
                      val.target.checked
                    );
                    if (userDetail?.user?.activated == true) {
                      dispatch(bypassEmail(userDetail?.user._id, false));
                    } else {
                      dispatch(bypassEmail(userDetail?.user._id, true));
                    }
                  }}
                />
              </HStack>
            </Card>
          </VStack>
        </HStack>

          
        </Fragment>
      )}
        
    </VStack>
  );
};

export default DetailUser;
