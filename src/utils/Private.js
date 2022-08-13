

import React from 'react';
import {useSelector} from 'react-redux';
import { Route, Redirect } from 'react-router-dom';

const Private = ({ component: Component, ...rest }) => {
  const {isLoggedIn} = useSelector(s => s.Auth);
  

  return (
    <Route
      {...rest}
      render={(props) =>
         isLoggedIn ? <Component {...props} /> : <Redirect to='/' /> 
      }
    />
  );
};

export default Private;