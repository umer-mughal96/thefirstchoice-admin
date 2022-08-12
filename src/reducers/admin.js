import {GET_USERS_SUCCESS} from "actions/admin/constants";
import {GET_USERS_FUNDS_SUCCESS} from "actions/admin/constants";
import {GET_USERS_FUNDS_FAILED} from "actions/admin/constants";
import {GET_USERS_FUNDS_REQUEST} from "actions/admin/constants";
import {GET_USERS_REQUEST} from "actions/admin/constants";
import {GET_USERS_FAILED} from "actions/admin/constants";



const iniitialState = {
	loading: false,
	users: null,
	funds: null,
	error: null
};


export const Admin = (state = iniitialState, action) => {
	const {type, payload} = action;
	switch (type) {
		case GET_USERS_REQUEST:
		case GET_USERS_FUNDS_REQUEST:
			return {
				...state,
				loading: true
			}
		case GET_USERS_SUCCESS:
			return {
				...state,
				users: payload,
				loading: false
			}
		case GET_USERS_FUNDS_SUCCESS:
			return {
				...state,
				funds: payload,
				loading: false
			}
		case GET_USERS_FAILED:
		case GET_USERS_FUNDS_FAILED:
			return {
				...state,
				loading: false,
				error: payload
			}


		default:
			return state;
	}
};
