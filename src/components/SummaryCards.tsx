import { Card, CardContent, Grid, Typography, Box, Avatar } from "@mui/material";
import { 
	ElectricalServices as ElectricalIcon,
	CheckCircle as ActiveIcon,
	Warning as FaultIcon,
	Block as IsolatedIcon 
} from "@mui/icons-material";
import { useSelector } from "react-redux";
import type { RootState } from "../store";

export default function SummaryCards() {
	const faults = useSelector((s: RootState) => s.faults.faults);
	const summary = {
		totalLines: 127,
		activeLines: 119,
		faultsDetected: faults.length || 23,
		linesIsolated: 8,
		activeAlerts: faults.filter((f: any) => f.status === 'ACTIVE').length || 3,
		resolved: faults.filter((f: any) => f.status === 'RESOLVED').length || 20,
		responseTime: '8.7s',
		uptime: '99.94%'
	};
	
	const items = [
		{ 
			label: "Total Lines", 
			value: summary.totalLines,
			icon: ElectricalIcon,
			color: "#1976d2"
		},
		{ 
			label: "Active Lines", 
			value: summary.activeLines,
			icon: ActiveIcon,
			color: "#2e7d32"
		},
		{ 
			label: "Faults Detected", 
			value: summary.faultsDetected,
			icon: FaultIcon,
			color: "#ed6c02"
		},
		{ 
			label: "Lines Isolated", 
			value: summary.linesIsolated,
			icon: IsolatedIcon,
			color: "#d32f2f"
		},
	];

	return (
		<Grid container spacing={2}>
			{items.map((item) => {
				const IconComponent = item.icon;
				return (
					<Card key={item.label} sx={{ height: '100%' }}>
						<Card elevation={2} sx={{ height: '100%' }}>
							<CardContent>
								<Box display="flex" alignItems="center" justifyContent="space-between">
									<Box>
										<Typography variant="overline" display="block" gutterBottom>
											{item.label}
										</Typography>
										<Typography variant="h4" component="div">
											{item.value}
										</Typography>
									</Box>
									<Avatar sx={{ bgcolor: item.color, width: 56, height: 56 }}>
										<IconComponent />
									</Avatar>
								</Box>
							</CardContent>
						</Card>
					</Card>
				);
			})}
		</Grid>
	);
}

