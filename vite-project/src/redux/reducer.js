import { createSlice, combineReducers } from "@reduxjs/toolkit";

const contactsSlice = createSlice({
    name: "items",
    initialState: {
        contacts: [],
    },
    reducers: {
        addContact(state, action) {
            state.contacts.push(action.payload);
        },
        deleteContact(state, action) {
            state.contacts = state.contacts.filter((contact) => action.payload !== contact.id);
        },
    },
});

export const { addContact, deleteContact } = contactsSlice.actions;

export const contactsReducer = contactsSlice.reducer;

export const rootReducer = combineReducers({
  contacts: contactsReducer,
});