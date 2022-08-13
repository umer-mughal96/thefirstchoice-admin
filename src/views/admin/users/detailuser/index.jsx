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
import {unBlockUser} from "actions/admin/admin";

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
    <VStack width={"100%"} mt="5rem" spacing="24px">
      {userDetail && (
        <Fragment>
          <Card>
            <HStack width={"100%"} spacing="24px">
              <Text color={textColor} fontSize="md" fontWeight="700">
                Full Name : {userDetail?.user.fullName}
              </Text>
              <Text color={textColor} fontSize="md" fontWeight="700">
                Username : {userDetail?.user.username}
              </Text>
              <Text color={textColor} fontSize="md" fontWeight="700">
                Country : {userDetail?.user.country}
              </Text>
              <Text color={textColor} fontSize="md" fontWeight="700">
                Email : {userDetail?.user.email}
              </Text>
              <Text color={textColor} fontSize="md" fontWeight="700">
                Joined Date : {userDetail?.user.createdAt}
              </Text>
              <Text color={textColor} fontSize="md" fontWeight="700">
                Referral Username : {userDetail?.user.referralUsername}
              </Text>
            </HStack>
          </Card>

          <Card>
            <HStack width={"100%"} spacing="24px">
              <Text color={textColor} fontSize="md" fontWeight="700">
                Package Title :{" "}
                {userDetail?.membership?.packageAmount
                  ? userDetail?.membership?.packageAmount
                  : "NA"}
              </Text>
              <Text color={textColor} fontSize="md" fontWeight="700">
                Membership Status :{" "}
                {userDetail?.membership?.isActive ? "Active" : "NA"}
              </Text>

              <Text color={textColor} fontSize="md" fontWeight="700">
                Total Earned : {userDetail?.account.totalEarning}
              </Text>
            </HStack>
          </Card>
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
                console.log("🚀 ~ file: index.jsx ~ line 85 ~ DetailUser ~ val", val.target.checked)
					if(!val.target.checked){
						dispatch(unBlockUser(userDetail?.user._id));
					}else{

						dispatch(blockUser(userDetail?.user._id));
					}
                }}
              />
            </HStack>
          </Card>
        </Fragment>
      )}
    </VStack>
  );
};

export default DetailUser;
