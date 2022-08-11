import React from "react";
import ReactDOM from "react-dom";
import "assets/css/App.css";
import { HashRouter, Route, Switch, Redirect } from "react-router-dom";
import AuthLayout from "layouts/auth";
import AdminLayout from "layouts/admin";
import RTLLayout from "layouts/rtl";
import { ChakraProvider } from "@chakra-ui/react";
import App from "./app.js";
import store, {persistor} from "./store";
import {Provider, useSelector} from "react-redux";
import {PersistGate} from "redux-persist/integration/react";

ReactDOM.render(
	<Provider store={store}>
				<PersistGate persistor={persistor}>
  <App/></PersistGate> </Provider>
  ,
  document.getElementById("root")
);
