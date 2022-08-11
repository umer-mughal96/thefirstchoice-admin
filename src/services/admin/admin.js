import axios from 'axios'


export const getAllUsersAccountsService = () =>  axios.get(`/api/v1/user/all`)