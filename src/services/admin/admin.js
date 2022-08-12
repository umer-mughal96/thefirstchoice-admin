import axios from 'axios'


export const getAllUsersAccountsService = (query) =>  axios.get(`/api/v1/user/all${query}`)
export const getAllUsersFundsService = (query) =>  axios.get(`/api/v1/admin/all-funds${query}`)