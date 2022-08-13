import React from "react";
import { Route, Switch, Redirect} from "react-router-dom";
import AuthLayout from "layouts/auth";
import AdminLayout from "layouts/admin";
import RTLLayout from "layouts/rtl";
import MainDashboard from "views/admin/default";
import SignIn from 'views/auth/signIn';
import Private from "utils/Private";
import {useSelector} from "react-redux";

export const Routes = () => {
	const {isLoggedIn} = useSelector(s => s.Auth);
	return (
    <Switch>
      <Route
        exact
        path="/"
        render={() => (isLoggedIn ? <Redirect to="/admin/dashboard" /> : <SignIn />)}
      />
      <Private path={`/admin`} component={AdminLayout} />
    </Switch>
  );
};
