// Chakra imports
import { SimpleGrid, Text, useColorModeValue } from "@chakra-ui/react";
// Custom components
import Card from "components/card/Card.js";
import {memberships} from "constants/membership";
import React from "react";
import { useSelector } from "react-redux";
import Information from "views/admin/profile/components/Information";

// Assets
export default function GeneralInformation(props) {
  const { ...rest } = props;
  // Chakra Color Mode
  const textColorPrimary = useColorModeValue("secondaryGray.900", "white");
  const textColorSecondary = "gray.400";
  const cardShadow = useColorModeValue(
    "0px 18px 40px rgba(112, 144, 176, 0.12)",
    "unset"
  );

  const { loading, userDetail } = useSelector((s) => s.Admin);

  return (
    <Card mb={{ base: "0px", "2xl": "20px" }} {...rest}>
      <Text
        color={textColorPrimary}
        fontWeight="bold"
        fontSize="2xl"
        mt="10px"
        mb="4px"
      >
        User Detail
      </Text>

      <SimpleGrid columns="3" gap="20px" py={4}>
        <Information
          boxShadow={cardShadow}
          title="Full Name:"
          value={userDetail?.user ? userDetail?.user?.fullName : "NA"}
        />
        <Information
          boxShadow={cardShadow}
          title="Username:"
          value={userDetail?.user ? userDetail?.user?.username : "NA"}
        />
        <Information
          boxShadow={cardShadow}
          title="Country:"
          value={userDetail?.user ? userDetail?.user?.country : "NA"}
        />
        <Information
          boxShadow={cardShadow}
          title="Email:"
          value={userDetail?.user ? userDetail?.user?.email : "NA"}
        />
        <Information
          boxShadow={cardShadow}
          title="Joined Date:"
          value={userDetail?.user ? userDetail?.user?.createdAt : "NA"}
        />
        <Information
          boxShadow={cardShadow}
          title="Referral Username:"
          value={userDetail?.user ? userDetail?.user?.referralUsername : "NA"}
        />

        <Information
          boxShadow={cardShadow}
          title="Package Title:"
          value={
            userDetail?.membership?.packageAmount
              ? memberships.find((mem) => userDetail?.membership?.packageAmount == mem.packageAmount).title 
              : "NA"
          }
        />
        <Information
          boxShadow={cardShadow}
          title="Membership Status:"
          value={userDetail?.membership?.isActive ? "Active" : "NA"}
        />

        <Information
          boxShadow={cardShadow}
          title="Account Limit:"
          value={userDetail?.user?.accLimit ? userDetail?.user?.accLimit : "NA"}
        />
        <Information
          boxShadow={cardShadow}
          title="Membership Expiry:"
          value={userDetail?.membership ? userDetail?.membership?.expiry : "NA"}
        />

        <Information
          boxShadow={cardShadow}
          title="Total Deposit:"
          value={userDetail?.account ? userDetail?.account?.totalDeposit : "NA"}
        />
        <Information
          boxShadow={cardShadow}
          title="Total Earning:"
          value={userDetail?.account ? userDetail?.account?.totalEarning : "NA"}
        />
        <Information
          boxShadow={cardShadow}
          title="My Earning:"
          value={userDetail?.account ? userDetail?.account?.myEarning : "NA"}
        />
        <Information
          boxShadow={cardShadow}
          title="Total Withdraw:"
          value={userDetail?.account ? userDetail?.account?.totalWithdraw : "NA"}
        />
      </SimpleGrid>
    </Card>
  );
}
