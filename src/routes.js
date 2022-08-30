import React from "react";

import { Icon } from "@chakra-ui/react";
import {
  MdBarChart,
  MdPerson,
  MdHome,
  MdLock,
  MdOutlineShoppingCart,
  MdOutlineHeadsetMic,
} from "react-icons/md";

// Admin Imports
import MainDashboard from "views/admin/default";
import NFTMarketplace from "views/admin/marketplace";
import DataTables from "views/admin/dataTables";
import UserSupport from "views/admin/userSupport";
import Withdraw from "views/admin/withdraw";

// Auth Imports
import SignInCentered from "views/auth/signIn";
import { FaDollyFlatbed } from "react-icons/fa";

const routes = [
  {
    name: "Main Dashboard",
    layout: "/admin",
    path: "/dashboard",
	query: '',
    icon: <Icon as={MdHome} width='20px' height='20px' color='inherit' />,
    component: MainDashboard,
  },
  {
    name: "Users",
    layout: "/admin",
    path: "/users",
	query: '?limit=5&skip=0',
    icon: (
      <Icon
        as={MdOutlineShoppingCart}
        width='20px'
        height='20px'
        color='inherit'
      />
    ),
    component: NFTMarketplace,
    secondary: true,
  },
  {
    name: "Funds",
    layout: "/admin",
	query: '',
    icon: <Icon as={MdBarChart} width='20px' height='20px' color='inherit' />,
    path: "/funds",
    component: DataTables,
  },
  {
    name: "Withdraw",
    layout: "/admin",
    path: "/withdraws",
    icon: (
      <Icon
        as={FaDollyFlatbed}
        width='20px'
        height='20px'
        color='inherit'
      />
    ),
    component: Withdraw,
    secondary: true,
  },
  {
    name: "User Support",
    layout: "/admin",
    path: "/user-supports",
    icon: (
      <Icon
        as={MdOutlineHeadsetMic}
        width='20px'
        height='20px'
        color='inherit'
      />
    ),
    component: UserSupport,
    secondary: true,
  }
  
];

export default routes;
