import { configureStore } from "@reduxjs/toolkit";
import { contactsReducer } from "./reducer";
import { userReducer } from "./users";

export const store = configureStore({
  reducer: {
    contacts: contactsReducer,
    user: userReducer,
  },
});