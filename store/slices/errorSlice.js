import { createSlice } from "@reduxjs/toolkit";

const initialState = {
	message: "",
	error: null,
};

const errorSlice = createSlice({
	name: "error",
	initialState,
	reducers: {
		setError: (state, action) => {
			state.message = action.payload.message;
			state.error = action.payload.error;
		},

		clearError: (state) => {
			state.message = "";
		},
	},
});

export const { setError, clearError } = errorSlice.actions;

export default errorSlice.reducer;
