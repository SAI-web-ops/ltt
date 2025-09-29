import { 
	Button, 
	Dialog, 
	DialogActions, 
	DialogContent, 
	DialogTitle, 
	Typography,
	Card,
	CardContent,
	Box,
	Chip,
	LinearProgress,
	Alert
} from "@mui/material";
import { 
	LocationOn as LocationIcon,
	Schedule as TimeIcon,
	Warning as WarningIcon,
	Assessment as AssessmentIcon
} from "@mui/icons-material";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../store";
import { selectFault, updateFeederStatus } from "../store/slices/faultsSlice";

export default function FaultDetailsModal() {
	const dispatch = useDispatch();
	const { selectedFault } = useSelector((s: RootState) => s.faults);
	const fault = selectedFault;
	const feeders = [{ id: 1, name: 'Feeder 1', voltage: 11000, status: 'normal' }]; // Mock data with status
	const feeder = fault ? feeders.find((f: any) => f.id === fault.feederId) : null;
	const open = Boolean(fault);

	const onClose = () => dispatch(selectFault(undefined));

	const toggleIsolation = () => {
		if (!fault || !feeder) return;
		const newStatus = feeder.status === 'isolated' ? "normal" : "isolated";
		feeder.status = newStatus;
		dispatch(updateFeederStatus({ feederId: fault.feederId, status: newStatus }));
		onClose();
	};

	if (!fault) return null;

	const confidenceColor = fault.confidence >= 0.8 ? 'success' : fault.confidence >= 0.6 ? 'warning' : 'error';
	const timeAgo = () => {
		const diff = Date.now() - new Date(fault.timestamp).getTime();
		const minutes = Math.floor(diff / 60000);
		if (minutes < 1) return 'Just now';
		if (minutes < 60) return `${minutes} minutes ago`;
		return `${Math.floor(minutes / 60)} hours ago`;
	};

	return (
		<Dialog open={open} onClose={onClose} fullWidth maxWidth="md">
			<DialogTitle>
				<Box display="flex" alignItems="center" gap={2}>
					<WarningIcon color="error" />
					<Box>
						<Typography variant="h6">Fault Detection Details</Typography>
						<Typography variant="body2" color="text.secondary">
							{fault.feederName} • {timeAgo()}
						</Typography>
					</Box>
				</Box>
			</DialogTitle>
			
			<DialogContent>
				<Box display="flex" flexDirection="column" gap={2}>
					<Box display="flex" gap={2} flexDirection={{ xs: 'column', md: 'row' }}>
						{/* Basic Information */}
						<Card variant="outlined" sx={{ flex: 1 }}>
							<CardContent>
								<Typography variant="h6" gutterBottom>
									Basic Information
								</Typography>
								
								<Box display="flex" alignItems="center" gap={1} mb={2}>
									<TimeIcon color="action" />
									<Box>
										<Typography variant="body2" color="text.secondary">
											Detection Time
										</Typography>
										<Typography variant="body1">
											{new Date(fault.timestamp).toLocaleString()}
										</Typography>
									</Box>
								</Box>

								<Box display="flex" alignItems="center" gap={1} mb={2}>
									<LocationIcon color="action" />
									<Box>
										<Typography variant="body2" color="text.secondary">
											Location
										</Typography>
										<Typography variant="body1">
											{fault.location.lat.toFixed(4)}°N, {fault.location.lng.toFixed(4)}°E
										</Typography>
									</Box>
								</Box>

								<Box mb={2}>
									<Typography variant="body2" color="text.secondary" gutterBottom>
										Fault Type
									</Typography>
									<Chip 
										label={fault.type.replace('_', ' ')} 
										color={fault.type === 'line_break' ? 'error' : 'warning'}
									/>
								</Box>
							</CardContent>
						</Card>

						{/* Detection Metrics */}
						<Card variant="outlined" sx={{ flex: 1 }}>
							<CardContent>
								<Typography variant="h6" gutterBottom>
									Detection Metrics
								</Typography>
								
								<Box mb={3}>
									<Box display="flex" alignItems="center" gap={1} mb={1}>
										<AssessmentIcon color="action" />
										<Typography variant="body2" color="text.secondary">
											Confidence Level
										</Typography>
									</Box>
									<LinearProgress 
										variant="determinate" 
										value={fault.confidence * 100}
										color={confidenceColor}
										sx={{ height: 8, borderRadius: 4 }}
									/>
									<Typography variant="h6" color={`${confidenceColor}.main`} mt={1}>
										{(fault.confidence * 100).toFixed(1)}%
									</Typography>
								</Box>

								<Box>
									<Typography variant="body2" color="text.secondary" gutterBottom>
										Current Status
									</Typography>
									<Chip 
										label={feeder?.status === 'isolated' ? 'Line Isolated' : 'Active'}
										color={feeder?.status === 'isolated' ? 'error' : 'success'}
										variant="filled"
									/>
								</Box>
							</CardContent>
						</Card>
					</Box>

					{/* Action Required */}
					<Box>
						{feeder?.status !== 'isolated' && (
							<Alert severity="warning">
								<Typography variant="subtitle2" gutterBottom>
									Action Required
								</Typography>
								<Typography variant="body2">
									This fault has been detected with {(fault.confidence * 100).toFixed(0)}% confidence. 
									Consider isolating the line to prevent further damage and ensure safety.
								</Typography>
							</Alert>
						)}
						{feeder?.status === 'isolated' && (
							<Alert severity="info">
								<Typography variant="subtitle2" gutterBottom>
									Line Status
								</Typography>
								<Typography variant="body2">
									This line has been isolated. The fault can be investigated and repairs can be scheduled.
								</Typography>
							</Alert>
						)}
					</Box>
				</Box>
			</DialogContent>
			
			<DialogActions sx={{ p: 2 }}>
				<Button onClick={onClose}>
					Close
				</Button>
				<Button 
					variant="contained" 
					color={feeder?.status === 'isolated' ? 'success' : 'error'}
					onClick={toggleIsolation}
				>
					{feeder?.status === 'isolated' ? 'Restore Line' : 'Isolate Line'}
				</Button>
			</DialogActions>
		</Dialog>
	);
}

