import React from 'react'
import ReactDOM from "react-dom";
import "assets/css/App.css";
import { HashRouter, Route, Switch, Redirect, BrowserRouter } from "react-router-dom";
import AuthLayout from "layouts/auth";
import AdminLayout from "layouts/admin";
import RTLLayout from "layouts/rtl";
import { ChakraProvider } from "@chakra-ui/react";
import theme from "theme/theme";
import MainDashboard from "views/admin/default";
import SignIn from 'views/auth/signIn';


export const App = () => {
  return (
	<ChakraProvider theme={theme}>
      <BrowserRouter>
        <Switch>
		<Route exact path={`/`} component={SignIn} />
		<Route path={`/user`} component={AdminLayout} />
          {/* <Route path={`/auth`} component={AuthLayout} />
          <Route path={`/admin`} component={AdminLayout} />
          <Route path={`/rtl`} component={RTLLayout} />
          <Redirect from='/' to='/admin' /> */}
        </Switch>
      </BrowserRouter>
  </ChakraProvider>
  )
}

export default App;
