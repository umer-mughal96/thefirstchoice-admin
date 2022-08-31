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
  useToast,
} from "@chakra-ui/react";
import Card from "components/card/Card";
import { useDispatch, useSelector } from "react-redux";
import { getUserAllDetail } from "actions/admin/admin";
import { blockUser } from "actions/admin/admin";
import { unBlockUser } from "actions/admin/admin";
import { bypassEmail } from "actions/admin/admin";
import GeneralInformation from "views/admin/profile/components/General";
import { addManualFund } from "actions/admin/admin";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheck, faCopy } from "@fortawesome/free-solid-svg-icons";
import CopyToClipboard from "react-copy-to-clipboard";
import {addNetoworker} from "actions/admin/admin";

const DetailUser = ({ match }) => {
  const bgColor = useColorModeValue("white", "navy.700");
  const brandStars = useColorModeValue("brand.500", "brand.400");
  const { loading, userDetail } = useSelector((s) => s.Admin);
  const { username } = match.params;
  console.log("first", match.params);
  const textColor = useColorModeValue("secondaryGray.900", "white");
  const dispatch = useDispatch();
  const [addFundObj, setAddFundObj] = useState({
    userId: userDetail?.user?._id,
    fundAmount: userDetail?.account.totalDeposit,
  });
  const toast = useToast();
  const [copyIcon, setCopyIcon] = useState(faCopy);
  const [walletaddress, setWalletAddress] = useState(
    "TVw8dWuauoUUzu7PDL7F6Mv1j64SGBJfSn"
  );

  const changeHandler = (e) => {
    setAddFundObj({
      ...addFundObj,
      fundAmount: Number(e.target.value),
      userId: userDetail?.user?._id,
    });
  };
  const addFundHandler = () => {
    console.log(addFundObj);
    if (addFundObj.fundAmount == 0) {
      toast({
        title: "Amount Required",
        description: "Amount should not be zero!",
        status: "error",
        duration: 3000,
        isClosable: true,
        position: "top",
      });
    }

    if (addFundObj.userId && addFundObj.fundAmount) {
      console.log("check handler");
      dispatch(addManualFund(addFundObj, toast));
      setAddFundObj({
        ...addFundObj,
        fundAmount: "",
      });
    }
  };

  useEffect(() => {
    if (username) {
      dispatch(getUserAllDetail(username));
    }
  }, [username]);

  useEffect(() => {
    if (copyIcon == faCheck) {
      setTimeout(() => {
        setCopyIcon(faCopy);
      }, [3000]);
    }
  }, [copyIcon]);

  useEffect(() => {
    if (userDetail?.account)
      setAddFundObj({
        ...addFundObj,
        fundAmount: userDetail?.account?.totalDeposit,
      });
  }, [userDetail]);
  return (
    <VStack width={"100%"} mt="5rem" spacing={6} alignItems={"flex-start"}>
      {true && (
        <Fragment>
          <GeneralInformation width={"100%"} />

          <HStack
            width={"100%"}
            justifyContent={"space-between"}
            alignItems={"flex-start"}
          >
            <Stack
              direction="column"
              w={{ base: "100%", md: "50%" }}
              background={bgColor}
              borderRadius="20px"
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
                    name="fundValue"
                    placeholder="Enter amount"
                    mb="24px"
                    fontWeight="500"
                    size="lg"
                    value={addFundObj.fundAmount}
                    onChange={changeHandler}
                  />
                </InputGroup>

                <Button
                  isLoading={loading}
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

            <Stack
              direction="column"
              w={{ base: "100%", md: "50%" }}
              background={bgColor}
              borderRadius="20px"
              p={"20px"}
              alignItems={"flex-start"}
            >
              <HStack
                justifyContent={"space-between"}
                width={"100%"}
                alignItems={"flex-start"}
              >
                <VStack
                  width={{ base: "67.5%", md: "75%" }}
                  alignItems={"flex-start"}
                >
                  <FormLabel
                    display="flex"
                    ms="4px"
                    fontSize="sm"
                    fontWeight="500"
                    color={textColor}
                    mt="16px"
                    name="amount"
                  >
                    USER WALLET ADDRESS
                    <Text color={brandStars}>*</Text>
                  </FormLabel>
                  <InputGroup
                    display={"flex"}
                    flexDirection={"row"}
                    alignItems={"center"}
                  >
                    <Input
                      isRequired={true}
                      isDisabled
                      variant="auth"
                      fontSize="sm"
                      ms={{ base: "0px", md: "0px" }}
                      type="number"
                      name="walletaddress"
                      placeholder={walletaddress}
                      mb="24px"
                      fontWeight="500"
                      size="lg"
                    />
                  </InputGroup>
                </VStack>

                <VStack
                  width={{ base: "32.5%", md: "25%" }}
                  alignItems={"flex-start"}
                >
                  <FormLabel
                    display="flex"
                    ms="4px"
                    fontSize="sm"
                    fontWeight="500"
                    color={textColor}
                    mt="16px"
                    name="amount"
                  >
                    Copy
                  </FormLabel>

                  <CopyToClipboard
                    text={walletaddress}
                    style={{
                      display: "flex",
                      flexDirection: "row",
                      width: "100%",
                      alignItems: "center",
                      background: "#422afb",
                      padding: "12px 0px",
                      borderRadius: "14px",
                    }}
                  >
                    <FontAwesomeIcon
                      size="xl"
                      color={copyIcon == faCheck ? "#01B574" : "white"}
                      onClick={() => {
                        toast({
                          title: "Copied!",
                          description: "Wallet address copied to clipboard.",
                          status: "success",
                          duration: 3000,
                          isClosable: true,
                          position: "top",
                        });
                        setCopyIcon(faCheck);
                      }}
                      icon={copyIcon}
                    />
                  </CopyToClipboard>
                </VStack>
              </HStack>
              <Card py={2}>
                <HStack
                  width={"100%"}
                  spacing="24px"
                  justifyContent={"space-between"}
                >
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
                      if (val.target.checked) {
                        dispatch(unBlockUser(userDetail?.user._id));
                      } else {
                        dispatch(blockUser(userDetail?.user._id));
                      }
                    }}
                  />
                </HStack>
              </Card>
              <Card py={2}>
                <HStack
                  width={"100%"}
                  spacing="24px"
                  justifyContent={"space-between"}
                >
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
                      if (userDetail?.user?.activated == true) {
                        dispatch(bypassEmail(userDetail?.user._id, false));
                      } else {
                        dispatch(bypassEmail(userDetail?.user._id, true));
                      }
                    }}
                  />
                </HStack>
              </Card>
              {userDetail?.membership && (
                <Card py={2}>
                  <HStack
                    width={"100%"}
                    spacing="24px"
                    justifyContent={"space-between"}
                  >
                    <Text color={textColor} fontSize="md" fontWeight="700">
                      Networker
                    </Text>
                    <Switch
                      isChecked={userDetail?.membership.network}
                      id={"id"}
                      variant="main"
                      colorScheme="brandScheme"
                      size="md"
                      onChange={(val) => {
                        if (userDetail?.membership?.network == false) {
                          dispatch(
                            addNetoworker({
                              id: userDetail?.membership._id,
                              roiStart: true,
                              networker: true,
                            })
                          );
                        } else {
                          dispatch(
                            addNetoworker({
                              id: userDetail?.membership._id,
                              roiStart: false,
                              networker: false,
                            })
                          );
                        }
                      }}
                    />
                  </HStack>
                </Card>
              )}
            </Stack>

            {/* <VStack>
            
          </VStack> */}
          </HStack>
        </Fragment>
      )}
    </VStack>
  );
};

export default DetailUser;
