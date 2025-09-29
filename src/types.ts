export type FeederStatus = "normal" | "fault" | "isolated";

export interface FeederLine {
	id: string;
	name: string;
	status: FeederStatus;
	coordinates: [number, number][]; // [lng, lat] pairs for polyline
}

export interface FaultEvent {
	id: string;
	feederId: string;
	feederName: string;
	timestamp: string; // ISO
	confidence: number; // 0..1
	type: "line_break" | "earth_fault" | "unknown";
	isIsolated: boolean;
	location: {
		lng: number;
		lat: number;
	};
}

export interface SummaryStats {
	totalLines: number;
	activeLines: number;
	faultsDetected: number;
	linesIsolated: number;
}

export interface AuthUser {
	uid: string;
	email: string;
	name: string;
}

