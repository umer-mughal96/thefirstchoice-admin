

import React from 'react';
import {useSelector} from 'react-redux';
import { Route, Redirect } from 'react-router-dom';

const Private = ({ component: Component, ...rest }) => {
  const {user} = useSelector(s => s.Auth);
  

  return (
    <Route
      {...rest}
      render={(props) =>
         user ? <Component {...props} /> : <Redirect to='/' /> 
      }
    />
  );
};

export default Private;