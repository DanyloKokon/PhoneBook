import { createAsyncThunk, createSlice, combineReducers } from "@reduxjs/toolkit";
import { addUser, logUser } from "../Components/Api";

export const addNewUser = createAsyncThunk("user/addUser", async (newUser) => {
    return await addUser(newUser);
});

export const loginUser = createAsyncThunk("user/addUser", async (newUser) => {
    return await logUser(newUser);
});


const userSlice = createSlice({
    name: "user",
    initialState: {
        status: "idle",
        error: null,
        token: null,
        user: {
            name: "",
            email: "",
            password: "",
        },
    },
    reducers: {
        addContact(state, action) {
            state.user = action.payload;
        },
        deleteContact(state) {
            state.user = {
                name: "",
                email: "",
                password: "",
            };
        },
    },
    extraReducers(builder) {
        builder.addCase(addNewUser.fulfilled, (state, action) => {
            state.status = "succeeded";
            console.log(action.payload);
            state.token = action.payload.token;
        });
    },
});

export const { addContact, deleteContact } = userSlice.actions;

export const userReducer = userSlice.reducer;

export const rootContacts = combineReducers({
    user: userReducer,
});