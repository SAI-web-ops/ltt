import { Navigate, Route, Routes } from "react-router-dom";
import Login from "./pages/Login";
import { Box, Typography } from "@mui/material";

// Simple test components
const TestDashboard = () => (
	<Box p={4}>
		<Typography variant="h4">Dashboard Test</Typography>
		<Typography>Dashboard is working!</Typography>
	</Box>
);

export default function AppRoutes() {
	return (
		<Routes>
			<Route path="/" element={<Navigate to="/login" replace />} />
			<Route path="/login" element={<Login />} />
			<Route path="/dashboard" element={<TestDashboard />} />
			<Route path="*" element={<Navigate to="/login" replace />} />
		</Routes>
	);
}

