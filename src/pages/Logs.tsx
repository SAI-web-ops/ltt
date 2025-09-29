import {
	Container,
	Paper, 
	Table, 
	TableBody, 
	TableCell, 
	TableContainer, 
	TableHead, 
	TableRow, 
	TextField, 
	Typography,
	Box,
	Card,
	CardContent,
	Chip,
	FormControl,
	InputLabel,
	Select,
	MenuItem,
	TablePagination,
	Stack
} from "@mui/material";
import { useMemo, useState } from "react";
import { useSelector } from "react-redux";
import type { RootState } from "../store";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from "recharts";

export default function Logs() {
	const faults = useSelector((s: RootState) => s.faults.faults);
	const [query, setQuery] = useState("");
	const [typeFilter, setTypeFilter] = useState<string>("all");
	const [statusFilter, setStatusFilter] = useState<string>("all");
	const [page, setPage] = useState(0);
	const [rowsPerPage, setRowsPerPage] = useState(10);

	const filtered = useMemo(() => {
		return faults.filter(f => {
			const matchesQuery = f.feederName.toLowerCase().includes(query.toLowerCase()) ||
							   f.type.toLowerCase().includes(query.toLowerCase());
			const matchesType = typeFilter === "all" || f.type === typeFilter;
			const matchesStatus = statusFilter === "all" || 
								(statusFilter === "isolated" && f.isIsolated) ||
								(statusFilter === "active" && !f.isIsolated);
			return matchesQuery && matchesType && matchesStatus;
		});
	}, [faults, query, typeFilter, statusFilter]);

	const paginatedFaults = useMemo(() => {
		const start = page * rowsPerPage;
		return filtered.slice(start, start + rowsPerPage);
	}, [filtered, page, rowsPerPage]);

	const analytics = useMemo(() => {
		// Faults per day
		const perDay = new Map<string, number>();
		faults.forEach(f => {
			const date = new Date(f.timestamp).toISOString().slice(0, 10);
			perDay.set(date, (perDay.get(date) || 0) + 1);
		});
		const dailyData = Array.from(perDay.entries())
			.map(([date, count]) => ({ date, count }))
			.sort((a, b) => a.date.localeCompare(b.date))
			.slice(-7); // Last 7 days

		// Faults by type
		const byType = new Map<string, number>();
		faults.forEach(f => {
			byType.set(f.type, (byType.get(f.type) || 0) + 1);
		});
		const typeData = Array.from(byType.entries()).map(([type, count]) => ({ 
			type: type.replace('_', ' '), 
			count,
			color: type === 'line_break' ? '#d32f2f' : type === 'earth_fault' ? '#f57c00' : '#1976d2'
		}));

		// Stats
		const totalFaults = faults.length;
		const activeFaults = faults.filter(f => !f.isIsolated).length;
		const avgConfidence = faults.reduce((acc, f) => acc + f.confidence, 0) / totalFaults;
		const avgResponseTime = 2.3; // Mock response time

		return { dailyData, typeData, totalFaults, activeFaults, avgConfidence, avgResponseTime };
	}, [faults]);

	return (
		<Container maxWidth="xl" sx={{ py: 2 }}>
			{/* Header */}
			<Typography variant="h4" fontWeight="bold" gutterBottom>
				📊 Historical Fault Logs & Analytics
			</Typography>
			<Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
				Comprehensive analysis of fault detection patterns and system performance
			</Typography>

			{/* Analytics Cards */}
			<Box display="flex" gap={3} mb={3} flexWrap="wrap">
				<Card sx={{ flex: 1, minWidth: 200 }}>
					<CardContent>
						<Typography variant="overline" color="text.secondary">Total Faults</Typography>
						<Typography variant="h4" color="primary">{analytics.totalFaults}</Typography>
						<Typography variant="body2" color="text.secondary">Last 30 days</Typography>
					</CardContent>
				</Card>
				<Card sx={{ flex: 1, minWidth: 200 }}>
					<CardContent>
						<Typography variant="overline" color="text.secondary">Active Faults</Typography>
						<Typography variant="h4" color="error">{analytics.activeFaults}</Typography>
						<Typography variant="body2" color="text.secondary">Requiring attention</Typography>
					</CardContent>
				</Card>
				<Card sx={{ flex: 1, minWidth: 200 }}>
					<CardContent>
						<Typography variant="overline" color="text.secondary">Avg Confidence</Typography>
						<Typography variant="h4" color="success">{(analytics.avgConfidence * 100).toFixed(1)}%</Typography>
						<Typography variant="body2" color="text.secondary">Detection accuracy</Typography>
					</CardContent>
				</Card>
				<Card sx={{ flex: 1, minWidth: 200 }}>
					<CardContent>
						<Typography variant="overline" color="text.secondary">Response Time</Typography>
						<Typography variant="h4" color="info">{analytics.avgResponseTime}s</Typography>
						<Typography variant="body2" color="text.secondary">Average isolation</Typography>
					</CardContent>
				</Card>
			</Box>

			{/* Charts */}
			<Box display="flex" gap={3} mb={3} flexDirection={{ xs: 'column', md: 'row' }}>
				<Box flex={2}>
					<Paper sx={{ p: 3 }}>
						<Typography variant="h6" gutterBottom>Daily Fault Trends (Last 7 Days)</Typography>
						<ResponsiveContainer width="100%" height={300}>
							<BarChart data={analytics.dailyData}>
								<XAxis dataKey="date" />
								<YAxis />
								<Tooltip />
								<Bar dataKey="count" fill="#1976d2" />
							</BarChart>
						</ResponsiveContainer>
					</Paper>
				</Box>
				<Box flex={1}>
					<Paper sx={{ p: 3 }}>
						<Typography variant="h6" gutterBottom>Fault Types Distribution</Typography>
						<ResponsiveContainer width="100%" height={300}>
							<PieChart>
								<Pie
									data={analytics.typeData}
									cx="50%"
									cy="50%"
									outerRadius={80}
									dataKey="count"
									label={({ type, count }) => `${type}: ${count}`}
								>
									{analytics.typeData.map((entry, index) => (
										<Cell key={`cell-${index}`} fill={entry.color} />
									))}
								</Pie>
								<Tooltip />
								<Legend />
							</PieChart>
						</ResponsiveContainer>
					</Paper>
				</Box>
			</Box>

			{/* Filters and Table */}
			<Paper sx={{ p: 3 }}>
				<Typography variant="h6" gutterBottom>Fault History</Typography>
				
				<Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ mb: 3 }}>
					<TextField 
						label="Search faults..." 
						value={query} 
						onChange={e => setQuery(e.target.value)}
						sx={{ minWidth: 200 }}
					/>
					<FormControl sx={{ minWidth: 150 }}>
						<InputLabel>Fault Type</InputLabel>
						<Select
							value={typeFilter}
							onChange={e => setTypeFilter(e.target.value)}
							label="Fault Type"
						>
							<MenuItem value="all">All Types</MenuItem>
							<MenuItem value="line_break">Line Break</MenuItem>
							<MenuItem value="earth_fault">Earth Fault</MenuItem>
							<MenuItem value="unknown">Unknown</MenuItem>
						</Select>
					</FormControl>
					<FormControl sx={{ minWidth: 150 }}>
						<InputLabel>Status</InputLabel>
						<Select
							value={statusFilter}
							onChange={e => setStatusFilter(e.target.value)}
							label="Status"
						>
							<MenuItem value="all">All Status</MenuItem>
							<MenuItem value="active">Active</MenuItem>
							<MenuItem value="isolated">Isolated</MenuItem>
						</Select>
					</FormControl>
				</Stack>

				<TableContainer>
					<Table>
						<TableHead>
							<TableRow>
								<TableCell>Feeder</TableCell>
								<TableCell>Type</TableCell>
								<TableCell>Confidence</TableCell>
								<TableCell>Status</TableCell>
								<TableCell>Time</TableCell>
							</TableRow>
						</TableHead>
						<TableBody>
							{paginatedFaults.map(fault => (
								<TableRow key={fault.id} hover>
									<TableCell>{fault.feederName}</TableCell>
									<TableCell>
										<Chip 
											label={fault.type.replace('_', ' ')} 
											size="small"
											color={fault.type === 'line_break' ? 'error' : 'warning'}
										/>
									</TableCell>
									<TableCell>
										<Chip 
											label={`${(fault.confidence * 100).toFixed(1)}%`}
											size="small"
											color={fault.confidence >= 0.8 ? 'success' : fault.confidence >= 0.6 ? 'warning' : 'error'}
										/>
									</TableCell>
									<TableCell>
										<Chip 
											label={fault.isIsolated ? 'Isolated' : 'Active'}
											size="small"
											color={fault.isIsolated ? 'default' : 'error'}
										/>
									</TableCell>
									<TableCell>{new Date(fault.timestamp).toLocaleString()}</TableCell>
								</TableRow>
							))}
						</TableBody>
					</Table>
				</TableContainer>

				<TablePagination
					component="div"
					count={filtered.length}
					page={page}
					onPageChange={(_, newPage) => setPage(newPage)}
					rowsPerPage={rowsPerPage}
					onRowsPerPageChange={(e) => {
						setRowsPerPage(parseInt(e.target.value, 10));
						setPage(0);
					}}
					rowsPerPageOptions={[5, 10, 25]}
				/>
			</Paper>
		</Container>
	);
}

