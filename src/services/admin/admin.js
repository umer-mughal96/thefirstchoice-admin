import axios from 'axios'


export const getAllUsersAccountsService = (query) =>  axios.get(`/api/v1/user/all${query}&limit=5`)
export const getAllUsersFundsService = (query) =>  axios.get(`/api/v1/admin/all-funds${query}&limit=5`)
export const getUserAllDetailsService = (query) =>  axios.get(`/api/v1/admin/user/detail${query}`)
export const getFundAllDetailsService = (query) =>  axios.get(`/api/v1/admin/fund${query}`)
export const blockUserService = (data) =>  axios.post(`/api/v1/admin/block-user`,data);
export const unBlockUserService = (data) =>  axios.post(`/api/v1/admin/unblock-user`,data);

export const bypassEmailService = (data) =>  axios.post(`/api/v1/admin/email-bypass`,data);

export const addManualFundService = (data) =>  axios.post(`/api/v1/admin/add/fund-manually`,data);
export const approveDisapproveFundService = (data) =>  axios.post(`/api/v1/admin/approve-fund`,data);


export const getAllUsersWithdrawsService = (query) =>  axios.get(`/api/v1/admin/all-withdraws${query}&limit=5`)
export const getUserAllWithdrawsService = (query) =>  axios.get(`/api/v1/admin/withdraw${query}`)
export const approveDisapproveWithdrawService = (data) =>  axios.patch(`/api/v1/admin/withdraw-status`,data);

export const getAllUsersTicketsService = (query) =>  axios.get(`/api/v1/admin/all-tickets${query}&limit=5`)
export const getUserTicketService = (query) =>  axios.get(`/api/v1/admin/ticket${query}`)

export const replyTicketService = (data) =>  axios.post(`/api/v1/admin/ticket/reply`,data);
export const getTicketAllRepliesService = (query) =>  axios.get(`/api/v1/admin/replies${query}`)
export const updateNetworkerService = (data) =>  axios.patch(`/api/v1/admin/update-networker`,data);

export const addAnnouncmentService = (msg) =>  axios.patch(`/api/v1/user/message`,msg);




