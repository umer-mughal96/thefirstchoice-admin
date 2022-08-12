import {GET_USERS_SUCCESS} from "actions/admin/constants";
import {GET_USERS_REQUEST} from "actions/admin/constants";
import {GET_USERS_FAILED} from "actions/admin/constants";



const iniitialState = {
	loading: false,
	allUsers: null,
	error: null
};


export const Admin = (state = iniitialState, action) => {
	const {type, payload} = action;
	switch (type) {
		case GET_USERS_REQUEST:
			return {
				...state,
				loading: true
			}
		case GET_USERS_SUCCESS:
			return {
				...state,
				allUsers: payload.users,
				loading: false
			}
		case GET_USERS_FAILED:
			return {
				...state,
				loading: false,
				error: payload
			}


		default:
			return state;
	}
};
