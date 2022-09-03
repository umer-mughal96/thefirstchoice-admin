import * as constants from "./constants";
import {getAllUsersAccountsService} from "services/admin/admin";
import {getAllUsersFundsService} from "services/admin/admin";
import {getUserAllDetailsService} from "services/admin/admin";
import {blockUserService} from "services/admin/admin";
import {unBlockUserService} from "services/admin/admin";
import { bypassEmailService } from "services/admin/admin";
import { addManualFundService } from "services/admin/admin";
import { approveDisapproveFundService } from "services/admin/admin";
import { getAllUsersWithdrawsService } from "services/admin/admin";
import { getUserAllWithdrawsService } from "services/admin/admin";
import { getAllUsersTicketsService } from "services/admin/admin";
import { approveDisapproveWithdrawService } from "services/admin/admin";
import { replyTicketService } from "services/admin/admin";
import {updateNetworkerService} from "services/admin/admin";
import { getFundAllDetailsService } from "services/admin/admin";
import { getTicketAllRepliesService } from "services/admin/admin";
import { getUserTicketService } from "services/admin/admin";
import { addAnnouncmentService } from "services/admin/admin";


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

		if (res.data.success == true) {
			dispatch({type: constants.GET_USERS_FUNDS_SUCCESS, payload: res.data})
		}


	} catch (err) {
		
		dispatch({type: constants.GET_USERS_FUNDS_FAILED})
	}
};


