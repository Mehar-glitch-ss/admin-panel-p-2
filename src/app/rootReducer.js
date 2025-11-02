// src/app/rootReducer.js
import { combineReducers } from "redux";
import authReducer from "../features/auth/AuthSlice";
import usersReducer from "../features/users/UserSlice";
import enrichReducer from "../features/enrichments/EnrichmentSlice";
import analyticsReducer from "../features/analytics/AnalyticsSlice";

const rootReducer = combineReducers({
  auth: authReducer,
  users: usersReducer,
  enrichments: enrichReducer,
  analytics: analyticsReducer,
});

export default rootReducer;
