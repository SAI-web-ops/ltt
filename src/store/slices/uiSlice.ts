import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

interface SnackbarState {
	message?: string;
	severity?: "success" | "info" | "warning" | "error";
	open: boolean;
}

interface UIState {
	snackbar: SnackbarState;
}

const initialState: UIState = {
	snackbar: { open: false },
};

const uiSlice = createSlice({
	name: "ui",
	initialState,
	reducers: {
		showSnackbar(state, action: PayloadAction<{ message: string; severity?: SnackbarState["severity"] }>) {
			state.snackbar = { open: true, message: action.payload.message, severity: action.payload.severity };
		},
		hideSnackbar(state) {
			state.snackbar.open = false;
		},
	},
});

export const { showSnackbar, hideSnackbar } = uiSlice.actions;
export default uiSlice.reducer;

