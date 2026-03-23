import { combineReducers } from "@reduxjs/toolkit";
import authReducer from "../slice/auth.slice";
import { authApi } from "../api/api";

const rootReducer = combineReducers({
  auth: authReducer,
  [authApi.reducerPath]: authApi.reducer,
});

export default rootReducer;
