import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { FaultEvent, FeederLine, SummaryStats } from "../../types";

interface FaultsState {
	feeders: FeederLine[];
	faults: FaultEvent[];
	selectedFaultId?: string;
	summary: SummaryStats;
	loading: boolean;
	error?: string;
}

const initialState: FaultsState = {
	feeders: [],
	faults: [],
	summary: { totalLines: 0, activeLines: 0, faultsDetected: 0, linesIsolated: 0 },
	loading: false,
};

const faultsSlice = createSlice({
	name: "faults",
	initialState,
	reducers: {
		setLoading(state, action: PayloadAction<boolean>) {
			state.loading = action.payload;
		},
		setFeeders(state, action: PayloadAction<FeederLine[]>) {
			state.feeders = action.payload;
			state.summary.totalLines = action.payload.length;
			state.summary.activeLines = action.payload.filter(f => f.status !== "isolated").length;
		},
		setFaults(state, action: PayloadAction<FaultEvent[]>) {
			state.faults = action.payload;
			state.summary.faultsDetected = action.payload.length;
			state.summary.linesIsolated = state.feeders.filter(f => f.status === "isolated").length;
		},
		addFault(state, action: PayloadAction<FaultEvent>) {
			state.faults.unshift(action.payload);
			state.summary.faultsDetected = state.faults.length;
		},
		selectFault(state, action: PayloadAction<string | undefined>) {
			state.selectedFaultId = action.payload;
		},
		updateFeederStatus(state, action: PayloadAction<{ feederId: string; status: FeederLine["status"] }>) {
			const { feederId, status } = action.payload;
			const feeder = state.feeders.find(f => f.id === feederId);
			if (feeder) {
				feeder.status = status;
				state.summary.activeLines = state.feeders.filter(f => f.status !== "isolated").length;
				state.summary.linesIsolated = state.feeders.filter(f => f.status === "isolated").length;
			}
		},
	},
});

export const { setLoading, setFeeders, setFaults, addFault, selectFault, updateFeederStatus } = faultsSlice.actions;
export default faultsSlice.reducer;

