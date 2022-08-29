import React from "react";
import ReactDOM from "react-dom";
import "assets/css/App.css";
import App from "./app.js";
import store, {persistor} from "./store";
import {Provider, useSelector} from "react-redux";
import {PersistGate} from "redux-persist/integration/react";

ReactDOM.render(
	<Provider store={store}>
		<PersistGate persistor={persistor}>
			<App /></PersistGate> </Provider>
	,
	document.getElementById("root")
);
