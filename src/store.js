import { createStore, applyMiddleware } from "redux";
import { composeWithDevTools } from "redux-devtools-extension";
import thunk from "redux-thunk";
import rootReducer from "./reducers/index";
import { persistStore, persistReducer } from "redux-persist";
import storage from "redux-persist/lib/storage";
import { createFilter } from "redux-persist-transform-filter";




const saveUserLoginSubsetFilter = createFilter("Auth", ["isLoggedIn"]);
const middleware = thunk;

const persistConfig = {
  key: "root",
  storage: storage,
  whitelist : ['Auth'],
  transforms: [saveUserLoginSubsetFilter]
};

const persistingReducer = persistReducer(persistConfig, rootReducer);



const store = createStore(
  persistingReducer,
  composeWithDevTools(applyMiddleware(middleware))
);




export default store;
export const persistor = persistStore(store);