export const getUserAllFunds = (id) => async (dispatch) => {
	try {
		dispatch({type: constants.GET_USER_FUND_DETAIL_REQUEST})
		const query = `?id=${id}`
		const res = await getFundAllDetailsService(query)
		if(res.data.success){
			dispatch({type: constants.GET_USER_FUND_DETAIL_SUCCESS, payload: res.data.fund})
		}

	} catch (err) {
		dispatch({type: constants.GET_USER_FUND_DETAIL_FAILED})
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



export const blockUser = (id,blocked) => async (dispatch) => {
	try {
		const obj ={
			userId: id
		}
		const res = await blockUserService(obj)
		if (res.data.success == true) {
			dispatch({type: constants.BLOCK_USER_SUCCESS, payload: blocked})
		}
	} catch (err) {
		
		dispatch({type: constants.BLOCK_USER_FAILED})
	}
};

export const addNetoworker = (data) => async (dispatch) => {
	try {

		const res = await updateNetworkerService(data)
		if (res.data.success == true) {
			dispatch({type: constants.UPDATE_NETWORK_STATUS, payload: data})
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
	try {
		const obj ={
			userId: id,
			activated: activated
		}
		const res = await bypassEmailService(obj)
		if (res.data.success == true) {
			dispatch({type: constants.BYPASS_EMAIL_SUCCESS, payload: activated})
		}
	} catch (err) {
		
		dispatch({type: constants.BYPASS_EMAIL_FAILED})
	}
};


export const addManualFund = (data, toast) => async(dispacth) =>{
	try {
		dispacth({type: constants.ADD_MANUAL_FUND_REQUEST})
		const res = await addManualFundService(data);
		if(res.data.success == true){
			dispacth({type: constants.ADD_MANUAL_FUND_SUCCESS})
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
		dispacth({type: constants.ADD_MANUAL_FUND_FAILED})
		toast({
			title: 'Request Failed',
			description: err?.message,
			status: "error",
			duration: 3000,
			isClosable: true,
			position: "top",
		  });
		
	}
}

export const approveFund = (data, toast) => async(dispacth) =>{
	try {
		const res = await approveDisapproveFundService(data);
		if(res.data.success == true){
			dispacth({type: constants.FUND_APPROVED_SUCCESS , payload : data})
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
		dispacth({type: constants.FUND_APPROVED_FAILED})
		toast({
			title: 'Request Failed',
			description: err?.message,
			status: "error",
			duration: 3000,
			isClosable: true,
			position: "top",
		  });
		
	}
}


export const disapproveFund = (data, toast) => async(dispacth) =>{
	try {
		dispacth({type: constants.FUND_DISAPPROVED_REQUEST})
		const res = await approveDisapproveFundService(data);
		if(res.data.success == true){
			dispacth({type: constants.FUND_DISAPPROVED_SUCCESS , payload : data})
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
		dispacth({type: constants.FUND_DISAPPROVED_FAILED})
		toast({
			title: 'Request Failed',
			description: err?.message,
			status: "error",
			duration: 3000,
			isClosable: true,
			position: "top",
		  });
	}
}



export const getAllUsersWithdraws = (query) => async (dispatch) => {
	try {
		dispatch({type: constants.GET_USERS_WITHDRAWS_REQUEST})
		const res = await getAllUsersWithdrawsService(query)
		if(res.data.success){
			dispatch({type: constants.GET_USERS_WITHDRAWS_SUCCESS, payload: res.data})
		}
		
	} catch (err) {
		dispatch({type: constants.GET_USERS_WITHDRAWS_FAILED})
		
	}
};

export const getUserAllWithdraws = (id) => async (dispatch) => {
	try {
		dispatch({type: constants.GET_USER_ALL_WITHDRAWS_REQUEST})
		const query = `?id=${id}`
		const res = await getUserAllWithdrawsService(query)
		if(res.data.success){
			dispatch({type: constants.GET_USER_ALL_WITHDRAWS_SUCCESS, payload: res.data.withdraw})
		}

	} catch (err) {
		dispatch({type: constants.GET_USER_ALL_WITHDRAWS_FAILED})
	}
};

export const approveWithdraw = (data, toast) => async (dispatch) =>{
	try {
		dispatch({type: constants.WITHDRAW_APPROVED_REQUEST})
		const res = await approveDisapproveWithdrawService(data)
		
		dispatch({type: constants.WITHDRAW_APPROVED_SUCCESS})
	} catch (err) {
		toast({
			title: 'Request Failed',
			description: err?.message,
			status: "error",
			duration: 3000,
			isClosable: true,
			position: "top",
		  });
		dispatch({type: constants.WITHDRAW_APPROVED_FAILED})
	}
}

export const disapproveWithdraw = (data, toast) => async (dispatch) =>{
	try {
		dispatch({type: constants.WITHDRAW_DISAPPROVED_REQUEST})
		const res = await approveDisapproveWithdrawService(data)

		dispatch({type: constants.WITHDRAW_DISAPPROVED_SUCCESS})
	} catch (err) {
		toast({
			title: 'Request Failed',
			description: err?.message,
			status: "error",
			duration: 3000,
			isClosable: true,
			position: "top",
		  });
		dispatch({type: constants.WITHDRAW_DISAPPROVED_FAILED})	
	}
}



export const getAllUsersTickets = (query) => async (dispatch) => {
	try {
		dispatch({type: constants.GET_USERS_TICKETS_REQUEST})
		const res = await getAllUsersTicketsService(query)
		if(res.data.success){
			dispatch({type: constants.GET_USERS_TICKETS_SUCCESS, payload: res.data})
		}

	} catch (err) {
		dispatch({type: constants.GET_USERS_TICKETS_FAILED})
		
	}
};

export const getUserTicket = (id) => async (dispatch) => {
	try {
		dispatch({type: constants.GET_USER_ALL_TICKETS_REQUEST})
		const query = `?id=${id}`
		const res = await getUserTicketService(query)
		if(res.data.success){
			dispatch({type: constants.GET_USER_ALL_TICKETS_SUCCESS, payload: res.data.ticket})
		}
		
	} catch (err) {
		dispatch({type: constants.GET_USER_ALL_TICKETS_FAILED})
		
	}
};

export const ticketReply = (data, toast) => async (dispatch) =>{
	try {
		dispatch({type: constants.REPLY_TICKET_REQUEST})
		const res = await replyTicketService(data)
		if(res.data.success){
			toast({
				title: 'Ticket Reply',
				description: 'Ticket replied successfully',
				status: "success",
				duration: 3000,
				isClosable: true,
				position: "top",
			  });
			  dispatch({type: constants.REPLY_TICKET_SUCCESS, payload: res.data.reply})
		}
		
	} catch (err) {
		toast({
			title: 'Request Failed',
			description: err?.message,
			status: "error",
			duration: 3000,
			isClosable: true,
			position: "top",
		  });
		dispatch({type: constants.REPLY_TICKET_FAILED})
	}
}


export const getTicketAllReplies = (ticketNumber) => async (dispatch) => {
	try {
		dispatch({type: constants.GET_TICKET_ALL_REPLIES_REQUEST})
		const query = `?ticketNumber=${ticketNumber}`
		const res = await getTicketAllRepliesService(query)
		if(res.data.success){
			dispatch({type: constants.GET_TICKET_ALL_REPLIES_SUCCESS, payload: res.data.replies})
		}
		
	} catch (err) {
		dispatch({type: constants.GET_TICKET_ALL_REPLIES_FAILED})
		
	}
};


export const addAnnouncment = (msg, toast) => async(dispatch) =>{
	try {
		dispatch({type: constants.ADD_NOTIFICATION_REQUEST})

		const res = await addAnnouncmentService(msg);
		console.log('announcments', res)
		if(res.data.success){
			toast({
				title: 'Announcment',
				description: 'Announcment updated successfully!',
				status: "success",
				duration: 3000,
				isClosable: true,
				position: "top",
			  });
			dispatch({type: constants.ADD_NOTIFICATION_SUCCESS})
		}

	} catch (err) {
		dispatch({type: constants.ADD_NOTIFICATION_FAILED })
		toast({
			title: 'Request Failed',
			description: err?.message,
			status: "error",
			duration: 3000,
			isClosable: true,
			position: "top",
		  });
		
	}
}