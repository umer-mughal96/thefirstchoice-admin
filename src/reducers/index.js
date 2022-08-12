import { combineReducers } from "redux";
import { Auth } from "./auth";
import { Admin } from "./admin";

export default combineReducers({
  Auth,
  Admin
});
