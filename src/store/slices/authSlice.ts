import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { AuthUser } from "../../types";

interface AuthState {
	user: AuthUser | null;
	loading: boolean;
	error?: string;
}

const initialState: AuthState = {
	user: null,
	loading: false,
};

const authSlice = createSlice({
	name: "auth",
	initialState,
	reducers: {
		loginStart(state) {
			state.loading = true;
			state.error = undefined;
		},
		loginSuccess(state, action: PayloadAction<AuthUser>) {
			state.user = action.payload;
			state.loading = false;
		},
		loginFailure(state, action: PayloadAction<string>) {
			state.loading = false;
			state.error = action.payload;
		},
		logout(state) {
			state.user = null;
		},
	},
});

export const { loginStart, loginSuccess, loginFailure, logout } = authSlice.actions;
export default authSlice.reducer;

