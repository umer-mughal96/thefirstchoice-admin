import * as adminConstants from "../actions/admin/constants";

const iniitialState = {
  loading: false,
  users: null,
  funds: null,
  error: null,
  userDetail: null,
  fundDetail: null,
  withdraws: null,
  withdrawDetail: null,
  tickets: null,
  ticketDetail: null,
  ticketReply: null,
  ticketReplies: null
};

export const Admin = (state = iniitialState, action) => {
  const { type, payload } = action;
  switch (type) {
    case adminConstants.GET_USERS_REQUEST:
    case adminConstants.GET_USERS_FUNDS_REQUEST:
    case adminConstants.GET_USER_ALL_DETAILS_REQUEST:
    case adminConstants.ADD_MANUAL_FUND_REQUEST:
    case adminConstants.FUND_APPROVED_REQUEST:
    case adminConstants.FUND_DISAPPROVED_REQUEST:
    case adminConstants.GET_USERS_WITHDRAWS_REQUEST:
    case adminConstants.GET_USER_ALL_WITHDRAWS_REQUEST:
    case adminConstants.GET_USERS_TICKETS_REQUEST:
    case adminConstants.GET_USER_ALL_TICKETS_REQUEST:
    case adminConstants.WITHDRAW_APPROVED_REQUEST:
    case adminConstants.WITHDRAW_DISAPPROVED_REQUEST:
    case adminConstants.REPLY_TICKET_REQUEST:
      case adminConstants.ADD_NOTIFICATION_REQUEST:
      return {
        ...state,
        loading: true,
      };
	  case adminConstants.BYPASS_EMAIL_SUCCESS:
		return {
		  ...state,
		  userDetail : {...state.userDetail , user : {...state.userDetail.user , activated : payload}}
		};
    case adminConstants.BLOCK_USER_SUCCESS:
      return {
        ...state,
        userDetail: {
          ...state.userDetail,
          user: { ...state.userDetail.user, blocked: true },
        },
      };
	  case adminConstants.FUND_APPROVED_SUCCESS:
		return {
			...state,
			fundDetail : {...state.fundDetail , status : payload.status}
		}
		case adminConstants.FUND_DISAPPROVED_SUCCESS:
			return {
				...state,
				fundDetail : {...state.fundDetail , status : payload.status}
			}
		
	  case adminConstants.UPDATE_NETWORK_STATUS:
		return {
		  ...state,
		  userDetail: {
			...state.userDetail,
			membership: { ...state.userDetail.membership, network: payload.networker },
		  },
		};
    case adminConstants.UNBLOCK_USER_SUCCESS:
      return {
        ...state,
        userDetail: {
          ...state.userDetail,
          user: { ...state.userDetail.user, blocked: false },
        },
      };
    case adminConstants.GET_USERS_SUCCESS:
      return {
        ...state,
        users: payload,
        loading: false,
      };
    case adminConstants.GET_USERS_FUNDS_SUCCESS:
      return {
        ...state,
        funds: payload,
        loading: false,
      };

    case adminConstants.GET_USER_FUND_DETAIL_SUCCESS:
      return{
        ...state,
        loading: false,
        fundDetail: payload
      }

    case adminConstants.GET_USER_ALL_DETAILS_SUCCESS:
      return {
        ...state,
        loading: false,
        userDetail: payload,
      };

    case adminConstants.ADD_MANUAL_FUND_SUCCESS:
      return {
        ...state,
        loading: false,
      };

    case adminConstants.FUND_APPROVED_SUCCESS:
      return {
        ...state,
        loading: false,
      };

    case adminConstants.FUND_DISAPPROVED_SUCCESS:
      return {
        ...state,
        loading: false,
        fundDisapproved: payload,
      };

    case adminConstants.GET_USERS_WITHDRAWS_SUCCESS:
      return {
        ...state,
        loading: false,
        withdraws: payload
      };

    case adminConstants.GET_USER_ALL_WITHDRAWS_SUCCESS:

      return {
        ...state,
        loading: false,
        withdrawDetail: payload,
      };

    case adminConstants.WITHDRAW_APPROVED_SUCCESS:
      return {
        ...state,
        loading: false,
        withdrawDetail: {...state.withdrawDetail, status: 'approved' }
      };

    case adminConstants.WITHDRAW_DISAPPROVED_SUCCESS:
      return {
        ...state,
        loading: false,
        withdrawDetail: {...state.withdrawDetail, status: 'cancelled' }
      };

    case adminConstants.GET_USERS_TICKETS_SUCCESS:
      return {
        ...state,
        loading: false,
        tickets: payload
      };

    case adminConstants.GET_USER_ALL_TICKETS_SUCCESS:
      return {
        ...state,
        loading: false,
        ticketDetail: payload
      };

	case adminConstants.REPLY_TICKET_SUCCESS:
		return {
			...state,
			loading: false,
      ticketReply: payload
		}

  case adminConstants.GET_TICKET_ALL_REPLIES_SUCCESS:
    return {
      ...state,
      loading: false,
      ticketReplies: payload
    }

  case adminConstants.ADD_NOTIFICATION_SUCCESS: 
  return{
    ...state,
    loading: false
  }

  case adminConstants.ADD_NOTIFICATION_FAILED:
    return{
      ...state,
      loading: false
    }


    case adminConstants.GET_USERS_FAILED:
    case adminConstants.GET_USERS_FUNDS_FAILED:
    case adminConstants.GET_USER_ALL_DETAILS_FAILED:
    case adminConstants.BLOCK_USER_FAILED:
    case adminConstants.UNBLOCK_USER_FAILED:
    case adminConstants.ADD_MANUAL_FUND_FAILED:
    case adminConstants.FUND_APPROVED_FAILED:
    case adminConstants.FUND_DISAPPROVED_FAILED:
    case adminConstants.GET_USERS_WITHDRAWS_FAILED:
    case adminConstants.GET_USER_ALL_WITHDRAWS_FAILED:
    case adminConstants.GET_USERS_TICKETS_FAILED:
    case adminConstants.GET_USER_ALL_TICKETS_FAILED:
    case adminConstants.WITHDRAW_APPROVED_FAILED:
    case adminConstants.WITHDRAW_DISAPPROVED_FAILED:
    case adminConstants.REPLY_TICKET_FAILED:
      return {
        ...state,
        loading: false,
        error: payload,
      };

    default:
      return state;
  }
};
