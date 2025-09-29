import { MapContainer, TileLayer, Polyline, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../store";
import { selectFault } from "../store/slices/faultsSlice";
import { useMemo } from "react";
import { Box, Chip, Typography, Paper } from "@mui/material";

const statusColor: Record<string, string> = { 
	normal: "#2e7d32", 
	fault: "#d32f2f", 
	isolated: "#757575" 
};

const statusLabel: Record<string, string> = {
	normal: "Operational",
	fault: "Fault Detected", 
	isolated: "Isolated"
};

// Custom fault marker icons
const createFaultIcon = (type: string, confidence: number) => {
	const color = confidence > 0.9 ? '#d32f2f' : confidence > 0.7 ? '#f57c00' : '#fbc02d';
	const emoji = type === 'line_break' ? '⚡' : type === 'earth_fault' ? '🔴' : '⚠️';
	
	return L.divIcon({
		html: `<div style="
			background: ${color}; 
			color: white; 
			border-radius: 50%; 
			width: 30px; 
			height: 30px; 
			display: flex; 
			align-items: center; 
			justify-content: center; 
			font-size: 16px;
			border: 2px solid white;
			box-shadow: 0 2px 6px rgba(0,0,0,0.3);
		">${emoji}</div>`,
		iconSize: [30, 30],
		iconAnchor: [15, 15],
	});
};

export default function MapView() {
	const dispatch = useDispatch();
	const { faults } = useSelector((s: RootState) => s.faults);
	// Mock feeders data with complete type definition
	interface FeederType {
		id: number;
		name: string;
		coordinates: Array<[number, number]>;
		color: string;
		status: 'normal' | 'fault' | 'isolated';
	}
	const feeders: FeederType[] = [
		{ id: 1, name: 'Feeder 1', coordinates: [[28.6139, 77.2090], [28.6150, 77.2100]], color: 'green', status: 'normal' },
		{ id: 2, name: 'Feeder 2', coordinates: [[28.6120, 77.2070], [28.6130, 77.2080]], color: 'red', status: 'fault' },
		{ id: 3, name: 'Feeder 3', coordinates: [[28.6100, 77.2050], [28.6110, 77.2060]], color: 'blue', status: 'normal' }
	];

	const recentFaultMarkers = useMemo(() => 
		faults.slice(0, 15).filter(f => !f.isIsolated), 
		[faults]
	);

	const activeFaults = faults.filter(f => !f.isIsolated);
	const isolatedFaults = faults.filter(f => f.isIsolated);

	return (
		<Box position="relative" height={440} width="100%">
			{/* Map Legend */}
			<Paper 
				sx={{ 
					position: 'absolute', 
					top: 10, 
					right: 10, 
					p: 1.5, 
					zIndex: 1000,
					minWidth: 200,
					maxWidth: 250
				}}
				elevation={3}
			>
				<Typography variant="subtitle2" fontWeight="bold" gutterBottom>
					Network Status Legend
				</Typography>
				
				<Box display="flex" flexDirection="column" gap={1}>
					<Box display="flex" alignItems="center" gap={1}>
						<Box width={20} height={4} bgcolor={statusColor.normal} borderRadius={1} />
						<Typography variant="caption">Operational Lines</Typography>
					</Box>
					<Box display="flex" alignItems="center" gap={1}>
						<Box width={20} height={4} bgcolor={statusColor.fault} borderRadius={1} />
						<Typography variant="caption">Fault Detected</Typography>
					</Box>
					<Box display="flex" alignItems="center" gap={1}>
						<Box width={20} height={4} bgcolor={statusColor.isolated} borderRadius={1} />
						<Typography variant="caption">Isolated Lines</Typography>
					</Box>
				</Box>

				<Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: 'block' }}>
					Active Faults: {activeFaults.length} | Isolated: {isolatedFaults.length}
				</Typography>
			</Paper>

			{/* Map Container */}
			<MapContainer 
				center={[12.974, 77.609]} 
				zoom={13} 
				style={{ height: "100%", width: "100%", borderRadius: 8 }} 
				scrollWheelZoom
			>
				<TileLayer 
					url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
					attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
				/>
				
				{/* Feeder Lines */}
				{feeders.map(feeder => (
					<Polyline 
						key={feeder.id} 
						positions={feeder.coordinates.map((coord: [number, number]) => [coord[1], coord[0]] as [number, number])} 
						color={statusColor[feeder.status]}
						weight={5}
						opacity={0.8}
					>
						<Popup>
							<Box>
								<Typography variant="subtitle2" fontWeight="bold">
									{feeder.name} ({feeder.id})
								</Typography>
								<Chip 
									label={statusLabel[feeder.status]} 
									size="small"
									color={feeder.status === 'normal' ? 'success' : 
										   feeder.status === 'fault' ? 'error' : 'default'}
									sx={{ mt: 1 }}
								/>
							</Box>
						</Popup>
					</Polyline>
				))}
				
				{/* Fault Markers */}
				{recentFaultMarkers.map(fault => (
					<Marker 
						key={fault.id} 
						position={[fault.location.lat, fault.location.lng]} 
						icon={createFaultIcon(fault.type, fault.confidence)}
						eventHandlers={{ 
							click: () => dispatch(selectFault(fault.id)) 
						}}
					>
						<Popup>
							<Box sx={{ minWidth: 200 }}>
								<Typography variant="subtitle2" fontWeight="bold" color="error.main">
									🚨 {fault.feederName}
								</Typography>
								
								<Box sx={{ mt: 1, mb: 1 }}>
									<Typography variant="body2">
										<strong>Type:</strong> {fault.type.replace('_', ' ')}
									</Typography>
									<Typography variant="body2">
										<strong>Confidence:</strong> {(fault.confidence * 100).toFixed(1)}%
									</Typography>
									<Typography variant="body2">
										<strong>Time:</strong> {new Date(fault.timestamp).toLocaleString()}
									</Typography>
								</Box>

								<Chip 
									label={fault.isIsolated ? 'Isolated' : 'Active Fault'}
									size="small"
									color={fault.isIsolated ? 'default' : 'error'}
								/>
							</Box>
						</Popup>
					</Marker>
				))}
			</MapContainer>
		</Box>
	);
}

