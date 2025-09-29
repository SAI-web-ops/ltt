import type { AppDispatch } from "../store";
import { addFault, updateFeederStatus } from "../store/slices/faultsSlice";
import type { FaultEvent } from "../types";
import { notificationService } from "./notifications";

let isConnected = false;

export function connectRealtime(dispatch: AppDispatch) {
	if (isConnected) return;
	isConnected = true;
	
	// Start mock realtime simulation
	return startMockStream(dispatch);
}

export function disconnectRealtime() {
	isConnected = false;
}

// Utility for demos without a backend: emit fake events periodically
export function startMockStream(dispatch: AppDispatch) {
	const faultTypes = ['line_break', 'earth_fault', 'unknown'] as const;
	const feederNames = ['Main Feeder A', 'Distribution Line B', 'Transmission Line C', 'Feeder D', 'Line E'];

	const interval = setInterval(() => {
		const id = Math.random().toString(36).slice(2);
		const feederId = "F-" + (Math.floor(Math.random() * 5) + 1);
		const feederName = feederNames[Math.floor(Math.random() * feederNames.length)];
		
		const event: FaultEvent = {
			id,
			feederId,
			feederName,
			timestamp: new Date().toISOString(),
			confidence: Math.random() * 0.3 + 0.7, // 70-100% confidence
			type: faultTypes[Math.floor(Math.random() * faultTypes.length)],
			isIsolated: false, // Initially not isolated
			location: { 
				lng: 77.59 + (Math.random() - 0.5) * 0.1, // Random around Bangalore
				lat: 12.97 + (Math.random() - 0.5) * 0.1 
			},
		};
		
		dispatch(addFault(event));
		
		// Show notification with sound
		notificationService.showNotification(
			'🚨 Fault Detected',
			`${event.type.replace('_', ' ')} on ${feederName} (${(event.confidence * 100).toFixed(0)}% confidence)`,
			{
				playSound: true,
				onClick: () => {
					// Focus window if clicking notification
					window.focus();
				}
			}
		);

		// Simulate automatic isolation after 3-7 seconds
		setTimeout(() => {
			dispatch(updateFeederStatus({ feederId, status: 'isolated' }));
			notificationService.showNotification(
				'✅ Line Isolated',
				`${feederName} has been automatically isolated`,
				{ playSound: false }
			);
		}, Math.random() * 4000 + 3000);

	}, Math.random() * 10000 + 5000); // Random interval 5-15 seconds

	return () => clearInterval(interval);
}

