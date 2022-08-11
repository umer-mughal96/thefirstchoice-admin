import * as adminConstants from '../actions/admin/constants';


const iniitialState = {
	loading: false,
	userAccount: null,
	error: null
};


export const Auth = (state = iniitialState, action) => {
	const {type, payload} = action;
	switch (type) {
		case adminConstants.GET_USER_REQUEST:
			return {
				...state,
				loading: true
			}
		case adminConstants.GET_USER_REQUEST:
			return {
				...state,
				userAccount: payload,
				loading: false
			}
		case adminConstants.GET_USER_FAILED:
			return {
				...state,
				loading: false,
				error: payload
			}

		default:
			return state;
	}
};
