import { createSlice } from "@reduxjs/toolkit";

const initialState = [];

const charactersSlice = createSlice({
	name: "characters",
	initialState,
	reducers: {
		setCharactersList: (state, action) => {
			return action.payload;
		},
	},
});

export const { setCharactersList } = charactersSlice.actions;

export default charactersSlice.reducer;
