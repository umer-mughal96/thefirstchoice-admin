import React, {useEffect} from 'react'
import "assets/css/App.css";
import {BrowserRouter} from "react-router-dom";


import {ChakraProvider} from "@chakra-ui/react";
import theme from "theme/theme";
import {useDispatch, useSelector} from "react-redux";

import axios from 'axios'
import {init} from "utils/Socket";
import {Routes} from 'components/routes';
import {status} from 'actions/auth/auth';
import {getMe} from 'actions/auth/auth';




export const App = () => {
	const {isLoggedIn} = useSelector(s => s.Auth);
	const dispatch = useDispatch();
	axios.defaults.withCredentials = true;
	axios.defaults.baseURL = process.env.REACT_APP_BASE_URL




	useEffect(() => {

		// let skt = init();
		// skt.on("userConnected", (msg) => {
		// });

		if(isLoggedIn){
			dispatch(getMe())
			// dispatch(status())
			// setInterval(() =>{
			// 	dispatch(status())
			// },60000)
		}
	}, [isLoggedIn])
	return (
		<ChakraProvider theme={theme}>
			
					<BrowserRouter>
						<Routes/>
					</BrowserRouter>
		</ChakraProvider>
	)
}

export default App;
