import * as constants from "./constants";
import {getUserAccountService} from "services/admin/admin";
import {getAllUsersAccountsService} from "services/admin/admin";
import {getAllUsersFundsService} from "services/admin/admin";
import {getUserAllDetailsService} from "services/admin/admin";
import {blockUserService} from "services/admin/admin";
import {unBlockUserService} from "services/admin/admin";
import { bypassEmailService } from "services/admin/admin";
import { approveFundService } from "services/admin/admin";
import { addManualFundService } from "services/admin/admin";
import { approveDisapproveFundService } from "services/admin/admin";


export const getAllUsersAccounts = (query) => async (dispatch) => {
	try {
		dispatch({type: constants.GET_USERS_REQUEST});
		const res = await getAllUsersAccountsService(query)
		if (res.data.success == true) {
			dispatch({type: constants.GET_USERS_SUCCESS, payload: res.data})
		}


	} catch (err) {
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
		
		dispatch({type: constants.GET_USERS_FUNDS_FAILED})
	}
};


export const getUserAllDetail = (username) => async (dispatch) => {
	try {
		dispatch({type: constants.GET_USER_ALL_DETAILS_REQUEST});
		const query = `?username=${username}`
		const res = await getUserAllDetailsService(query)


		if (res.data.success == true) {
			dispatch({type: constants.GET_USER_ALL_DETAILS_SUCCESS, payload: res.data.details})
		}
	} catch (err) {
		
		dispatch({type: constants.GET_USER_ALL_DETAILS_FAILED})
	}
};



export const blockUser = (id) => async (dispatch) => {
	try {
		const obj ={
			userId: id
		}
		const res = await blockUserService(obj)
		if (res.data.success == true) {
			dispatch({type: constants.BLOCK_USER_SUCCESS, payload: id})
		}
	} catch (err) {
		
		dispatch({type: constants.BLOCK_USER_FAILED})
	}
};

export const unBlockUser = (id) => async (dispatch) => {
	try {
		const obj ={
			userId: id
		}
		const res = await unBlockUserService(obj)
		if (res.data.success == true) {
			dispatch({type: constants.UNBLOCK_USER_SUCCESS, payload: id})
		}
	} catch (err) {
		
		dispatch({type: constants.UNBLOCK_USER_FAILED})
	}
};


export const bypassEmail = (id, activated) => async (dispatch) => {
	console.log(activated)
	try {
		const obj ={
			userId: id,
			activated: activated
		}
		const res = await bypassEmailService(obj)
		if (res.data.success == true) {
			dispatch({type: constants.BYPASS_EMAIL_SUCCESS, payload: id})
		}
	} catch (err) {
		
		dispatch({type: constants.BYPASS_EMAIL_FAILED})
	}
};


export const addManualFund = (data, toast) => async(dispacth) =>{
	try {
		const res = await addManualFundService(data);
		console.log('Manual fund',res)
		if(res.data.success == true){
			toast({
				title: "Fund Added",
				description: "Fund added successfully!",
				status: "success",
				duration: 3000,
				isClosable: true,
				position: "top",
			  });
		}

	} catch (err) {
		toast({
			title: err?.message,
			description: err?.message,
			status: "error",
			duration: 3000,
			isClosable: true,
			position: "top",
		  });
		
	}
}

export const approveFund = (data, toast , responseHandler) => async(dispacth) =>{
	try {
		const res = await approveDisapproveFundService(data);
		console.log('approvefund',res)
		if(res.data.success == true){
			responseHandler('approve')
			console.log('test1')
			toast({
				title: "Fund Approved",
				description: "Fund approved successfully!",
				status: "success",
				duration: 3000,
				isClosable: true,
				position: "top",
			  });
		}

	} catch (err) {
		console.log("🚀 ~ file: admin.js ~ line 142 ~ approveDisapproveFund ~ err", err)
		
	}
}


export const disapproveFund = (data, toast, responseHandler) => async(dispacth) =>{
	try {
		const res = await approveDisapproveFundService(data);
		console.log('disapprovefund',res)
		if(res.data.success == true){
			responseHandler('disapprove')
			console.log('test1')
			toast({
				title: "Fund Cancelled",
				description: "Fund cancelled successfully!",
				status: "success",
				duration: 3000,
				isClosable: true,
				position: "top",
			  });
		}

	} catch (err) {
		console.log("🚀 ~ file: admin.js ~ line 142 ~ approveDisapproveFund ~ err", err)
		toast({
			title: err?.message,
			description: err?.message,
			status: "error",
			duration: 3000,
			isClosable: true,
			position: "top",
		  });
	}
}