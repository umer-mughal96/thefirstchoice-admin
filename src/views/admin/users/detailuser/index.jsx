import React, { Fragment, useEffect, useState } from "react";
import {
  Text,
  Button,
  HStack,
  VStack,
  useColorModeValue,
  Switch,
} from "@chakra-ui/react";
import Card from "components/card/Card";
import { useDispatch, useSelector } from "react-redux";
import { getUserAllDetail } from "actions/admin/admin";
import { blockUser } from "actions/admin/admin";
import { unBlockUser } from "actions/admin/admin";
import { bypassEmail } from "actions/admin/admin";
import GeneralInformation from "views/admin/profile/components/General";

const DetailUser = ({ match }) => {
  const { userDetail } = useSelector((s) => s.Admin);
  const { username } = match.params;
  const [checked, setIsChecked] = useState(userDetail?.user?.blocked);
  const textColor = useColorModeValue("secondaryGray.900", "white");
  const dispatch = useDispatch();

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
        </Fragment>
      )}
    </VStack>
  );
};

export default DetailUser;
