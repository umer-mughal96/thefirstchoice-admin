import axios from 'axios'


export const getAllUsersAccountsService = (query) =>  axios.get(`/api/v1/user/all${query}`)