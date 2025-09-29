import { Box, Container, Paper, Typography, IconButton, Chip } from "@mui/material";
import { Refresh as RefreshIcon, Timeline as TimelineIcon } from "@mui/icons-material";
import { useEffect, useState } from "react";
import SummaryCards from "../components/SummaryCards";
import LiveAlerts from "../components/LiveAlerts";
import MapView from "../components/MapView";
import FaultDetailsModal from "../components/FaultDetailsModal";

export default function Dashboard() {
	const [lastUpdated, setLastUpdated] = useState(new Date());

	const handleRefresh = () => {
		setLastUpdated(new Date());
		// Trigger data refresh if needed
	};

	useEffect(() => {
		// Update timestamp every minute
		const interval = setInterval(() => {
			setLastUpdated(new Date());
		}, 60000);
		
		return () => clearInterval(interval);
	}, []);

	return (
		<Container maxWidth="xl" sx={{ py: 2 }}>
			{/* Header */}
			<Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
				<Box>
					<Typography variant="h4" component="h1" gutterBottom>
						FaultGuard AI Dashboard
					</Typography>
					<Box display="flex" alignItems="center" gap={2}>
						<Chip
							icon={<TimelineIcon />}
							label="Real-time Monitoring Active"
							color="success"
							size="small"
						/>
						<Typography variant="body2" color="text.secondary">
							Last updated: {lastUpdated.toLocaleTimeString()}
						</Typography>
					</Box>
				</Box>
				<IconButton 
					onClick={handleRefresh}
					size="large"
					title="Refresh Data"
				>
					<RefreshIcon />
				</IconButton>
			</Box>

			<Box display="flex" flexDirection="column" gap={3}>
				{/* Summary Statistics */}
				<Box>
					<SummaryCards />
				</Box>
				
				{/* Main Content Area */}
				<Box display="flex" gap={3} flexDirection={{ xs: 'column', lg: 'row' }}>
					{/* Main Map View */}
					<Box flex={2}>
						<Paper elevation={2} sx={{ p: 2, height: 520 }}>
							<Typography variant="h6" gutterBottom>
								Geographical Network Status
							</Typography>
							<MapView />
						</Paper>
					</Box>
					
					{/* Live Alerts Sidebar */}
					<Box flex={1}>
						<Paper elevation={2} sx={{ p: 2, height: 520 }}>
							<LiveAlerts />
						</Paper>
					</Box>
				</Box>
			</Box>
			
			<FaultDetailsModal />
		</Container>
	);
}

