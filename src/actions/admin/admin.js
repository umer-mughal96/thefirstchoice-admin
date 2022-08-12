import * as constants from "./constants";
import {SuccessNoty, ErrorNoty} from "utils/notifications";
import {getUserAccountService} from "services/admin/admin";
import {getAllUsersAccountsService} from "services/admin/admin";
import {getAllUsersFundsService} from "services/admin/admin";


export const getAllUsersAccounts = (query) => async (dispatch) => {
	try {
		dispatch({type: constants.GET_USERS_REQUEST});
		const res = await getAllUsersAccountsService(query)
		console.log("🚀 ~ file: admin.js ~ line 10 ~ getUser ~ res", res)


		if (res.data.success == true) {
			dispatch({type: constants.GET_USERS_SUCCESS, payload: res.data})
		}


	} catch (err) {
		ErrorNoty(err?.response?.data?.msg)
		dispatch({type: constants.GET_USERS_FAILED})
	}
};


export const getAllUsersFunds = (query) => async (dispatch) => {
	try {
		dispatch({type: constants.GET_USERS_FUNDS_REQUEST});
		const res = await getAllUsersFundsService(query)
		console.log("🚀 ~ file: admin.js ~ line 10 ~ getUser ~ res", res)


		if (res.data.success == true) {
			dispatch({type: constants.GET_USERS_FUNDS_SUCCESS, payload: res.data})
		}


	} catch (err) {
		ErrorNoty(err?.response?.data?.msg)
		dispatch({type: constants.GET_USERS_FUNDS_FAILED})
	}
};