import { 
	List, 
	ListItem, 
	ListItemText, 
	Typography, 
	Chip, 
	Box,
	ListItemIcon,
	Avatar,
	Divider
} from "@mui/material";
import { 
	Warning as WarningIcon,
	FlashOn as FlashIcon,
	Error as ErrorIcon 
} from "@mui/icons-material";
import { useSelector } from "react-redux";
import type { RootState } from "../store";

export default function LiveAlerts() {
	const faults = useSelector((s: RootState) => s.faults.faults);
	
	const getTypeIcon = (type: string) => {
		switch (type) {
			case 'line_break': return <FlashIcon />;
			case 'earth_fault': return <ErrorIcon />;
			default: return <WarningIcon />;
		}
	};

	const getTypeColor = (type: string) => {
		switch (type) {
			case 'line_break': return '#d32f2f';
			case 'earth_fault': return '#ed6c02';
			default: return '#757575';
		}
	};

	const formatTime = (timestamp: string) => {
		const date = new Date(timestamp);
		const now = new Date();
		const diffMs = now.getTime() - date.getTime();
		const diffMins = Math.floor(diffMs / 60000);
		
		if (diffMins < 1) return 'Just now';
		if (diffMins < 60) return `${diffMins}m ago`;
		if (diffMins < 1440) return `${Math.floor(diffMins / 60)}h ago`;
		return date.toLocaleDateString();
	};

	return (
		<Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
			<Typography variant="h6" gutterBottom>
				🚨 Live Fault Alerts
			</Typography>
			
			<Box sx={{ flexGrow: 1, overflow: 'auto' }}>
				{faults.length === 0 ? (
					<Box 
						display="flex" 
						flexDirection="column" 
						alignItems="center" 
						justifyContent="center"
						py={4}
					>
						<Typography variant="body2" color="text.secondary" align="center">
							No active faults detected
						</Typography>
						<Typography variant="body2" color="text.secondary" align="center">
							System monitoring is active
						</Typography>
					</Box>
				) : (
					<List dense>
						{faults.slice(0, 10).map((fault, index) => (
							<Box key={fault.id}>
								<ListItem alignItems="flex-start">
									<ListItemIcon>
										<Avatar 
											sx={{ 
												width: 32, 
												height: 32, 
												bgcolor: getTypeColor(fault.type) 
											}}
										>
											{getTypeIcon(fault.type)}
										</Avatar>
									</ListItemIcon>
									<ListItemText
										primary={
											<Box>
												<Typography variant="subtitle2" component="div">
													{fault.feederName}
												</Typography>
												<Box display="flex" gap={1} mt={0.5}>
													<Chip 
														label={fault.type.replace('_', ' ')} 
														size="small"
														color={fault.type === 'line_break' ? 'error' : 'warning'}
													/>
													<Chip 
														label={`${(fault.confidence * 100).toFixed(0)}%`}
														size="small"
														variant="outlined"
													/>
												</Box>
											</Box>
										}
										secondary={formatTime(fault.timestamp)}
									/>
								</ListItem>
								{index < Math.min(faults.length, 10) - 1 && <Divider />}
							</Box>
						))}
					</List>
				)}
			</Box>
		</Box>
	);
}

