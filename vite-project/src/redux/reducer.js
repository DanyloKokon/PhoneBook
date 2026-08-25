import { createAsyncThunk, createSlice, combineReducers } from "@reduxjs/toolkit";

const contactsSlice = createSlice({
    name: "items",
    initialState: {
        contacts: [],
    },
    reducers: {
        addContact(state, action ){
                state.contacts.push(action.payload)

    },
    deleteContact(state, action){
        state.filter((contact) => {
      return action.payload !== contact.id
    })
    },
},
});

export const {addContact, deleteContact} = contactsSlice.actions

export const rootReducer = combineReducers({
  contacts: contactsSlice.reducer,
  
});