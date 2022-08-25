import React from "react";

// Chakra imports
import { Flex, HStack, Image, useColorModeValue } from "@chakra-ui/react";

// Custom components
import { HorizonLogo } from "components/icons/Icons";
import { HSeparator } from "components/separator/Separator";
import Logo from '../../../assets/img/dashboards/logo.png'


export function SidebarBrand() {
  //   Chakra color mode
  let logoColor = useColorModeValue("navy.700", "white");

  return (
    <Flex align='center' justify='flex-start' direction='column'>
      <HStack width={'140px'} justifyContent={'center'} alignItems={'center'} bg={'#111C44'} boxShadow={'8px 8px 15px #00000029;'} borderBottomLeftRadius={'50%'} borderBottomRightRadius={'50%'}>
      <Image src={Logo}/>
      </HStack>
    </Flex>
  );
}

export default SidebarBrand;
