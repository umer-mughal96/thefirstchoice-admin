import * as constants from "./constants";
import { registerUserService } from "services/auth/auth";
import { loginUserService } from "services/auth/auth";
import { recoveryUserService } from "services/auth/auth";
import { updateUserService } from "services/auth/auth";
import { getAllUserService } from "services/auth/auth";
import { SuccessNoty, ErrorNoty } from "utils/notifications";
import { activateAccountService } from "services/auth/auth";
import {checkUserStatus} from "services/auth/auth";
import {logoutService} from "services/auth/auth";

export const logoutUser = (history) => async (dispatch) => {
	try {
		dispatch({type: constants.USER_LOGOUT_REQUEST});
		const res = await logoutService()

		if(res.data.success == true){
			dispatch({type: constants.USER_LOGOUT_SUCCESS})
			history.push('/')
		}
	} catch (err) {
		ErrorNoty(err.message)
		dispatch({type: constants.USER_LOGOUT_FAILED, payload: err})

	}
};

export const registerUser = (data, history) => async (dispatch) => {
	try {
		dispatch({type: constants.REGISTER_USER_REQUEST});
		const res = await registerUserService(data)

		if(res.data.success == true){
			SuccessNoty(res.data)
			console.log('first')
			dispatch({type: constants.REGISTER_USER_SUCCESS, payload: res.data})
			history.push('/activate')
		}

		
	} catch (err) {
		ErrorNoty(err?.response?.data?.msg)
    console.log("🚀 ~ file: auth.js ~ line 10 ~ registerUser ~ err", err)
	dispatch({type: constants.REGISTER_USER_FAILED})
	}
};

export const loginUser = (data, history) => async (dispatch) => {
	try {
		dispatch({type: constants.LOGIN_USER_REQUEST});
		const res = await loginUserService(data)

		if(res.data.success == true){
			console.log("Ok")
			SuccessNoty('Sucess!')
			dispatch({type: constants.LOGIN_USER_SUCCESS, payload: res.data.loginUser})
			history.push('/admin/dashboard')
		}
	} catch (err) {
		ErrorNoty(err.response.data.msg);
		dispatch({type: constants.LOGIN_USER_FAILED, payload: err})
    console.log("🚀 ~ file: auth.js ~ line 10 ~ registerUser ~ err", err)
	}
};


export const status = () => async (dispatch) => {
		try {
			dispatch({type: constants.USER_SESSION_REQUEST});
			const res = await checkUserStatus()
            console.log("🚀 ~ file: auth.js ~ line 56 ~ status ~ res", res)
	
			if(res.data.success == true){
				dispatch({type: constants.USER_SESSION_SUCCESS})
			}
		} catch (err) {
            console.log("🚀 ~ file: auth.js ~ line 61 ~ status ~ err", err)
			dispatch({type: constants.USER_SESSION_FAILED,})

		}
	};


export const userRecovery = (data, history) => async (dispatch) => {
	try {
		dispatch({type: constants.RECOVERY_USER_REQUEST});
		const res = await recoveryUserService(data)
        console.log("🚀 ~ file: auth.js ~ line 27 ~ recoveryUser ~ res", res.data)

		if(res.data.success == true){
			console.log('first')
			dispatch({type: constants.RECOVERY_USER_SUCCESS, payload: res.data.loginUser})
			history.push('/auth/change-password')
		}
	} catch (err) {
		dispatch({type: constants.RECOVERY_USER_FAILED, payload: err})
    console.log("🚀 ~ file: auth.js ~ line 10 ~ registerUser ~ err", err)
	}
};


export const updatePassword = (data, history) => async (dispatch) => {
	try {
		dispatch({type: constants.VERIFY_PASSWORD_REQUEST});
		const res = await updateUserService(data)
        console.log("🚀 ~ file: auth.js ~ line 27 ~ recoveryUser ~ res", res.data)

		if(res.data.success == true){
			console.log('first')
			dispatch({type: constants.VERIFY_PASSWORD_SUCCESS, payload: res.data.loginUser})
			history.push('/auth/sign-in')
		}
	} catch (err) {
		dispatch({type: constants.VERIFY_PASSWORD_FAILED, payload: err})
    console.log("🚀 ~ file: auth.js ~ line 10 ~ registerUser ~ err", err)
	}
};



export const getAllUsers = () => async (dispatch) => {
	try {
		dispatch({type: constants.VERIFY_PASSWORD_REQUEST});
		const res = await getAllUserService()
        console.log("🚀 ~ file: auth.js ~ line 27 ~ recoveryUser ~ res", res.data)

	} catch (err) {
		dispatch({type: constants.VERIFY_PASSWORD_FAILED, payload: err})
    console.log("🚀 ~ file: auth.js ~ line 10 ~ registerUser ~ err", err)
	}
};


export const activateAccount = (token, history) => async (dispatch) => {
	try {
		dispatch({type: constants.ACTIVATE_ACCOUNT_REQUEST});
		const res = await activateAccountService(token)
        console.log("🚀 ~ file: auth.js ~ line 27 ~ recoveryUser ~ res", res.data)
		history.push('/auth/sign-in')

	} catch (err) {
		dispatch({type: constants.ACTIVATE_ACCOUNT_FAILED, payload: err})
    console.log("🚀 ~ file: auth.js ~ line 10 ~ registerUser ~ err", err)
	}
};