import { configureStore, createSlice } from "@reduxjs/toolkit";

// Simple auth slice
const authSlice = createSlice({
	name: "auth",
	initialState: { 
		user: null as any, 
		loading: false,
		isAuthenticated: false 
	},
	reducers: {
		login: (state, action) => {
			state.user = action.payload;
			state.isAuthenticated = true;
		},
		logout: (state) => {
			state.user = null;
			state.isAuthenticated = false;
		},
	},
});

// Simple UI slice
const uiSlice = createSlice({
	name: "ui",
	initialState: { 
		snackbar: { open: false, message: "", severity: "info" as any }
	},
	reducers: {
		showSnackbar: (state, action) => {
			state.snackbar = { ...action.payload, open: true };
		},
		hideSnackbar: (state) => {
			state.snackbar.open = false;
		},
	},
});

// Simple faults slice
const faultsSlice = createSlice({
	name: "faults",
	initialState: { 
		faults: [] as any[],
		loading: false,
		selectedFault: null as any
	},
	reducers: {
		setFaults: (state, action) => {
			state.faults = action.payload;
		},
		addFault: (state, action) => {
			state.faults.push(action.payload);
		},
		setSelectedFault: (state, action) => {
			state.selectedFault = action.payload;
		},
		setLoading: (state, action) => {
			state.loading = action.payload;
		},
	},
});

export const { login, logout } = authSlice.actions;
export const { showSnackbar, hideSnackbar } = uiSlice.actions;
export const { setFaults, addFault, setSelectedFault, setLoading } = faultsSlice.actions;

export const store = configureStore({
	reducer: {
		auth: authSlice.reducer,
		ui: uiSlice.reducer,
		faults: faultsSlice.reducer,
	},
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

