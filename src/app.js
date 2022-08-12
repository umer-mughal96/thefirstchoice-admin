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




export const App = () => {
	const {user} = useSelector(s => s.Auth);
	const dispatch = useDispatch();
	axios.defaults.withCredentials = true;
	axios.defaults.baseURL = process.env.REACT_APP_BASE_URL




	useEffect(() => {

		let skt = init();
		skt.on("userConnected", (msg) => {
		});
		// dispatch(status())
		if(user){
			// dispatch(status())
			setInterval(() =>{
				dispatch(status())
			},60000)
		}
	}, [user])
	return (
		<ChakraProvider theme={theme}>
			
					<BrowserRouter>
						<Routes/>
					</BrowserRouter>
		</ChakraProvider>
	)
}

export default App;
