import * as constants from "./constants";
import {SuccessNoty, ErrorNoty} from "utils/notifications";
import {getUserAccountService} from "services/admin/admin";
import {getAllUsersAccountsService} from "services/admin/admin";


export const getAllUsersAccounts = () => async (dispatch) => {
	try {
		dispatch({type: constants.GET_USERS_REQUEST});
		const res = await getAllUsersAccountsService()
		console.log("🚀 ~ file: admin.js ~ line 10 ~ getUser ~ res", res)


		if (res.data.success == true) {
			const msg = 'Account Details Fetched Successfully'
			SuccessNoty(msg)
			dispatch({type: constants.GET_USERS_SUCCESS, payload: res.data})
		}


	} catch (err) {
		ErrorNoty(err?.response?.data?.msg)
		dispatch({type: constants.GET_USERS_FAILED})
	}
};