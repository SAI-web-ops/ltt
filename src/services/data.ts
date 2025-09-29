import type { FeederLine, FaultEvent } from "../types";

export const demoFeeders: FeederLine[] = [
	{
		id: "F-1",
		name: "Main Feeder A",
		status: "normal",
		coordinates: [
			[77.580, 12.970],
			[77.600, 12.980],
			[77.620, 12.990],
		],
	},
	{
		id: "F-2", 
		name: "Distribution Line B",
		status: "normal",
		coordinates: [
			[77.590, 12.965],
			[77.610, 12.975],
			[77.630, 12.985],
		],
	},
	{
		id: "F-3",
		name: "Transmission Line C",
		status: "normal",
		coordinates: [
			[77.570, 12.960],
			[77.585, 12.970],
			[77.600, 12.980],
		],
	},
	{
		id: "F-4",
		name: "Feeder D",
		status: "normal",
		coordinates: [
			[77.575, 12.955],
			[77.595, 12.965],
			[77.615, 12.975],
		],
	},
	{
		id: "F-5",
		name: "Line E",
		status: "normal",
		coordinates: [
			[77.585, 12.950],
			[77.605, 12.960],
			[77.625, 12.970],
		],
	},
];

// Generate some historical fault data for demo
export const generateHistoricalFaults = (): FaultEvent[] => {
	const faults: FaultEvent[] = [];
	const faultTypes = ['line_break', 'earth_fault', 'unknown'] as const;
	const feederNames = ['Main Feeder A', 'Distribution Line B', 'Transmission Line C', 'Feeder D', 'Line E'];
	
	// Generate faults for the last 30 days
	for (let day = 0; day < 30; day++) {
		const faultsToday = Math.floor(Math.random() * 3); // 0-2 faults per day
		
		for (let i = 0; i < faultsToday; i++) {
			const date = new Date();
			date.setDate(date.getDate() - day);
			date.setHours(Math.floor(Math.random() * 24), Math.floor(Math.random() * 60));
			
			const feederId = `F-${Math.floor(Math.random() * 5) + 1}`;
			const feederName = feederNames[Math.floor(Math.random() * feederNames.length)];
			
			faults.push({
				id: `hist-${day}-${i}`,
				feederId,
				feederName,
				timestamp: date.toISOString(),
				confidence: Math.random() * 0.3 + 0.7,
				type: faultTypes[Math.floor(Math.random() * faultTypes.length)],
				isIsolated: true, // Historical faults are resolved
				location: {
					lng: 77.59 + (Math.random() - 0.5) * 0.1,
					lat: 12.97 + (Math.random() - 0.5) * 0.1
				}
			});
		}
	}
	
	return faults.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
};

