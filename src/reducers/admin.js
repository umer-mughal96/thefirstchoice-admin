import {GET_USERS_SUCCESS} from "actions/admin/constants";
import {GET_USERS_FUNDS_SUCCESS} from "actions/admin/constants";
import {GET_USER_ALL_DETAILS_SUCCESS} from "actions/admin/constants";
import {GET_USER_ALL_DETAILS_REQUEST} from "actions/admin/constants";
import {BLOCK_USER_FAILED} from "actions/admin/constants";
import {UNBLOCK_USER_FAILED} from "actions/admin/constants";
import {UNBLOCK_USER_SUCCESS} from "actions/admin/constants";
import {BLOCK_USER_SUCCESS} from "actions/admin/constants";
import {GET_USER_ALL_DETAILS_FAILED} from "actions/admin/constants";
import {GET_USERS_FUNDS_FAILED} from "actions/admin/constants";
import {GET_USERS_FUNDS_REQUEST} from "actions/admin/constants";
import {GET_USERS_REQUEST} from "actions/admin/constants";
import {GET_USERS_FAILED} from "actions/admin/constants";



const iniitialState = {
	loading: false,
	users: null,
	funds: null,
	error: null,
	userDetail: null
};


export const Admin = (state = iniitialState, action) => {
	const {type, payload} = action;
	switch (type) {
		case GET_USERS_REQUEST:
		case GET_USERS_FUNDS_REQUEST:
		case GET_USER_ALL_DETAILS_REQUEST:
			return {
				...state,
				loading: true
			}
		case BLOCK_USER_SUCCESS:
			return {
				...state,
				userDetail: {...state.userDetail, user: {...state.userDetail.user, blocked: true}}
			}
		case UNBLOCK_USER_SUCCESS:
			return {
				...state,
				userDetail: {...state.userDetail, user: {...state.userDetail.user, blocked: false}}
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
		case GET_USER_ALL_DETAILS_FAILED:
		case BLOCK_USER_FAILED:
		case UNBLOCK_USER_FAILED:
			return {
				...state,
				loading: false,
				error: payload
			}
		case GET_USER_ALL_DETAILS_SUCCESS:
			return {
				...state,
				loading: false,
				userDetail: payload
			}


		default:
			return state;
	}
};
