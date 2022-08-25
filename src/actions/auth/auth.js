import * as constants from "./constants";
import {registerUserService} from "services/auth/auth";
import {loginUserService} from "services/auth/auth";
import {recoveryUserService} from "services/auth/auth";
import {updateUserService} from "services/auth/auth";
import {getAllUserService} from "services/auth/auth";
import {SuccessNoty, ErrorNoty} from "utils/notifications";
import {activateAccountService} from "services/auth/auth";
import {checkUserStatus} from "services/auth/auth";
import {logoutService} from "services/auth/auth";
import {getMeService} from "services/auth/auth";

export const logoutUser = (history) => async (dispatch) => {
	try {
		dispatch({type: constants.USER_LOGOUT_REQUEST});
		const res = await logoutService()

		if (res.data.success == true) {
			dispatch({type: constants.USER_LOGOUT_SUCCESS})
			history.push('/')
		}
	} catch (err) {
		ErrorNoty(err.message)
		dispatch({type: constants.USER_LOGOUT_FAILED, payload: err})

	}
};

export const getMe = (history) => async (dispatch) => {
	try {
		dispatch({type: constants.GET_ME_REQUEST});
		const res = await getMeService();
		if (res.data.success == true) {
			dispatch({type: constants.GET_ME_SUCCESS, payload: res.data.user})
		}


	} catch (err) {
		history.push('/signin')
		dispatch({type: constants.GET_ME_FAILED})
	}
};

export const loginUser = (data, history, toast) => async (dispatch) => {
	try {
		dispatch({type: constants.LOGIN_USER_REQUEST});
		const res = await loginUserService(data)
		console.log('login user', res)
		if(res.data.role === 'user'){
			dispatch({type: constants.LOGIN_USER_FAILED})
			toast({
				title: 'Access Denied!',
				description: 'Not Authenticated.',
				status: 'error',
				duration: 3000,
				isClosable: true,
				position: 'top'
			})
		}
		if (res.data.role === 'admin' && res.data.success == true && res.data.activated && !res.data.blocked ) {
			dispatch({type: constants.LOGIN_USER_SUCCESS})
			toast({
				title: 'Login Successfully!',
				description: 'You are successfully logged in.',
				status: 'success',
				duration: 3000,
				isClosable: true,
				position: 'top'
			})
			history.push('/admin/dashboard')
		}
	} catch (err) {
		ErrorNoty(err.response.data.msg);
		dispatch({type: constants.LOGIN_USER_FAILED, payload: err})
	}
};


export const status = () => async (dispatch) => {
	try {
		dispatch({type: constants.USER_SESSION_REQUEST});
		const res = await checkUserStatus()
		if (res.data.success == true) {
			dispatch({type: constants.USER_SESSION_SUCCESS})
		}
	} catch (err) {
		dispatch({type: constants.USER_SESSION_FAILED, })
	}
};


export const getAllUsers = () => async (dispatch) => {
	try {
		dispatch({type: constants.VERIFY_PASSWORD_REQUEST});
		const res = await getAllUserService()
		console.log("🚀 ~ file: auth.js ~ line 27 ~ recoveryUser ~ res", res.data)

	} catch (err) {
		dispatch({type: constants.VERIFY_PASSWORD_FAILED, payload: err})
	}
};


