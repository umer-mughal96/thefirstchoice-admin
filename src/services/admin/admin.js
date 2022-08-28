import axios from 'axios'


export const getAllUsersAccountsService = (query) =>  axios.get(`/api/v1/user/all${query}`)
export const getAllUsersFundsService = (query) =>  axios.get(`/api/v1/admin/all-funds${query}`)
export const getUserAllDetailsService = (query) =>  axios.get(`/api/v1/admin/user/detail${query}`)
export const blockUserService = (data) =>  axios.post(`/api/v1/admin/block-user`,data);
export const unBlockUserService = (data) =>  axios.post(`/api/v1/admin/unblock-user`,data);

export const bypassEmailService = (data) =>  axios.post(`/api/v1/admin/email-bypass`,data);

export const addManualFundService = (data) =>  axios.post(`/api/v1/admin/add/fund-manually`,data);
export const approveDisapproveFundService = (data) =>  axios.post(`/api/v1/admin/approve-fund`,data);
// export const disapproveFundService = (data) =>  axios.post(`/api/v1/admin/`,data);
