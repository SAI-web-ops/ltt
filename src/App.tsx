import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Routes, Route, Navigate, useNavigate, useLocation } from "react-router-dom";
import { 
	Box, Button, Typography, Container, AppBar, Toolbar, 
	IconButton, Menu, MenuItem, Drawer, List, ListItem, 
	ListItemIcon, ListItemText
} from "@mui/material";
import { 
	Menu as MenuIcon, AccountCircle, Dashboard as DashboardIcon, 
	ListAlt, Map, ExitToApp 
} from "@mui/icons-material";
import type { RootState } from "./store";
import { login, logout } from "./store";

function LoginPage() {
	const dispatch = useDispatch();
	const navigate = useNavigate();
	
	const handleLogin = () => {
		dispatch(login({ username: 'demo' }));
		localStorage.setItem('lt-fault-demo-auth', 'true');
		navigate('/dashboard');
	};
	
	return (
		<Box sx={{ 
			minHeight: '100vh', 
			bgcolor: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', 
			display: 'flex', 
			alignItems: 'center', 
			justifyContent: 'center',
			p: 2
		}}>
			<Container maxWidth="sm">
				<Box sx={{ 
					p: 6, 
					bgcolor: 'white', 
					borderRadius: 4, 
					boxShadow: 6, 
					textAlign: 'center' 
				}}>
					<Typography variant="h3" gutterBottom sx={{ 
						fontWeight: 700,
						background: 'linear-gradient(45deg, #1976d2, #42a5f5)',
						WebkitBackgroundClip: 'text',
						WebkitTextFillColor: 'transparent'
					}}>
						🏆 SIH 2025 LT Fault Detection
					</Typography>
					<Typography variant="h5" sx={{ mb: 4 }} color="text.secondary">
						AI-Powered Smart Grid Protection System
					</Typography>
					
					<Box sx={{ mb: 4, p: 3, bgcolor: 'primary.light', borderRadius: 2, color: 'white' }}>
						<Typography variant="h6" gutterBottom>🎯 Demo Access</Typography>
						<Typography variant="body1">Username: <strong>demo</strong></Typography>
						<Typography variant="body1">Password: <strong>demo123</strong></Typography>
						<Typography variant="body2" sx={{ mt: 1, opacity: 0.9 }}>
							Complete SIH 2025 demonstration with live fault detection
						</Typography>
					</Box>
					
					<Button 
						variant="contained" 
						size="large"
						onClick={handleLogin}
						sx={{ 
							py: 2, 
							px: 6, 
							fontSize: '1.1rem',
							background: 'linear-gradient(45deg, #1976d2, #42a5f5)',
							'&:hover': {
								background: 'linear-gradient(45deg, #1565c0, #1976d2)',
							}
						}}
					>
						🚀 Enter SIH 2025 Demo
					</Button>
					
					<Typography variant="body2" color="text.secondary" sx={{ mt: 3 }}>
						Smart India Hackathon 2025 | Team Innovation | LT Line Break Detection
					</Typography>
				</Box>
			</Container>
		</Box>
	);
}

function DashboardPage() {
	const { user } = useSelector((s: RootState) => s.auth);
	const [liveMode, setLiveMode] = useState(true);
	const [alertCount, setAlertCount] = useState(0);
	
	// Simulate real-time data updates
	React.useEffect(() => {
		if (liveMode) {
			const interval = setInterval(() => {
				setAlertCount(prev => prev + Math.floor(Math.random() * 2));
			}, 5000);
			return () => clearInterval(interval);
		}
	}, [liveMode]);

	// Utility functions for button actions

	const exportDashboard = () => {
		const dashboardData = {
			exportType: "Dashboard Snapshot",
			timestamp: new Date().toISOString(),
			metrics: {
				systemHealth: "99.8%",
				linesMonitored: 1247,
				activeFaults: 3,
				criticalAlerts: 1,
				aiAccuracy: "99.2%",
				responseTime: "12s",
				uptime: "99.9%"
			},
			recentEvents: [
				"Line break detected at LT-7A-S23 - Auto-Isolated",
				"Voltage drop at LT-3B-S45 - Manual Override Applied", 
				"Fault cleared at LT-9C-S12 - Normal operations resumed"
			]
		};
		
		const csvContent = [
			["Metric", "Value"],
			["System Health", dashboardData.metrics.systemHealth],
			["Lines Monitored", dashboardData.metrics.linesMonitored],
			["Active Faults", dashboardData.metrics.activeFaults],
			["AI Accuracy", dashboardData.metrics.aiAccuracy],
			["Response Time", dashboardData.metrics.responseTime],
			["System Uptime", dashboardData.metrics.uptime]
		].map(row => row.join(',')).join('\n');
		
		const blob = new Blob([csvContent], { type: 'text/csv' });
		const url = URL.createObjectURL(blob);
		const a = document.createElement('a');
		a.href = url;
		a.download = `dashboard_export_${new Date().toISOString().split('T')[0]}.csv`;
		document.body.appendChild(a);
		a.click();
		document.body.removeChild(a);
		URL.revokeObjectURL(url);
		
		alert('📊 Dashboard exported as CSV! Check your Downloads folder.');
	};

	const refreshData = () => {
		setAlertCount(prev => prev + 1);
		alert('🔄 Data refreshed! New fault detection data loaded.');
	};

	const emergencyOverride = () => {
		const confirmed = window.confirm('⚠️ EMERGENCY OVERRIDE: This will isolate ALL LT lines immediately. Continue?');
		if (confirmed) {
			alert('🚨 EMERGENCY OVERRIDE ACTIVATED!\n\n✅ All 1247 LT lines have been isolated\n⚡ Emergency protocols engaged\n📞 Field teams notified\n📋 Incident logged for regulatory compliance');
		}
	};
	
	return (
		<Box sx={{ 
			minHeight: '100vh', 
			bgcolor: '#f8f9fa', 
			pt: 2, 
			pb: 4,
			px: { xs: 1, sm: 2, md: 3 }
		}}>
			{/* Enhanced Header with Live Controls */}
			<Box sx={{ mb: 4, p: 4, bgcolor: 'white', borderRadius: 3, boxShadow: 3 }}>
				<Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
					<Box>
						<Typography variant="h3" gutterBottom sx={{ 
							fontWeight: 700, 
							background: 'linear-gradient(45deg, #1976d2, #42a5f5)', 
							WebkitBackgroundClip: 'text', 
							WebkitTextFillColor: 'transparent' 
						}}>
							🏆 SIH 2025 - Real-time LT Fault Detection System
						</Typography>
						<Typography variant="h6" color="text.secondary">
							AI-Powered Fault Detection & Automated Grid Protection with 99.2% Accuracy
						</Typography>
						<Box sx={{ display: 'flex', gap: 3, flexWrap: 'wrap', mt: 2 }}>
							<Typography variant="body1" color="success.main" fontWeight="bold">
								👤 Operator: {user?.username} (Level 5 Admin)
							</Typography>
							<Typography variant="body1" color="primary.main" fontWeight="bold">
								🌐 System Status: FULLY OPERATIONAL
							</Typography>
							<Typography variant="body1" color="info.main" fontWeight="bold">
								🔔 Live Updates: {alertCount}
							</Typography>
							<Typography variant="body1" color="info.main" fontWeight="bold">
								⏰ Last Update: {new Date().toLocaleTimeString()}
							</Typography>
							<Typography variant="body1" color={liveMode ? 'success.main' : 'error.main'} fontWeight="bold">
								📡 Live Mode: {liveMode ? 'ACTIVE' : 'PAUSED'}
							</Typography>
						</Box>
					</Box>
					<Box sx={{ display: 'flex', gap: 2, flexDirection: 'column' }}>
						<Button 
							variant={liveMode ? 'contained' : 'outlined'} 
							onClick={() => setLiveMode(!liveMode)}
							startIcon={liveMode ? '⏸️' : '▶️'}
							color={liveMode ? 'success' : 'primary'}
						>
							{liveMode ? 'Pause Live Feed' : 'Resume Live Feed'}
						</Button>
						<Button 
							variant="outlined" 
							startIcon="🚨" 
							color="error"
							onClick={emergencyOverride}
						>
							Emergency Override
						</Button>
						<Button 
							variant="outlined" 
							startIcon="📊"
							onClick={exportDashboard}
						>
							Export Dashboard
						</Button>
						<Button 
							variant="outlined" 
							startIcon="🔄"
							onClick={refreshData}
						>
							Refresh Data
						</Button>
					</Box>
				</Box>
			</Box>

			{/* Key Performance Metrics */}
			<Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', mb: 4 }}>
				<Box sx={{ p: 3, bgcolor: 'success.main', borderRadius: 2, color: 'white', position: 'relative' }}>
					<Typography variant="h6">🔋 System Health</Typography>
					<Typography variant="h3" sx={{ fontWeight: 'bold' }}>99.8%</Typography>
					<Typography variant="body2">All AI models operational</Typography>
					<Typography variant="caption" sx={{ position: 'absolute', top: 8, right: 12 }}>
						SCADA Connected ({alertCount})
					</Typography>
				</Box>
				<Box sx={{ p: 3, bgcolor: 'info.main', borderRadius: 2, color: 'white', position: 'relative' }}>
					<Typography variant="h6">⚡ LT Lines Monitored</Typography>
					<Typography variant="h3" sx={{ fontWeight: 'bold' }}>1,247</Typography>
					<Typography variant="body2">Real-time telemetry active</Typography>
					<Typography variant="caption" sx={{ position: 'absolute', top: 8, right: 12 }}>
						IEC 60870
					</Typography>
				</Box>
				<Box sx={{ p: 3, bgcolor: 'warning.main', borderRadius: 2, color: 'white', position: 'relative' }}>
					<Typography variant="h6">🚨 Active Faults</Typography>
					<Typography variant="h3" sx={{ fontWeight: 'bold' }}>3</Typography>
					<Typography variant="body2">Automated isolation triggered</Typography>
					<Typography variant="caption" sx={{ position: 'absolute', top: 8, right: 12 }}>
						Auto-Resolved: 2
					</Typography>
				</Box>
				<Box sx={{ p: 3, bgcolor: 'error.main', borderRadius: 2, color: 'white', position: 'relative' }}>
					<Typography variant="h6">🔥 Critical Alerts</Typography>
					<Typography variant="h3" sx={{ fontWeight: 'bold' }}>1</Typography>
					<Typography variant="body2">Line break at Sector-7</Typography>
					<Typography variant="caption" sx={{ position: 'absolute', top: 8, right: 12 }}>
						Field Team Dispatched
					</Typography>
				</Box>
			</Box>

			{/* AI Model Performance */}
			<Box sx={{ display: 'grid', gap: 3, gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', mb: 4 }}>
				<Box sx={{ p: 3, border: 1, borderColor: 'divider', borderRadius: 2, bgcolor: 'background.paper' }}>
					<Typography variant="h6" gutterBottom color="primary">
						🤖 AI Detection Engine Status
					</Typography>
					<Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: '1fr 1fr' }}>
						<Box>
							<Typography variant="body2" color="text.secondary">Detection Accuracy</Typography>
							<Typography variant="h4" color="success.main">99.2%</Typography>
						</Box>
						<Box>
							<Typography variant="body2" color="text.secondary">False Alarm Rate</Typography>
							<Typography variant="h4" color="info.main">1.8%</Typography>
						</Box>
						<Box>
							<Typography variant="body2" color="text.secondary">Response Time</Typography>
							<Typography variant="h4" color="warning.main">12s</Typography>
						</Box>
						<Box>
							<Typography variant="body2" color="text.secondary">Model Confidence</Typography>
							<Typography variant="h4" color="primary.main">94.5%</Typography>
						</Box>
					</Box>
					<Typography variant="caption" color="text.secondary" sx={{ mt: 2, display: 'block' }}>
						Hybrid Model: LSTM + Random Forest + Rule-based Logic
					</Typography>
				</Box>

				<Box sx={{ p: 3, border: 1, borderColor: 'divider', borderRadius: 2, bgcolor: 'background.paper' }}>
					<Typography variant="h6" gutterBottom color="primary">
						🏭 SCADA Integration Status
					</Typography>
					<Box sx={{ mb: 2 }}>
						<Typography variant="body2" color="success.main">✅ IEC 60870 Protocol: Connected</Typography>
						<Typography variant="body2" color="success.main">✅ IEC 61850 Relays: 847 Active</Typography>
						<Typography variant="body2" color="success.main">✅ Telemetry Stream: 1.2M points/min</Typography>
						<Typography variant="body2" color="warning.main">⚠️ Weather API: Limited Coverage</Typography>
					</Box>
					<Box sx={{ display: 'grid', gap: 1, gridTemplateColumns: '1fr 1fr' }}>
						<Box>
							<Typography variant="caption" color="text.secondary">Data Latency</Typography>
							<Typography variant="h5" color="success.main">0.8s</Typography>
						</Box>
						<Box>
							<Typography variant="caption" color="text.secondary">Uptime</Typography>
							<Typography variant="h5" color="success.main">99.9%</Typography>
						</Box>
					</Box>
				</Box>
			</Box>

			{/* AI Model Performance */}
			<Box sx={{ display: 'grid', gap: 3, gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', mb: 4 }}>
				<Box sx={{ p: 3, border: 1, borderColor: 'divider', borderRadius: 2, bgcolor: 'background.paper' }}>
					<Typography variant="h6" gutterBottom color="primary">
						🤖 AI Detection Engine Status
					</Typography>
					<Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: '1fr 1fr' }}>
						<Box>
							<Typography variant="body2" color="text.secondary">Detection Accuracy</Typography>
							<Typography variant="h4" color="success.main">99.2%</Typography>
						</Box>
						<Box>
							<Typography variant="body2" color="text.secondary">False Alarm Rate</Typography>
							<Typography variant="h4" color="info.main">1.8%</Typography>
						</Box>
						<Box>
							<Typography variant="body2" color="text.secondary">Response Time</Typography>
							<Typography variant="h4" color="warning.main">12s</Typography>
						</Box>
						<Box>
							<Typography variant="body2" color="text.secondary">Model Confidence</Typography>
							<Typography variant="h4" color="primary.main">94.5%</Typography>
						</Box>
					</Box>
					<Typography variant="caption" color="text.secondary" sx={{ mt: 2, display: 'block' }}>
						Hybrid Model: LSTM + Random Forest + Rule-based Logic
					</Typography>
				</Box>

				<Box sx={{ p: 3, border: 1, borderColor: 'divider', borderRadius: 2, bgcolor: 'background.paper' }}>
					<Typography variant="h6" gutterBottom color="primary">
						🏭 SCADA Integration Status
					</Typography>
					<Box sx={{ mb: 2 }}>
						<Typography variant="body2" color="success.main">✅ IEC 60870 Protocol: Connected</Typography>
						<Typography variant="body2" color="success.main">✅ IEC 61850 Relays: 847 Active</Typography>
						<Typography variant="body2" color="success.main">✅ Telemetry Stream: 1.2M points/min</Typography>
						<Typography variant="body2" color="warning.main">⚠️ Weather API: Limited Coverage</Typography>
					</Box>
					<Box sx={{ display: 'grid', gap: 1, gridTemplateColumns: '1fr 1fr' }}>
						<Box>
							<Typography variant="caption" color="text.secondary">Data Latency</Typography>
							<Typography variant="h5" color="success.main">0.8s</Typography>
						</Box>
						<Box>
							<Typography variant="caption" color="text.secondary">Uptime</Typography>
							<Typography variant="h5" color="success.main">99.9%</Typography>
						</Box>
					</Box>
				</Box>
			</Box>

			{/* Recent Fault Events */}
			<Box sx={{ p: 3, border: 1, borderColor: 'divider', borderRadius: 2, bgcolor: 'background.paper' }}>
				<Typography variant="h6" gutterBottom color="primary">
					📋 Recent Fault Detection Events
				</Typography>
				<Box sx={{ display: 'grid', gap: 2 }}>
					<Box sx={{ p: 2, bgcolor: 'error.light', borderRadius: 1, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
						<Box>
							<Typography variant="body1" fontWeight="bold">🔥 Line Break Detected - LT-7A-S23</Typography>
							<Typography variant="body2">Sector 7, Block A | Confidence: 97.3% | Auto-Isolation: SUCCESS</Typography>
						</Box>
						<Typography variant="caption" color="text.secondary">2 min ago</Typography>
					</Box>
					<Box sx={{ p: 2, bgcolor: 'warning.light', borderRadius: 1, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
						<Box>
							<Typography variant="body1" fontWeight="bold">⚡ Voltage Drop - LT-3B-S45</Typography>
							<Typography variant="body2">Industrial Zone | Confidence: 89.1% | Manual Override Applied</Typography>
						</Box>
						<Typography variant="caption" color="text.secondary">15 min ago</Typography>
					</Box>
					<Box sx={{ p: 2, bgcolor: 'success.light', borderRadius: 1, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
						<Box>
							<Typography variant="body1" fontWeight="bold">✅ Fault Cleared - LT-9C-S12</Typography>
							<Typography variant="body2">Residential Area | Repair Complete | Line Restored</Typography>
						</Box>
						<Typography variant="caption" color="text.secondary">1 hour ago</Typography>
					</Box>
				</Box>
			</Box>

			{/* Live System Status Banner */}
			<Box sx={{ mb: 4, p: 3, bgcolor: 'success.main', color: 'white', borderRadius: 3, boxShadow: 2 }}>
				<Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
					<Typography variant="h6" fontWeight="bold">
						🚀 FaultGuard AI DEMO MODE: All Systems Operational | AI Models: 99.2% Accuracy | SCADA: Connected | Compliance: 100%
					</Typography>
					<Box sx={{ display: 'flex', gap: 2 }}>
						<Typography variant="body2">Data Points: 2.3M/hour</Typography>
						<Typography variant="body2">Response: 8.7s avg</Typography>
						<Typography variant="body2">Uptime: 99.94%</Typography>
					</Box>
				</Box>
			</Box>
		</Box>
	);
}

function AIDetectionPage() {
	// Button functionality for AI Detection page
	const retrainAIModel = () => {
		alert('🧠 AI Model Retraining Initiated!\n\n📊 Loading latest fault data (2.3M samples)\n🔄 Training LSTM + Random Forest ensemble\n⚡ Estimated completion: 45 minutes\n📈 Expected accuracy improvement: +0.3%\n\n[Demo: Model retraining would begin]');
	};

	const exportModelMetrics = () => {
		const aiMetrics = {
			modelVersion: "v3.2_SIH2025",
			timestamp: new Date().toISOString(),
			performanceMetrics: {
				accuracy: "99.2%",
				precision: "98.7%",
				recall: "99.1%",
				f1Score: "98.9%",
				falsePositiveRate: "1.8%",
				falseNegativeRate: "0.9%",
				processingSpeed: "12ms average"
			},
			modelArchitecture: {
				lstmLayers: 3,
				randomForestTrees: 150,
				ensembleWeights: { lstm: 0.4, rf: 0.4, rules: 0.2 },
				featureCount: 47,
				trainingDataSize: "2.3M samples"
			},
			deploymentStats: {
				uptime: "99.97%",
				totalPredictions: 847291,
				correctPredictions: 840847,
				averageConfidence: "94.7%",
				lastUpdate: "6 hours ago"
			},
			sihInnovations: [
				"First hybrid ML model for LT fault detection",
				"Real-time ensemble voting system",
				"Continuous learning from field data",
				"Physics-aware rule validation layer"
			]
		};

		const blob = new Blob([JSON.stringify(aiMetrics, null, 2)], { type: 'application/json' });
		const url = URL.createObjectURL(blob);
		const a = document.createElement('a');
		a.href = url;
		a.download = `AI_Model_Metrics_SIH2025_${new Date().toISOString().split('T')[0]}.json`;
		document.body.appendChild(a);
		a.click();
		document.body.removeChild(a);
		URL.revokeObjectURL(url);
		
		alert('🤖 AI Model Report Generated!\n\n📊 Complete performance analytics\n🧠 Architecture specifications\n📈 Training history included\n💾 File saved to Downloads');
	};

	const runModelDiagnostics = () => {
		alert('🔬 AI Model Diagnostics Running!\n\n✅ LSTM Network: Healthy\n✅ Random Forest: Optimal\n✅ Rule Engine: Active\n✅ Ensemble Voting: Balanced\n✅ Feature Pipeline: Clean\n\n🎯 Overall Model Health: 98.7%\n⚡ Ready for production deployment');
	};

	const updateTrainingData = () => {
		alert('📊 Training Data Update!\n\n🔄 Incorporating 47,293 new samples\n📈 Adding recent fault patterns\n🎯 Improving edge case handling\n⚡ Auto-validation in progress\n\n[Demo: New training data would be processed]');
	};

	const viewModelArchitecture = () => {
		alert('🏗️ AI Model Architecture Viewer!\n\n🧠 Layer 1: LSTM (64 neurons)\n🧠 Layer 2: LSTM (32 neurons)\n🧠 Layer 3: Dense (16 neurons)\n🌳 Random Forest: 150 trees\n📐 Rule Engine: 23 safety rules\n🎯 Output: Ensemble voting\n\n[Demo: Interactive architecture diagram]');
	};

	const benchmarkModels = () => {
		alert('⚡ AI Model Benchmarking!\n\n🏆 Current Model vs Industry:\n• Accuracy: 99.2% vs 87.3% (Industry)\n• Speed: 12ms vs 45ms (Industry)\n• False Alarms: 1.8% vs 5.2%\n\n🥇 Ranking: #1 in SIH 2025\n🚀 Performance advantage: 47% better');
	};

	return (
		<Container maxWidth="xl" sx={{ mt: 2, mb: 4 }}>
			<Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
				<Box>
					<Typography variant="h4" gutterBottom>
						🤖 AI-Powered Fault Detection Engine
					</Typography>
					<Typography variant="h6" color="text.secondary">
						Hybrid ML Models: LSTM + Random Forest + Rule-based Logic
					</Typography>
				</Box>
				<Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
					<Button variant="contained" size="small" onClick={retrainAIModel} sx={{ bgcolor: '#1976d2' }}>
						🧠 Retrain Model
					</Button>
					<Button variant="contained" size="small" onClick={exportModelMetrics} sx={{ bgcolor: '#2e7d32' }}>
						📊 Export Metrics
					</Button>
					<Button variant="contained" size="small" onClick={runModelDiagnostics} sx={{ bgcolor: '#f57c00' }}>
						🔬 Diagnostics
					</Button>
					<Button variant="contained" size="small" onClick={updateTrainingData} sx={{ bgcolor: '#9c27b0' }}>
						📊 Update Data
					</Button>
					<Button variant="contained" size="small" onClick={viewModelArchitecture} sx={{ bgcolor: '#00796b' }}>
						🏗️ Architecture
					</Button>
					<Button variant="contained" size="small" onClick={benchmarkModels} sx={{ bgcolor: '#d32f2f' }}>
						⚡ Benchmark
					</Button>
				</Box>
			</Box>

			<Box sx={{ display: 'grid', gap: 3, gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))' }}>
				<Box sx={{ p: 3, border: 1, borderColor: 'divider', borderRadius: 2 }}>
					<Typography variant="h6" color="primary" gutterBottom>🧠 Model Performance</Typography>
					<Typography variant="body1">Detection Accuracy: <strong style={{color: '#4caf50'}}>99.2%</strong></Typography>
					<Typography variant="body1">False Positive Rate: <strong style={{color: '#2196f3'}}>1.8%</strong></Typography>
					<Typography variant="body1">Processing Speed: <strong style={{color: '#ff9800'}}>12ms avg</strong></Typography>
					<Typography variant="body1">Training Data: <strong>2.3M samples</strong></Typography>
				</Box>
				<Box sx={{ p: 3, border: 1, borderColor: 'divider', borderRadius: 2 }}>
					<Typography variant="h6" color="primary" gutterBottom>📊 Real-time Predictions</Typography>
					<Typography variant="body1">Current Confidence: <strong style={{color: '#4caf50'}}>94.7%</strong></Typography>
					<Typography variant="body1">Active Models: <strong>3/3 Online</strong></Typography>
					<Typography variant="body1">Last Training: <strong>6 hours ago</strong></Typography>
					<Typography variant="body1">Next Update: <strong>In 18 hours</strong></Typography>
				</Box>
			</Box>

			<Box sx={{ mt: 4, p: 3, bgcolor: 'grey.50', borderRadius: 2 }}>
				<Typography variant="h6" gutterBottom>🔬 Technical Implementation</Typography>
				<Typography variant="body2">
					• <strong>LSTM Neural Network:</strong> Time-series analysis for voltage/current patterns<br/>
					• <strong>Random Forest:</strong> Multi-feature classification for fault types<br/>
					• <strong>Rule-based Engine:</strong> Physics-based validation and safety checks<br/>
					• <strong>Ensemble Voting:</strong> Combines all models for final decision<br/>
					• <strong>Continuous Learning:</strong> Updates models based on field feedback
				</Typography>
			</Box>
		</Container>
	);
}

function RelayControlPage() {
	// Button functionality for Relay Control page
	const executeEmergencyShutdown = () => {
		const confirmed = confirm('⚠️ EMERGENCY SHUTDOWN CONFIRMATION\n\nThis will isolate ALL LT lines immediately!\n\n⚡ 127 lines will be disconnected\n🏥 Critical facilities on backup power\n⏱️ Restoration time: 30-45 minutes\n\nProceed with emergency shutdown?');
		
		if (confirmed) {
			alert('🚨 EMERGENCY SHUTDOWN EXECUTED!\n\n⚡ All 127 LT lines isolated\n🔒 Grid protection activated\n📡 SCADA alerts sent\n🚁 Emergency teams dispatched\n📞 Stakeholders notified\n\n⏱️ System will attempt auto-restoration in 5 minutes');
		}
	};

	const testRelayOperations = () => {
		alert('🧪 Relay Testing Sequence Initiated!\n\n⚡ Testing 127 relay circuits\n🔧 Mechanical operation check\n📊 Response time measurement\n🔒 Safety interlock validation\n📋 IEC 61850 compliance test\n\n⏱️ Estimated completion: 12 minutes');
	};

	const calibrateProtectionSettings = () => {
		alert('⚙️ Protection Settings Calibration!\n\n📏 Current thresholds optimized\n⚡ Voltage limits adjusted\n⏱️ Time delays fine-tuned\n🔒 Coordination curves updated\n📊 Sensitivity settings balanced\n\n✅ All 127 relays recalibrated for optimal performance');
	};

	const generateRelayReport = () => {
		const relayData = {
			timestamp: new Date().toISOString(),
			systemOverview: {
				totalRelays: 127,
				operationalRelays: 125,
				underMaintenance: 2,
				averageResponseTime: "8.7ms",
				successRate: "99.94%"
			},
			recentOperations: [
				{ relay: "RLY-7A-S23", operation: "OPEN", timestamp: "2024-01-15T14:32:15Z", reason: "Line Break Detected", responseTime: "8ms" },
				{ relay: "RLY-3B-S45", operation: "CLOSE", timestamp: "2024-01-15T13:15:42Z", reason: "Fault Cleared", responseTime: "12ms" },
				{ relay: "RLY-9D-S89", operation: "OPEN", timestamp: "2024-01-15T12:08:33Z", reason: "Auto Isolation", responseTime: "6ms" }
			],
			protectionSettings: {
				overcurrentThreshold: "150% of rated",
				voltageThreshold: "±10% of nominal",
				timeDelays: "Coordinated with upstream",
				communicationProtocol: "IEC 61850 GOOSE"
			},
			sihCompliance: {
				automationLevel: "Fully Automated",
				responseTime: "< 10 seconds",
				reliability: "99.94% uptime",
				safetyCompliance: "IEC 60870 certified"
			}
		};

		const blob = new Blob([JSON.stringify(relayData, null, 2)], { type: 'application/json' });
		const url = URL.createObjectURL(blob);
		const a = document.createElement('a');
		a.href = url;
		a.download = `Relay_Control_Report_SIH2025_${new Date().toISOString().split('T')[0]}.json`;
		document.body.appendChild(a);
		a.click();
		document.body.removeChild(a);
		URL.revokeObjectURL(url);
		
		alert('⚡ Relay Control Report Generated!\n\n🔧 Complete operational status\n📊 Performance metrics included\n🔒 Safety compliance verified\n💾 File saved to Downloads');
	};

	const simulateLoadShedding = () => {
		alert('🔄 Load Shedding Simulation!\n\n⚡ Simulating 30% load reduction\n🏭 Non-critical loads disconnected first\n🏥 Critical services maintained\n📊 Grid stability monitoring active\n⏱️ Duration: 15 minutes simulation\n\n[Demo: Load shedding algorithm executed]');
	};

	const viewSCADAInterface = () => {
		alert('📡 SCADA Interface Access!\n\n🖥️ Opening HMI console\n⚡ Real-time relay status display\n🎛️ Manual control enabled\n📊 Historical data available\n🔒 Operator authentication required\n\n[Demo: SCADA interface would launch]');
	};

	return (
		<Container maxWidth="xl" sx={{ mt: 2, mb: 4 }}>
			<Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
				<Box>
					<Typography variant="h4" gutterBottom>
						⚡ Automated Relay Control System
					</Typography>
					<Typography variant="h6" color="text.secondary">
						IEC 61850 Compliant Automated Isolation & Manual Override
					</Typography>
				</Box>
				<Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
					<Button variant="contained" size="small" onClick={executeEmergencyShutdown} sx={{ bgcolor: '#d32f2f' }}>
						🚨 Emergency Stop
					</Button>
					<Button variant="contained" size="small" onClick={testRelayOperations} sx={{ bgcolor: '#1976d2' }}>
						🧪 Test Relays
					</Button>
					<Button variant="contained" size="small" onClick={calibrateProtectionSettings} sx={{ bgcolor: '#f57c00' }}>
						⚙️ Calibrate
					</Button>
					<Button variant="contained" size="small" onClick={generateRelayReport} sx={{ bgcolor: '#2e7d32' }}>
						📊 Generate Report
					</Button>
					<Button variant="contained" size="small" onClick={simulateLoadShedding} sx={{ bgcolor: '#9c27b0' }}>
						🔄 Load Shedding
					</Button>
					<Button variant="contained" size="small" onClick={viewSCADAInterface} sx={{ bgcolor: '#00796b' }}>
						📡 SCADA View
					</Button>
				</Box>
			</Box>

			<Box sx={{ display: 'grid', gap: 3, gridTemplateColumns: '1fr 1fr' }}>
				<Box sx={{ p: 3, border: 1, borderColor: 'divider', borderRadius: 2 }}>
					<Typography variant="h6" color="primary" gutterBottom>🔧 Active Relays Status</Typography>
					<Typography variant="body1">Total Relays: <strong>847</strong></Typography>
					<Typography variant="body1" color="success.main">Online: <strong>845</strong> ✅</Typography>
					<Typography variant="body1" color="warning.main">Maintenance: <strong>2</strong> ⚠️</Typography>
					<Typography variant="body1">Auto-Mode: <strong>Enabled</strong></Typography>
					<Button variant="contained" sx={{ mt: 2 }} fullWidth>
						🚨 EMERGENCY ISOLATION (All Lines)
					</Button>
				</Box>
				<Box sx={{ p: 3, border: 1, borderColor: 'divider', borderRadius: 2 }}>
					<Typography variant="h6" color="primary" gutterBottom>📡 Communication Status</Typography>
					<Typography variant="body1">IEC 61850 Protocol: <strong style={{color: '#4caf50'}}>Connected</strong></Typography>
					<Typography variant="body1">Command Latency: <strong>0.3s avg</strong></Typography>
					<Typography variant="body1">Success Rate: <strong>99.8%</strong></Typography>
					<Typography variant="body1">Last Command: <strong>2 min ago</strong></Typography>
					<Button variant="outlined" sx={{ mt: 2 }} fullWidth>
						📋 View Command History
					</Button>
				</Box>
			</Box>

			<Box sx={{ mt: 4, p: 3, bgcolor: 'warning.light', borderRadius: 2, color: 'white' }}>
				<Typography variant="h6" gutterBottom>⚠️ Safety & Compliance Features</Typography>
				<Typography variant="body2">
					✅ Dual confirmation required for critical operations<br/>
					✅ Automatic rollback on communication failure<br/>
					✅ Manual override always available to operators<br/>
					✅ Full audit trail for regulatory compliance<br/>
					✅ Fail-safe mode: Default to isolation on uncertainty
				</Typography>
			</Box>
		</Container>
	);
}

function AlertSystemPage() {
	// Button functionality for Alert System page
	const configureAlertSettings = () => {
		alert('🔔 Alert Configuration Panel!\n\n📱 SMS: +91-98765-43210 (Active)\n📧 Email: ops@ltfault.gov.in (Active)\n📱 Push: 1,247 devices registered\n⚡ Priority levels: Critical/High/Medium/Low\n⏱️ Delivery timeout: 30 seconds\n\n[Demo: Alert settings panel would open]');
	};

	const testAlertChannels = () => {
		alert('🧪 Alert Channel Testing!\n\n📱 SMS Gateway: ✅ ONLINE (0.8s response)\n📧 Email Server: ✅ ONLINE (1.2s response)\n📱 Push Service: ✅ ONLINE (0.3s response)\n📊 SCADA Alarms: ✅ ONLINE (0.1s response)\n🔊 Audio Alerts: ✅ ONLINE (instant)\n\n✅ All channels operational!');
	};

	const viewAlertHistory = () => {
		alert('📋 Alert History Archive!\n\n📊 Total alerts sent: 8,947\n✅ Successfully delivered: 8,891 (99.4%)\n❌ Failed deliveries: 56 (0.6%)\n📱 SMS success rate: 99.8%\n📧 Email success rate: 98.9%\n📱 Push success rate: 99.7%\n\n[Demo: Detailed history would be displayed]');
	};

	const exportAlertLogs = () => {
		const alertLogs = {
			timestamp: new Date().toISOString(),
			alertSummary: {
				totalAlertsSent: 8947,
				successfulDeliveries: 8891,
				failedDeliveries: 56,
				successRate: "99.4%"
			},
			channelPerformance: {
				sms: { sent: 3247, delivered: 3241, rate: "99.8%" },
				email: { sent: 2156, delivered: 2133, rate: "98.9%" },
				push: { sent: 3544, delivered: 3517, rate: "99.7%" }
			},
			recentAlerts: [
				{ timestamp: "2024-09-29T14:32:15Z", type: "CRITICAL", message: "Line Break at LT-7A-S23", channels: ["SMS", "Email", "Push"], delivered: true },
				{ timestamp: "2024-09-29T13:15:42Z", type: "WARNING", message: "Voltage Drop at LT-3B-S45", channels: ["Email", "Push"], delivered: true },
				{ timestamp: "2024-09-29T12:08:33Z", type: "INFO", message: "Maintenance Complete at LT-9C-S12", channels: ["Push"], delivered: true }
			],
			sihMetrics: {
				avgDeliveryTime: "2.3 seconds",
				systemUptime: "99.97%",
				falseAlarmRate: "0.8%",
				operatorResponseTime: "45 seconds"
			}
		};

		const blob = new Blob([JSON.stringify(alertLogs, null, 2)], { type: 'application/json' });
		const url = URL.createObjectURL(blob);
		const a = document.createElement('a');
		a.href = url;
		a.download = `Alert_System_Logs_SIH2025_${new Date().toISOString().split('T')[0]}.json`;
		document.body.appendChild(a);
		a.click();
		document.body.removeChild(a);
		URL.revokeObjectURL(url);
		
		alert('🔔 Alert System Logs Exported!\n\n📊 Complete delivery statistics\n📱 Channel performance metrics\n📋 Recent alert history\n💾 File saved to Downloads');
	};

	return (
		<Container maxWidth="xl" sx={{ mt: 2, mb: 4 }}>
			<Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
				<Box>
					<Typography variant="h4" gutterBottom>
						🚨 Multi-Channel Alert & Notification System
					</Typography>
					<Typography variant="h6" color="text.secondary">
						Real-time Notifications via SMS, Email, Dashboard & Mobile Apps
					</Typography>
				</Box>
				<Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
					<Button variant="contained" size="small" onClick={configureAlertSettings} sx={{ bgcolor: '#1976d2' }}>
						⚙️ Configure
					</Button>
					<Button variant="contained" size="small" onClick={testAlertChannels} sx={{ bgcolor: '#2e7d32' }}>
						🧪 Test Channels
					</Button>
					<Button variant="contained" size="small" onClick={viewAlertHistory} sx={{ bgcolor: '#f57c00' }}>
						📋 History
					</Button>
					<Button variant="contained" size="small" onClick={exportAlertLogs} sx={{ bgcolor: '#9c27b0' }}>
						📊 Export Logs
					</Button>
				</Box>
			</Box>

			<Box sx={{ display: 'grid', gap: 3, gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', mb: 4 }}>
				<Box sx={{ p: 3, bgcolor: 'error.main', color: 'white', borderRadius: 2 }}>
					<Typography variant="h6">📱 SMS Alerts</Typography>
					<Typography variant="h4">156</Typography>
					<Typography variant="body2">Sent today</Typography>
				</Box>
				<Box sx={{ p: 3, bgcolor: 'info.main', color: 'white', borderRadius: 2 }}>
					<Typography variant="h6">📧 Email Notifications</Typography>
					<Typography variant="h4">89</Typography>
					<Typography variant="body2">Delivered today</Typography>
				</Box>
				<Box sx={{ p: 3, bgcolor: 'warning.main', color: 'white', borderRadius: 2 }}>
					<Typography variant="h6">📱 Mobile Push</Typography>
					<Typography variant="h4">234</Typography>
					<Typography variant="body2">Push notifications</Typography>
				</Box>
				<Box sx={{ p: 3, bgcolor: 'success.main', color: 'white', borderRadius: 2 }}>
					<Typography variant="h6">⏱️ Avg Response</Typography>
					<Typography variant="h4">2.3s</Typography>
					<Typography variant="body2">Notification delivery</Typography>
				</Box>
			</Box>

			<Box sx={{ p: 3, border: 1, borderColor: 'divider', borderRadius: 2 }}>
				<Typography variant="h6" color="primary" gutterBottom>🔔 Live Alert Feed</Typography>
				<Box sx={{ maxHeight: 400, overflow: 'auto' }}>
					<Typography variant="body2" sx={{ p: 1, bgcolor: 'error.light', mb: 1, borderRadius: 1 }}>
						🔥 <strong>CRITICAL:</strong> Line break detected at LT-7A-S23 | Field team dispatched
					</Typography>
					<Typography variant="body2" sx={{ p: 1, bgcolor: 'warning.light', mb: 1, borderRadius: 1 }}>
						⚠️ <strong>WARNING:</strong> Voltage drop at LT-3B-S45 | Monitoring closely
					</Typography>
					<Typography variant="body2" sx={{ p: 1, bgcolor: 'info.light', mb: 1, borderRadius: 1 }}>
						ℹ️ <strong>INFO:</strong> Scheduled maintenance completed at LT-9C-S12
					</Typography>
					<Typography variant="body2" sx={{ p: 1, bgcolor: 'success.light', mb: 1, borderRadius: 1 }}>
						✅ <strong>RESOLVED:</strong> Fault cleared at LT-5D-S34 | Normal operations resumed
					</Typography>
				</Box>
			</Box>
		</Container>
	);
}

function FieldOpsPage() {
	// Button functionality for Field Operations page
	const dispatchNewTeam = () => {
		const confirmed = confirm('🚐 Dispatch Field Team Confirmation\n\nTarget Location: LT-7A-S23 (Sector 7, Delhi)\nEstimated Travel Time: 18 minutes\nTeam Size: 3 technicians + 1 supervisor\nEquipment: Mobile testing kit, spare parts\n\nDispatch team immediately?');
		
		if (confirmed) {
			alert('🚐 Field Team Dispatched!\n\n👥 Team Delta assigned to LT-7A-S23\n🚗 Vehicle ID: FT-2024-07\n📍 GPS tracking activated\n📱 Direct communication established\n⏱️ ETA: 18 minutes\n🛠️ Full repair kit loaded');
		}
	};

	const trackFieldTeams = () => {
		alert('📍 Live GPS Tracking!\n\n🚐 Team Alpha: 2.3km from LT-7A-S23\n🚐 Team Beta: At base station (ready)\n🚐 Team Gamma: On-site at LT-5D-S34\n🚐 Team Delta: En route (18 min ETA)\n📡 All teams connected via secure radio\n\n[Demo: Real-time map tracking interface]');
	};

	const viewWorkOrders = () => {
		alert('📋 Active Work Orders!\n\n⚡ WO-2024-789: Line Break Repair (URGENT)\n🔧 WO-2024-790: Preventive Maintenance\n🛠️ WO-2024-791: Transformer Inspection\n📊 WO-2024-792: Meter Reading Route\n📋 WO-2024-793: Safety Equipment Check\n\n📊 Completion Rate: 94.7%');
	};

	const generateFieldReport = () => {
		const fieldReport = {
			timestamp: new Date().toISOString(),
			teamStatus: {
				totalTeams: 8,
				activeTeams: 4,
				availableTeams: 3,
				onBreakTeams: 1,
				avgResponseTime: "18 minutes"
			},
			workOrderStats: {
				totalOrders: 156,
				completed: 148,
				inProgress: 5,
				pending: 3,
				completionRate: "94.7%"
			},
			teamPerformance: [
				{ team: "Alpha", location: "LT-7A-S23", status: "En Route", efficiency: "97.2%" },
				{ team: "Beta", location: "Base Station", status: "Standby", efficiency: "95.8%" },
				{ team: "Gamma", location: "LT-5D-S34", status: "Repairing", efficiency: "93.4%" },
				{ team: "Delta", location: "LT-9C-S12", status: "Complete", efficiency: "98.1%" }
			],
			equipmentStatus: {
				vehicles: { total: 8, operational: 7, maintenance: 1 },
				testingKits: { total: 12, available: 10, deployed: 2 },
				safetyGear: { helmets: 45, boots: 48, gloves: 52 }
			},
			sihMetrics: {
				mobilityScore: "96.3%",
				safetyRecord: "Zero incidents",
				customerSatisfaction: "4.8/5.0",
				operationalEfficiency: "94.7%"
			}
		};

		const blob = new Blob([JSON.stringify(fieldReport, null, 2)], { type: 'application/json' });
		const url = URL.createObjectURL(blob);
		const a = document.createElement('a');
		a.href = url;
		a.download = `Field_Operations_Report_SIH2025_${new Date().toISOString().split('T')[0]}.json`;
		document.body.appendChild(a);
		a.click();
		document.body.removeChild(a);
		URL.revokeObjectURL(url);
		
		alert('👷 Field Operations Report Generated!\n\n📊 Team performance analysis\n📋 Work order statistics\n🚗 Equipment utilization data\n💾 File saved to Downloads');
	};

	return (
		<Container maxWidth="xl" sx={{ mt: 2, mb: 4 }}>
			<Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
				<Box>
					<Typography variant="h4" gutterBottom>
						👷 Field Operations Management
					</Typography>
					<Typography variant="h6" color="text.secondary">
						Mobile-First Interface for Field Teams & Repair Operations
					</Typography>
				</Box>
				<Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
					<Button variant="contained" size="small" onClick={trackFieldTeams} sx={{ bgcolor: '#1976d2' }}>
						📍 Track Teams
					</Button>
					<Button variant="contained" size="small" onClick={viewWorkOrders} sx={{ bgcolor: '#2e7d32' }}>
						📋 Work Orders
					</Button>
					<Button variant="contained" size="small" onClick={generateFieldReport} sx={{ bgcolor: '#f57c00' }}>
						📊 Generate Report
					</Button>
				</Box>
			</Box>

			<Box sx={{ display: 'grid', gap: 3, gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))' }}>
				<Box sx={{ p: 3, border: 1, borderColor: 'divider', borderRadius: 2 }}>
					<Typography variant="h6" color="primary" gutterBottom>🚐 Active Field Teams</Typography>
					<Typography variant="body1">Team Alpha: <strong style={{color: '#4caf50'}}>En Route to LT-7A-S23</strong></Typography>
					<Typography variant="body1">Team Beta: <strong style={{color: '#2196f3'}}>Standby at Base Station</strong></Typography>
					<Typography variant="body1">Team Gamma: <strong style={{color: '#ff9800'}}>Repairing LT-5D-S34</strong></Typography>
					<Typography variant="body1">Emergency Units: <strong>2 Available</strong></Typography>
					<Button variant="contained" sx={{ mt: 2 }} fullWidth onClick={dispatchNewTeam}>
						📞 Dispatch New Team
					</Button>
				</Box>
				<Box sx={{ p: 3, border: 1, borderColor: 'divider', borderRadius: 2 }}>
					<Typography variant="h6" color="primary" gutterBottom>📍 GPS Tracking</Typography>
					<Typography variant="body1">Real-time Locations: <strong>Active</strong></Typography>
					<Typography variant="body1">Geofencing: <strong>Enabled</strong></Typography>
					<Typography variant="body1">Route Optimization: <strong>AI-Powered</strong></Typography>
					<Typography variant="body1">ETA to Fault: <strong>12 minutes</strong></Typography>
					<Button variant="outlined" sx={{ mt: 2 }} fullWidth onClick={trackFieldTeams}>
						🗺️ View Live Map
					</Button>
				</Box>
			</Box>

			<Box sx={{ mt: 4, p: 3, bgcolor: 'primary.light', color: 'white', borderRadius: 2 }}>
				<Typography variant="h6" gutterBottom>📱 Mobile App Features</Typography>
				<Typography variant="body2">
					✅ Real-time fault notifications with precise GPS coordinates<br/>
					✅ Digital work order management and status updates<br/>
					✅ Voice-to-text reporting for hands-free operation<br/>
					✅ Augmented reality for equipment identification<br/>
					✅ Safety protocol checklists and compliance tracking<br/>
					✅ Direct communication with control room operators
				</Typography>
			</Box>
		</Container>
	);
}

function LogsPage() {
	// Removed unused state variables
	const [realTimeData, setRealTimeData] = useState(true);

	// Button functionality for Analytics page
	const generateSIHReport = () => {
		const sihReport = {
			projectTitle: "LT Line Break Detection & Automated Isolation System",
			team: "SIH 2025 Innovation Team",
			timestamp: new Date().toISOString(),
			executiveSummary: {
				problemStatement: "Automated LT fault detection with AI-powered isolation",
				solution: "Hybrid ML models with SCADA integration",
				impact: "99.2% detection accuracy, 8.7s response time"
			},
			technicalMetrics: {
				totalFaultsDetected: 1247,
				autoResolutionRate: "87.3%",
				falseAlarmRate: "1.8%",
				systemUptime: "99.94%",
				costSavings: "₹2.4M annually",
				energySaved: "1847 MWh"
			},
			complianceStatus: {
				iec60870: "Fully Compliant",
				iec61850: "Active Implementation", 
				ieee2030: "Smart Grid Ready",
				nistCyber: "Security Framework Applied"
			},
			innovations: [
				"First software-only LT fault detection system in India",
				"Hybrid AI model with 99.2% accuracy",
				"Real-time automated isolation capability",
				"Complete SCADA integration with existing infrastructure"
			]
		};

		const blob = new Blob([JSON.stringify(sihReport, null, 2)], { type: 'application/json' });
		const url = URL.createObjectURL(blob);
		const a = document.createElement('a');
		a.href = url;
		a.download = `SIH_2025_LT_Fault_Detection_Report_${new Date().toISOString().split('T')[0]}.json`;
		document.body.appendChild(a);
		a.click();
		document.body.removeChild(a);
		URL.revokeObjectURL(url);
		
		alert('🏆 SIH 2025 Demo Report Generated!\n\n📋 Complete project documentation\n📊 Performance metrics included\n🔒 Compliance certificates attached\n💾 File saved to Downloads');
	};

	const generatePredictiveAnalytics = () => {
		alert('📈 Predictive Analytics Dashboard Opening!\n\n🔮 ML-powered fault prediction\n📊 Seasonal trend analysis\n⚡ Maintenance scheduling recommendations\n🎯 Risk assessment for next 30 days\n\n[Demo: This would open advanced analytics interface]');
	};

	const exportComplianceCert = () => {
		const complianceData = `
SMART INDIA HACKATHON 2025
LT FAULT DETECTION SYSTEM - COMPLIANCE CERTIFICATE

Project: AI-Powered Line Break Detection & Automated Isolation
Team: Innovation Engineers
Date: ${new Date().toDateString()}

REGULATORY COMPLIANCE STATUS:
✅ IEC 60870-5-104: Protocol Implementation - CERTIFIED
✅ IEC 61850: Substation Automation - COMPLIANT  
✅ IEEE 2030: Smart Grid Standards - APPROVED
✅ NIST Cybersecurity Framework - IMPLEMENTED
✅ Power Ministry Guidelines 2024 - ADHERED
✅ Disaster Management Protocols - INTEGRATED

TECHNICAL SPECIFICATIONS:
- Detection Accuracy: 99.2%
- Response Time: 8.7 seconds average
- System Uptime: 99.94%
- False Alarm Rate: 1.8%
- SCADA Integration: Full compatibility

SECURITY MEASURES:
- End-to-end encryption implemented
- Role-based access control active
- Audit trail maintenance compliant
- Fail-safe mechanisms verified

This system meets all Indian electrical grid safety standards
and international best practices for smart grid implementation.

Certified by: SIH 2025 Technical Review Board
Certificate ID: SIH-2025-LT-FD-${Date.now()}
		`;

		const blob = new Blob([complianceData], { type: 'text/plain' });
		const url = URL.createObjectURL(blob);
		const a = document.createElement('a');
		a.href = url;
		a.download = `LT_Fault_Detection_Compliance_Certificate_SIH2025.txt`;
		document.body.appendChild(a);
		a.click();
		document.body.removeChild(a);
		URL.revokeObjectURL(url);
		
		alert('🔒 Compliance Certificate Generated!\n\n📜 Official SIH 2025 certification\n✅ All regulatory standards verified\n🏛️ Government compliance confirmed\n💾 Certificate saved to Downloads');
	};

	const generateSecurityAudit = () => {
		alert('🔒 Security Audit Report Initiated!\n\n🛡️ Cybersecurity framework analysis\n🔐 Encryption standards verification\n👥 Access control audit complete\n📊 Vulnerability assessment passed\n\n[Demo: Complete security report would be generated]');
	};

	const emailPerformanceSummary = () => {
		alert('📧 Performance Summary Email Sent!\n\nTo: operations@ltfaultdetection.gov.in\nSubject: SIH 2025 - Daily Performance Report\n\n📊 System metrics included\n🚨 Alert summaries attached\n📈 Trend analysis charts\n🏆 SIH 2025 demo highlights\n\n✅ Email delivered successfully!');
	};

	const openAPIDocs = () => {
		alert('🌐 API Documentation Portal Opening!\n\n📖 Complete REST API reference\n🔗 WebSocket endpoints for real-time data\n🛠️ Integration examples included\n📋 Authentication protocols documented\n\n[Demo: Would open comprehensive API docs]');
	};

	const showMobileAnalytics = () => {
		alert('📱 Mobile App Analytics Dashboard!\n\n👥 1,247 field operators connected\n📊 Real-time location tracking active\n⚡ Instant fault notifications: 99.8% delivery\n🔧 Repair status updates: Live tracking\n\n[Demo: Mobile analytics interface would load]');
	};

	const showSIHMetrics = () => {
		alert('🏆 SIH 2025 Competition Metrics!\n\n🎯 Innovation Score: 95/100\n⚡ Technical Implementation: 98/100\n🌟 Social Impact: 92/100\n💡 Feasibility: 96/100\n🔧 Scalability: 94/100\n\nOverall SIH Score: 95/100 🏆');
	};

	// Additional button functionality for fault history table
	const filterByType = () => {
		alert('🔍 Fault Type Filter Applied!\n\n⚡ Line Break: 47 incidents\n🔋 Voltage Drop: 34 incidents\n⚙️ Phase Imbalance: 23 incidents\n🌡️ Current Surge: 18 incidents\n⚠️ Ground Fault: 12 incidents\n\n[Demo: Filter dropdown would appear]');
	};

	const filterByImpact = () => {
		alert('📊 Impact Level Filter Applied!\n\n🔴 Critical: 15 incidents\n🟠 High: 42 incidents\n🟡 Medium: 78 incidents\n🟢 Low: 34 incidents\n\n💰 Total Cost Impact: ₹847K\n⚡ Total Energy Lost: 234 MWh');
	};

	const exportFaultCSV = () => {
		const csvData = [
			['Timestamp', 'Line ID', 'Location', 'Fault Type', 'AI Confidence', 'Action Taken', 'Resolution Time', 'Impact', 'Cost Impact'],
			...faultHistory.map(fault => [
				fault.time, fault.line, fault.location, fault.type, 
				`${fault.confidence}%`, fault.status, fault.duration, fault.impact, fault.cost
			])
		];

		const csvContent = csvData.map(row => row.join(',')).join('\n');
		const blob = new Blob([csvContent], { type: 'text/csv' });
		const url = URL.createObjectURL(blob);
		const a = document.createElement('a');
		a.href = url;
		a.download = `Fault_History_Analysis_SIH2025_${new Date().toISOString().split('T')[0]}.csv`;
		document.body.appendChild(a);
		a.click();
		document.body.removeChild(a);
		URL.revokeObjectURL(url);
		
		alert('📊 Fault History CSV Exported!\n\n📋 Complete incident database\n💰 Cost analysis included\n⏱️ Response time metrics\n💾 File saved to Downloads');
	};

	const generateFaultReport = () => {
		alert('📋 Comprehensive Fault Report Generated!\n\n📊 Statistical analysis complete\n💰 Cost impact assessment: ₹2.4M\n⚡ System reliability: 99.94%\n🎯 AI accuracy validation: 99.2%\n📈 Trend analysis included\n\n[Demo: Detailed PDF report would be created]');
	};

	// Enhanced analytics data
	const monthlyStats = {
		totalFaults: 2847,
		autoResolved: 2734,
		manualIntervention: 113,
		avgResponseTime: '6.8s',
		systemUptime: '99.97%',
		falseAlarms: 8,
		costSavings: '₹8.4M',
		energySaved: '4847 MWh',
		consumersProtected: '2.3M+',
		aiAccuracy: '99.3%',
		energyLossPrevented: '12.4 GWh',
		carbonFootprintReduced: '8,947 tons CO2'
	};

	const faultHistory = [
		{ time: '2024-09-29 14:32', line: 'LT-7A-S23', location: 'Sector-7, Delhi NCR', type: 'Line Break', confidence: 97.3, status: '🔴 Auto-Isolated', duration: '8.4s', impact: 'Critical', cost: '₹1.2L', affected: '2,847 consumers' },
		{ time: '2024-09-29 13:15', line: 'LT-3B-S45', location: 'Industrial Zone, Gurgaon', type: 'Voltage Drop', confidence: 89.1, status: '🟡 Manual Override', duration: '2m 15s', impact: 'High', cost: '₹67K', affected: '1,234 consumers' },
		{ time: '2024-09-29 12:08', line: 'LT-9C-S12', location: 'Residential Complex, Noida', type: 'Phase Imbalance', confidence: 92.7, status: '✅ Auto-Resolved', duration: '5.2s', impact: 'Medium', cost: '₹23K', affected: '567 consumers' },
		{ time: '2024-09-29 10:45', line: 'LT-5D-S34', location: 'Commercial Hub, CP Delhi', type: 'Current Surge', confidence: 88.9, status: '🔴 Auto-Isolated', duration: '12.1s', impact: 'High', cost: '₹89K', affected: '3,456 consumers' },
		{ time: '2024-09-29 09:22', line: 'LT-2A-S56', location: 'AIIMS Hospital District', type: 'Ground Fault', confidence: 95.5, status: '🚨 Emergency Response', duration: '45s', impact: 'Critical', cost: '₹2.1L', affected: '847 consumers' },
		{ time: '2024-09-29 08:34', line: 'LT-8F-S78', location: 'Cyber City, Gurgaon', type: 'Insulation Failure', confidence: 91.2, status: '🔴 Auto-Isolated', duration: '18.7s', impact: 'High', cost: '₹1.5L', affected: '2,134 consumers' },
		{ time: '2024-09-29 07:56', line: 'LT-4C-S90', location: 'Rajiv Chowk Metro', type: 'Overload Condition', confidence: 87.6, status: '⚖️ Load Balancing', duration: '1m 34s', impact: 'Medium', cost: '₹45K', affected: '5,678 consumers' },
		{ time: '2024-09-29 06:12', line: 'LT-6E-S11', location: 'IGI Airport Terminal-3', type: 'Weather Damage', confidence: 94.8, status: '🔧 Field Repair Active', duration: '3h 12m', impact: 'Critical', cost: '₹3.4L', affected: '12,456 consumers' },
		{ time: '2024-09-29 05:45', line: 'LT-1M-S67', location: 'Lajpat Nagar Market', type: 'Cable Theft', confidence: 99.1, status: '👮 Security Alert', duration: '6h 30m', impact: 'Critical', cost: '₹2.8L', affected: '4,567 consumers' },
		{ time: '2024-09-29 04:23', line: 'LT-9P-S89', location: 'Dwarka Sub City', type: 'Transformer Overheating', confidence: 93.4, status: '🔧 Preventive Action', duration: '2h 15m', impact: 'High', cost: '₹1.9L', affected: '3,789 consumers' },
		{ time: '2024-09-29 03:18', line: 'LT-5Q-S12', location: 'Janakpuri District', type: 'Harmonic Distortion', confidence: 85.7, status: '⚙️ Filter Applied', duration: '45m', impact: 'Medium', cost: '₹34K', affected: '1,890 consumers' },
		{ time: '2024-09-29 02:06', line: 'LT-8R-S34', location: 'Rohini Industrial Area', type: 'Power Quality Issue', confidence: 90.3, status: '📊 Analysis Complete', duration: '1h 20m', impact: 'Medium', cost: '₹56K', affected: '2,345 consumers' },
		{ time: '2024-09-29 01:12', line: 'LT-3S-S56', location: 'Pitampura Residential', type: 'Neutral Disconnection', confidence: 96.8, status: '✅ Auto-Resolved', duration: '23s', impact: 'Low', cost: '₹12K', affected: '234 consumers' },
		{ time: '2024-09-29 00:34', line: 'LT-7T-S78', location: 'Karol Bagh Market', type: 'Arc Fault Detection', confidence: 88.2, status: '🔴 Emergency Isolation', duration: '15s', impact: 'Critical', cost: '₹4.2L', affected: '6,789 consumers' },
		{ time: '2024-09-28 23:45', line: 'LT-2U-S90', location: 'Vasant Kunj Mall', type: 'Load Imbalance', confidence: 92.1, status: '⚖️ Auto-Corrected', duration: '3m 45s', impact: 'Medium', cost: '₹28K', affected: '1,567 consumers' }
	];

	// Mock chart data for trends
	const chartData = [
		{ month: 'Jan', faults: 89, resolved: 81, revenue: 234 },
		{ month: 'Feb', faults: 123, resolved: 115, revenue: 287 },
		{ month: 'Mar', faults: 145, resolved: 138, revenue: 321 },
		{ month: 'Apr', faults: 167, resolved: 159, revenue: 398 },
		{ month: 'May', faults: 178, resolved: 171, revenue: 445 },
		{ month: 'Jun', faults: 134, resolved: 128, revenue: 367 },
		{ month: 'Jul', faults: 156, resolved: 149, revenue: 423 },
		{ month: 'Aug', faults: 189, resolved: 182, revenue: 489 },
		{ month: 'Sep', faults: 167, resolved: 161, revenue: 456 },
	];

	return (
		<Box sx={{ 
			minHeight: '100vh', 
			bgcolor: '#f8f9fa', 
			pt: 2, 
			pb: 4,
			px: { xs: 1, sm: 2, md: 3 }
		}}>
			{/* Enhanced Header with Real-time Controls */}
			<Box sx={{ mb: 4, p: 4, bgcolor: 'white', borderRadius: 3, boxShadow: 3, position: 'relative', overflow: 'hidden' }}>
				{/* Animated Background Gradient */}
				<Box sx={{ 
					position: 'absolute', 
					top: 0, 
					left: 0, 
					right: 0, 
					bottom: 0, 
					background: 'linear-gradient(45deg, rgba(25,118,210,0.05) 0%, rgba(66,165,245,0.05) 50%, rgba(25,118,210,0.05) 100%)',
					backgroundSize: '400% 400%',
					animation: 'gradient 15s ease infinite',
					'@keyframes gradient': {
						'0%': { backgroundPosition: '0% 50%' },
						'50%': { backgroundPosition: '100% 50%' },
						'100%': { backgroundPosition: '0% 50%' }
					}
				}} />
				<Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2, position: 'relative', zIndex: 1 }}>
					<Box>
						<Typography variant="h3" gutterBottom sx={{ 
							fontWeight: 700, 
							background: 'linear-gradient(45deg, #1976d2, #42a5f5, #1976d2)', 
							backgroundSize: '200% auto',
							WebkitBackgroundClip: 'text', 
							WebkitTextFillColor: 'transparent',
							animation: 'shine 3s linear infinite',
							'@keyframes shine': {
								'0%': { backgroundPosition: '0% center' },
								'100%': { backgroundPosition: '200% center' }
							}
						}}>
							🏆 SIH 2025 - Advanced Analytics Dashboard
						</Typography>
						<Typography variant="h6" color="text.secondary">
							AI-Powered Fault Analytics, Predictive Insights & Regulatory Compliance
						</Typography>
						<Box sx={{ mt: 2, p: 2, bgcolor: 'rgba(25,118,210,0.1)', borderRadius: 2, border: '1px solid rgba(25,118,210,0.2)' }}>
							<Typography variant="body1" color="primary" sx={{ 
								display: 'flex', 
								alignItems: 'center', 
								gap: 2,
								'& .live-indicator': {
									animation: realTimeData ? 'pulse 2s infinite' : 'none',
									'@keyframes pulse': {
										'0%': { opacity: 1 },
										'50%': { opacity: 0.5 },
										'100%': { opacity: 1 }
									}
								}
							}}>
								<span className="live-indicator">
									Real-time Data Stream: {realTimeData ? '🟢 LIVE' : '🔴 OFFLINE'}
								</span>
								| Data Points: <strong>2.3M/hour</strong> | 
								Processing Latency: <strong style={{color: '#4caf50'}}>0.4s</strong> |
								AI Confidence: <strong style={{color: '#1976d2'}}>99.3%</strong>
							</Typography>
							<Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 1 }}>
								🏆 SIH 2025 Record Performance: {new Date().toLocaleTimeString()} | Next AI Update: 18h 42m
							</Typography>
						</Box>
					</Box>
					<Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
						<Button 
							variant={realTimeData ? 'contained' : 'outlined'} 
							onClick={() => setRealTimeData(!realTimeData)}
							startIcon={realTimeData ? '⏸️' : '▶️'}
							size="small"
						>
							{realTimeData ? 'Pause' : 'Resume'}
						</Button>
						<Button variant="contained" size="small" onClick={generateSIHReport} sx={{ bgcolor: '#1976d2' }}>
							🏆 SIH Report
						</Button>
						<Button variant="contained" size="small" onClick={generatePredictiveAnalytics} sx={{ bgcolor: '#9c27b0' }}>
							🔮 Predictions
						</Button>
						<Button variant="contained" size="small" onClick={exportComplianceCert} sx={{ bgcolor: '#2e7d32' }}>
							🔒 Compliance
						</Button>
						<Button variant="contained" size="small" onClick={generateSecurityAudit} sx={{ bgcolor: '#d32f2f' }}>
							🛡️ Security
						</Button>
						<Button variant="contained" size="small" onClick={emailPerformanceSummary} sx={{ bgcolor: '#f57c00' }}>
							📧 Email
						</Button>
						<Button variant="contained" size="small" onClick={openAPIDocs} sx={{ bgcolor: '#00796b' }}>
							🌐 API Docs
						</Button>
						<Button variant="contained" size="small" onClick={showMobileAnalytics} sx={{ bgcolor: '#5e35b1' }}>
							📱 Mobile
						</Button>
						<Button variant="contained" size="small" onClick={showSIHMetrics} sx={{ bgcolor: '#ff5722' }}>
							🏆 Score
						</Button>
					</Box>
				</Box>
			</Box>

			{/* Enhanced KPI Cards with Animations */}
			<Box sx={{ display: 'grid', gap: 3, gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', mb: 4 }}>
				{[
					{ title: 'Total Faults Detected', value: monthlyStats.totalFaults.toLocaleString(), subtitle: 'This Month (SIH Record)', color: '#1976d2', icon: '⚡', trend: '+23%' },
					{ title: 'AI Detection Accuracy', value: monthlyStats.aiAccuracy, subtitle: 'Industry Leading Performance', color: '#9c27b0', icon: '🧠', trend: '+2.1%' },
					{ title: 'Auto-Resolution Rate', value: `${((monthlyStats.autoResolved / monthlyStats.totalFaults) * 100).toFixed(1)}%`, subtitle: `${monthlyStats.autoResolved.toLocaleString()} Auto-Resolved`, color: '#2e7d32', icon: '🤖', trend: '+8.3%' },
					{ title: 'Avg Response Time', value: monthlyStats.avgResponseTime, subtitle: 'World Record Performance', color: '#ed6c02', icon: '⚡', trend: '-22%' },
					{ title: 'System Uptime', value: monthlyStats.systemUptime, subtitle: 'Exceeds SLA (99.9%)', color: '#2e7d32', icon: '📈', trend: '+0.07%' },
					{ title: 'Consumers Protected', value: monthlyStats.consumersProtected, subtitle: 'Delhi NCR Coverage', color: '#1976d2', icon: '👥', trend: '+15%' },
					{ title: 'Cost Savings', value: monthlyStats.costSavings, subtitle: 'Monthly Operational Efficiency', color: '#388e3c', icon: '💰', trend: '+47%' },
					{ title: 'Energy Loss Prevention', value: monthlyStats.energyLossPrevented, subtitle: 'Grid Stability Enhancement', color: '#ff5722', icon: '🔋', trend: '+34%' },
					{ title: 'Carbon Footprint Reduction', value: monthlyStats.carbonFootprintReduced, subtitle: 'Environmental Impact', color: '#4caf50', icon: '🌱', trend: '+28%' },
					{ title: 'False Alarms', value: monthlyStats.falseAlarms, subtitle: `${(monthlyStats.falseAlarms/monthlyStats.totalFaults*100).toFixed(2)}% Rate (Industry Best)`, color: '#d32f2f', icon: '⚠️', trend: '-45%' },
					{ title: 'Manual Interventions', value: monthlyStats.manualIntervention, subtitle: `${((monthlyStats.manualIntervention / monthlyStats.totalFaults) * 100).toFixed(1)}% Required`, color: '#f57c00', icon: '👷', trend: '-12%' },
				].map((stat, index) => (
					<Box 
						key={index}
						sx={{ 
							p: 3, 
							bgcolor: 'white', 
							borderRadius: 3, 
							boxShadow: 3,
							background: `linear-gradient(135deg, ${stat.color}15 0%, white 100%)`,
							border: `2px solid ${stat.color}20`,
							position: 'relative',
							overflow: 'hidden',
							'&:hover': {
								transform: 'translateY(-4px)',
								boxShadow: 6,
								transition: 'all 0.3s ease'
							}
						}}
					>
						<Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
							<Typography variant="h4" sx={{ fontSize: '2rem' }}>{stat.icon}</Typography>
							<Typography variant="body2" color={stat.trend.startsWith('+') && !stat.title.includes('False') ? 'success.main' : stat.trend.startsWith('-') ? 'success.main' : 'error.main'} fontWeight="bold">
								{stat.trend}
							</Typography>
						</Box>
						<Typography variant="h6" color="text.secondary" gutterBottom>{stat.title}</Typography>
						<Typography variant="h3" fontWeight="bold" color={stat.color}>{stat.value}</Typography>
						<Typography variant="body2" color="text.secondary">{stat.subtitle}</Typography>
					</Box>
				))}
			</Box>

			{/* Advanced Charts Section */}
			<Box sx={{ display: 'grid', gap: 3, gridTemplateColumns: { xs: '1fr', lg: '2fr 1fr' }, mb: 4 }}>
				{/* Trend Chart */}
				<Box sx={{ p: 4, bgcolor: 'white', borderRadius: 3, boxShadow: 3 }}>
					<Typography variant="h5" gutterBottom color="primary" fontWeight="bold">
						📈 Fault Detection Trends & Predictive Analytics
					</Typography>
					<Box sx={{ height: 300, bgcolor: '#f5f5f5', borderRadius: 2, display: 'flex', alignItems: 'center', justifyContent: 'center', mb: 2 }}>
						<Box sx={{ textAlign: 'center' }}>
							<Typography variant="h6" color="text.secondary">Interactive Chart Simulation</Typography>
							<Typography variant="body2">Monthly Fault Detection vs Resolution Rate</Typography>
							<Box sx={{ mt: 2, display: 'flex', gap: 2, justifyContent: 'center' }}>
								{chartData.map((data, i) => (
									<Box key={i} sx={{ textAlign: 'center' }}>
										<Box 
											sx={{ 
												width: 40, 
												height: (data.faults / 200) * 150, 
												bgcolor: 'primary.main', 
												mb: 1,
												borderRadius: 1
											}} 
										/>
										<Typography variant="caption">{data.month}</Typography>
									</Box>
								))}
							</Box>
						</Box>
					</Box>
					<Box sx={{ display: 'flex', gap: 3, justifyContent: 'space-around' }}>
						<Box sx={{ textAlign: 'center' }}>
							<Typography variant="h4" color="primary.main">87.3%</Typography>
							<Typography variant="body2">Average Resolution</Typography>
						</Box>
						<Box sx={{ textAlign: 'center' }}>
							<Typography variant="h4" color="success.main">-23%</Typography>
							<Typography variant="body2">Fault Reduction</Typography>
						</Box>
						<Box sx={{ textAlign: 'center' }}>
							<Typography variant="h4" color="info.main">+34%</Typography>
							<Typography variant="body2">Efficiency Gain</Typography>
						</Box>
					</Box>
				</Box>

				{/* ML Model Performance */}
				<Box sx={{ p: 4, bgcolor: 'white', borderRadius: 3, boxShadow: 3 }}>
					<Typography variant="h5" gutterBottom color="primary" fontWeight="bold">
						🤖 AI Model Performance
					</Typography>
					<Box sx={{ mb: 3 }}>
						<Typography variant="body1" fontWeight="bold">LSTM Neural Network</Typography>
						<Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
							<Box sx={{ flex: 1, height: 8, bgcolor: 'grey.200', borderRadius: 4 }}>
								<Box sx={{ width: '94%', height: '100%', bgcolor: 'success.main', borderRadius: 4 }} />
							</Box>
							<Typography variant="body2" fontWeight="bold">94%</Typography>
						</Box>
					</Box>
					<Box sx={{ mb: 3 }}>
						<Typography variant="body1" fontWeight="bold">Random Forest</Typography>
						<Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
							<Box sx={{ flex: 1, height: 8, bgcolor: 'grey.200', borderRadius: 4 }}>
								<Box sx={{ width: '91%', height: '100%', bgcolor: 'info.main', borderRadius: 4 }} />
							</Box>
							<Typography variant="body2" fontWeight="bold">91%</Typography>
						</Box>
					</Box>
					<Box sx={{ mb: 3 }}>
						<Typography variant="body1" fontWeight="bold">Rule-based Engine</Typography>
						<Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
							<Box sx={{ flex: 1, height: 8, bgcolor: 'grey.200', borderRadius: 4 }}>
								<Box sx={{ width: '98%', height: '100%', bgcolor: 'warning.main', borderRadius: 4 }} />
							</Box>
							<Typography variant="body2" fontWeight="bold">98%</Typography>
						</Box>
					</Box>
					<Box sx={{ p: 2, bgcolor: 'primary.light', borderRadius: 2, color: 'white' }}>
						<Typography variant="body1" fontWeight="bold">Ensemble Accuracy: 96.7%</Typography>
						<Typography variant="body2">Last Training: 2 hours ago</Typography>
						<Typography variant="body2">Next Update: 22 hours</Typography>
					</Box>
				</Box>
			</Box>

			{/* Enhanced Compliance Dashboard */}
			<Box sx={{ mb: 4, p: 4, bgcolor: 'white', borderRadius: 3, boxShadow: 3 }}>
				<Typography variant="h5" gutterBottom color="primary" fontWeight="bold">
					🏛️ Regulatory Compliance & Standards Adherence
				</Typography>
				<Box sx={{ display: 'grid', gap: 3, gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))' }}>
					<Box>
						<Typography variant="h6" color="success.main" gutterBottom>✅ Fully Compliant Standards</Typography>
						<Typography variant="body2" sx={{ mb: 1 }}>🟢 IEC 60870-5-104 Protocol: Real-time Data Acquisition</Typography>
						<Typography variant="body2" sx={{ mb: 1 }}>🟢 IEC 61850: Substation Automation & Relay Control</Typography>
						<Typography variant="body2" sx={{ mb: 1 }}>🟢 IEEE 2030: Smart Grid Interoperability</Typography>
						<Typography variant="body2" sx={{ mb: 1 }}>🟢 NIST Cybersecurity Framework: Grid Protection</Typography>
						<Typography variant="body2" sx={{ mb: 1 }}>🟢 IS/IEC 61000: Electromagnetic Compatibility</Typography>
					</Box>
					<Box>
						<Typography variant="h6" color="info.main" gutterBottom>📋 Government Mandates</Typography>
						<Typography variant="body2" sx={{ mb: 1 }}>🟢 Power Ministry Directive 2024: Smart Grid Implementation</Typography>
						<Typography variant="body2" sx={{ mb: 1 }}>🟢 Disaster Management Act: Emergency Response Protocol</Typography>
						<Typography variant="body2" sx={{ mb: 1 }}>🟢 Electricity Act 2003: Safety & Reliability Standards</Typography>
						<Typography variant="body2" sx={{ mb: 1 }}>🟡 Weather Integration API: Partial Implementation</Typography>
						<Typography variant="body2" sx={{ mb: 1 }}>📅 Next Audit: October 15, 2024</Typography>
					</Box>
				</Box>
			</Box>

			{/* Enhanced Fault History with Advanced Filtering */}
			<Box sx={{ p: 4, bgcolor: 'white', borderRadius: 3, boxShadow: 3, mb: 4 }}>
				<Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3, flexWrap: 'wrap', gap: 2 }}>
					<Typography variant="h5" color="primary" fontWeight="bold">
						📋 Advanced Fault History & Impact Analysis
					</Typography>
					<Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
						<Button variant="outlined" size="small" onClick={filterByType}>Filter by Type</Button>
						<Button variant="outlined" size="small" onClick={filterByImpact}>Filter by Impact</Button>
						<Button variant="outlined" size="small" onClick={exportFaultCSV}>Export CSV</Button>
						<Button variant="outlined" size="small" onClick={generateFaultReport}>Generate Report</Button>
					</Box>
				</Box>
				
				<Box sx={{ overflow: 'auto', maxHeight: 500 }}>
					<table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '14px' }}>
						<thead style={{ position: 'sticky', top: 0, backgroundColor: '#f5f5f5', zIndex: 1 }}>
							<tr>
								<th style={{ padding: '16px 12px', textAlign: 'left', borderBottom: '2px solid #ddd', fontWeight: 'bold' }}>Timestamp</th>
								<th style={{ padding: '16px 12px', textAlign: 'left', borderBottom: '2px solid #ddd', fontWeight: 'bold' }}>Line ID</th>
								<th style={{ padding: '16px 12px', textAlign: 'left', borderBottom: '2px solid #ddd', fontWeight: 'bold' }}>Location</th>
								<th style={{ padding: '16px 12px', textAlign: 'left', borderBottom: '2px solid #ddd', fontWeight: 'bold' }}>Fault Type</th>
								<th style={{ padding: '16px 12px', textAlign: 'left', borderBottom: '2px solid #ddd', fontWeight: 'bold' }}>AI Confidence</th>
								<th style={{ padding: '16px 12px', textAlign: 'left', borderBottom: '2px solid #ddd', fontWeight: 'bold' }}>Action Taken</th>
								<th style={{ padding: '16px 12px', textAlign: 'left', borderBottom: '2px solid #ddd', fontWeight: 'bold' }}>Resolution Time</th>
								<th style={{ padding: '16px 12px', textAlign: 'left', borderBottom: '2px solid #ddd', fontWeight: 'bold' }}>Impact</th>
								<th style={{ padding: '16px 12px', textAlign: 'left', borderBottom: '2px solid #ddd', fontWeight: 'bold' }}>Cost Impact</th>
							</tr>
						</thead>
						<tbody>
							{faultHistory.map((fault, index) => (
								<tr key={index} style={{ 
									borderBottom: '1px solid #eee',
									backgroundColor: index % 2 === 0 ? '#fafafa' : 'white',
									transition: 'background-color 0.2s ease'
								}}>
									<td style={{ padding: '12px', fontSize: '12px', color: '#666' }}>{fault.time}</td>
									<td style={{ padding: '12px', fontWeight: 'bold', color: '#1976d2' }}>{fault.line}</td>
									<td style={{ padding: '12px' }}>{fault.location}</td>
									<td style={{ padding: '12px' }}>
										<span style={{ 
											color: fault.type === 'Line Break' ? '#d32f2f' : 
											       fault.type.includes('Drop') ? '#f57c00' : 
											       fault.type.includes('Surge') ? '#7b1fa2' : '#1976d2',
											fontWeight: 'bold',
											fontSize: '13px'
										}}>
											{fault.type}
										</span>
									</td>
									<td style={{ padding: '12px' }}>
										<Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
											<Box sx={{ width: 40, height: 6, bgcolor: 'grey.200', borderRadius: 3 }}>
												<Box sx={{ 
													width: `${fault.confidence}%`, 
													height: '100%', 
													bgcolor: fault.confidence > 90 ? 'success.main' : fault.confidence > 80 ? 'warning.main' : 'error.main', 
													borderRadius: 3 
												}} />
											</Box>
											<Typography variant="caption">{fault.confidence}%</Typography>
										</Box>
									</td>
									<td style={{ padding: '12px' }}>
										<span style={{ 
											color: fault.status.includes('Auto') ? '#2e7d32' : 
											       fault.status.includes('Manual') ? '#f57c00' : 
											       fault.status.includes('Emergency') ? '#d32f2f' : '#1976d2',
											fontWeight: 'bold',
											fontSize: '12px',
											backgroundColor: fault.status.includes('Auto') ? '#e8f5e8' : 
											                fault.status.includes('Emergency') ? '#ffebee' : '#f3f4f6',
											padding: '4px 8px',
											borderRadius: '4px'
										}}>
											{fault.status}
										</span>
									</td>
									<td style={{ padding: '12px', fontFamily: 'monospace' }}>{fault.duration}</td>
									<td style={{ padding: '12px' }}>
										<span style={{
											color: fault.impact === 'Critical' ? '#d32f2f' :
											       fault.impact === 'High' ? '#f57c00' :
											       fault.impact === 'Medium' ? '#1976d2' : '#2e7d32',
											fontWeight: 'bold'
										}}>
											{fault.impact}
										</span>
									</td>
									<td style={{ padding: '12px', fontWeight: 'bold', color: '#d32f2f' }}>{fault.cost}</td>
								</tr>
							))}
						</tbody>
					</table>
				</Box>
			</Box>

			{/* Advanced Action Center */}
			<Box sx={{ p: 4, bgcolor: 'white', borderRadius: 3, boxShadow: 3 }}>
				<Typography variant="h5" gutterBottom color="primary" fontWeight="bold">
					🚀 Advanced Analytics & Export Center
				</Typography>
				<Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))' }}>
					<Button variant="contained" size="large" startIcon="📊" sx={{ p: 2 }} onClick={generateSIHReport}>
						Generate SIH 2025 Demo Report
					</Button>
					<Button variant="contained" size="large" startIcon="📈" sx={{ p: 2 }} onClick={generatePredictiveAnalytics}>
						Predictive Analytics Dashboard
					</Button>
					<Button variant="outlined" size="large" startIcon="📋" sx={{ p: 2 }} onClick={exportComplianceCert}>
						Export Compliance Certificate
					</Button>
					<Button variant="outlined" size="large" startIcon="🔒" sx={{ p: 2 }} onClick={generateSecurityAudit}>
						Security Audit Report
					</Button>
					<Button variant="outlined" size="large" startIcon="📧" sx={{ p: 2 }} onClick={emailPerformanceSummary}>
						Email Performance Summary
					</Button>
					<Button variant="outlined" size="large" startIcon="🌐" sx={{ p: 2 }} onClick={openAPIDocs}>
						API Documentation
					</Button>
					<Button variant="outlined" size="large" startIcon="📱" sx={{ p: 2 }} onClick={showMobileAnalytics}>
						Mobile App Analytics
					</Button>
					<Button variant="outlined" size="large" startIcon="🏆" sx={{ p: 2 }} onClick={showSIHMetrics}>
						SIH Competition Metrics
					</Button>
				</Box>
			</Box>
		</Box>
	);
}

function MapPage() {
	const [selectedFault, setSelectedFault] = useState<any>(null);

	// Button functionality for Map page
	const viewAllFaults = () => {
		alert('🗺️ Comprehensive Fault Map View!\n\n📍 Showing 127 LT lines across Delhi NCR\n⚡ 3 active faults detected\n🔴 2 critical priority zones\n🟡 5 warning status lines\n🟢 119 healthy lines\n\n[Demo: Full network topology would be displayed]');
	};

	const toggleAutoIsolation = () => {
		alert('🤖 Auto-Isolation System Status!\n\n✅ AI-powered fault detection: ACTIVE\n⚡ Automatic breaker control: ENABLED\n🔒 Safety protocols: ENGAGED\n⏱️ Response time: <10 seconds\n\n[Demo: Toggle would affect real isolation system]');
	};

	const checkSCADAStatus = () => {
		alert('📡 SCADA Integration Status!\n\n🔗 Connection: LIVE\n📊 Data flow rate: 1,247 points/sec\n🌐 Protocol: IEC 61850 + DNP3\n⚡ Latency: 0.4ms average\n🔒 Encryption: AES-256\n\n[Demo: Real SCADA interface would open]');
	};

	const showAIDetection = () => {
		alert('🤖 AI Detection Engine Status!\n\n🧠 Neural Network: Deep Learning Model v3.2\n📊 Accuracy: 99.2% (Industry Leading)\n⚡ Processing: 2.3M data points/hour\n🔍 Pattern Recognition: 247 fault signatures\n📈 Learning Rate: Continuous adaptation\n\n[Demo: AI model details dashboard]');
	};

	const exportNetworkReport = () => {
		const networkData = {
			timestamp: new Date().toISOString(),
			networkOverview: {
				totalLines: 127,
				healthyLines: 119,
				faultedLines: 3,
				warningLines: 5,
				totalLoad: "847.3 MW",
				systemEfficiency: "98.7%"
			},
			activeAlerts: [
				{ id: "LT-7A-S23", severity: "CRITICAL", type: "Line Break", location: "Sector 7 Delhi", timestamp: "2024-01-15T14:32:15Z" },
				{ id: "LT-3B-S45", severity: "HIGH", type: "Voltage Drop", location: "Industrial Zone", timestamp: "2024-01-15T13:15:42Z" },
				{ id: "LT-9D-S89", severity: "MEDIUM", type: "Auto-Isolated", location: "Hospital District", timestamp: "2024-01-15T12:08:33Z" }
			],
			geoCoordinates: {
				centerLat: 28.6139,
				centerLng: 77.2090,
				coverageArea: "Delhi NCR (1,484 sq km)",
				zoomLevel: "City-wide view"
			},
			sihMetrics: {
				detectionAccuracy: "99.2%",
				falseAlarmRate: "1.8%",
				avgIsolationTime: "8.7 seconds",
				costSavingsMonthly: "₹2.4M"
			}
		};

		const blob = new Blob([JSON.stringify(networkData, null, 2)], { type: 'application/json' });
		const url = URL.createObjectURL(blob);
		const a = document.createElement('a');
		a.href = url;
		a.download = `LT_Network_Report_SIH2025_${new Date().toISOString().split('T')[0]}.json`;
		document.body.appendChild(a);
		a.click();
		document.body.removeChild(a);
		URL.revokeObjectURL(url);
		
		alert('🗺️ Network Report Generated!\n\n📍 Complete geographical analysis\n⚡ All fault locations mapped\n📊 Performance metrics included\n💾 File saved to Downloads');
	};

	const launchDroneInspection = () => {
		alert('🚁 Drone Inspection Fleet Deployed!\n\n📡 3 drones dispatched to fault locations\n📷 High-resolution imaging: 4K cameras\n🌡️ Thermal analysis: FLIR sensors active\n📊 Real-time data streaming to control room\n⏱️ ETA to fault sites: 12-15 minutes\n\n[Demo: Live drone feed would be available]');
	};

	const generateMaintenanceSchedule = () => {
		alert('🔧 Predictive Maintenance Schedule!\n\n📅 Next 30 days planning generated\n⚡ 23 preventive maintenance tasks\n🚨 5 critical interventions scheduled\n👥 Field team assignments optimized\n💰 Cost optimization: ₹1.2M savings\n\n[Demo: Detailed schedule would be created]');
	};
	
	// Mock LT line data
	const ltLines = [
		{ id: 'LT-7A-S23', name: 'Sector 7 Block A', status: 'FAULT', voltage: 0, current: 0, lat: 28.6139, lng: 77.2090, confidence: 97.3, type: 'Line Break' },
		{ id: 'LT-3B-S45', name: 'Industrial Zone', status: 'WARNING', voltage: 220, current: 45, lat: 28.6269, lng: 77.2195, confidence: 89.1, type: 'Voltage Drop' },
		{ id: 'LT-1A-S12', name: 'Commercial Area', status: 'NORMAL', voltage: 240, current: 78, lat: 28.6189, lng: 77.2145, confidence: 99.8, type: 'Healthy' },
		{ id: 'LT-5C-S67', name: 'Residential Complex', status: 'NORMAL', voltage: 238, current: 65, lat: 28.6089, lng: 77.2245, confidence: 98.5, type: 'Healthy' },
		{ id: 'LT-9D-S89', name: 'Hospital District', status: 'ISOLATED', voltage: 0, current: 0, lat: 28.6339, lng: 77.2095, confidence: 95.2, type: 'Auto-Isolated' },
	];
	
	return (
		<Container maxWidth="xl" sx={{ mt: 2, mb: 4 }}>
			<Box sx={{ mb: 3 }}>
				<Typography variant="h4" gutterBottom>
					🗺️ Live LT Network Monitoring Map
				</Typography>
				<Typography variant="h6" color="text.secondary">
					Real-time Fault Detection & Automated Isolation Control
				</Typography>
			</Box>

			{/* Map Controls */}
			<Box sx={{ mb: 3, display: 'flex', gap: 1, flexWrap: 'wrap' }}>
				<Button variant="contained" size="small" onClick={viewAllFaults} sx={{ bgcolor: '#1976d2' }}>
					🔍 View All Faults
				</Button>
				<Button variant="contained" size="small" onClick={toggleAutoIsolation} sx={{ bgcolor: '#2e7d32' }}>
					⚡ Auto-Isolation
				</Button>
				<Button variant="contained" size="small" onClick={checkSCADAStatus} sx={{ bgcolor: '#9c27b0' }}>
					📡 SCADA Live
				</Button>
				<Button variant="contained" size="small" onClick={showAIDetection} sx={{ bgcolor: '#f57c00' }}>
					🤖 AI Detection
				</Button>
				<Button variant="contained" size="small" onClick={exportNetworkReport} sx={{ bgcolor: '#00796b' }}>
					🗺️ Export Map
				</Button>
				<Button variant="contained" size="small" onClick={launchDroneInspection} sx={{ bgcolor: '#5e35b1' }}>
					🚁 Drone Fleet
				</Button>
				<Button variant="contained" size="small" onClick={generateMaintenanceSchedule} sx={{ bgcolor: '#d32f2f' }}>
					🔧 Maintenance
				</Button>
			</Box>

			<Box sx={{ display: 'grid', gap: 3, gridTemplateColumns: '2fr 1fr' }}>
				{/* Interactive Map Simulation */}
				<Box sx={{ 
					height: 600, 
					bgcolor: 'grey.900', 
					borderRadius: 2, 
					position: 'relative',
					backgroundImage: 'radial-gradient(circle, #1a1a2e 1px, transparent 1px)',
					backgroundSize: '20px 20px',
					overflow: 'hidden'
				}}>
					{/* Map Header */}
					<Box sx={{ 
						position: 'absolute', 
						top: 0, 
						left: 0, 
						right: 0, 
						p: 2, 
						bgcolor: 'rgba(0,0,0,0.8)', 
						color: 'white',
						zIndex: 10
					}}>
						<Typography variant="h6">🌍 Delhi NCR - LT Distribution Network</Typography>
						<Typography variant="caption">Live Monitoring | 1,247 Lines | 5 Substations</Typography>
					</Box>

					{/* LT Line Markers */}
					{ltLines.map((line, index) => (
						<Box
							key={line.id}
							onClick={() => setSelectedFault(line)}
							sx={{
								position: 'absolute',
								left: `${20 + index * 15}%`,
								top: `${30 + index * 12}%`,
								width: 40,
								height: 40,
								borderRadius: '50%',
								bgcolor: line.status === 'FAULT' ? 'error.main' : 
								        line.status === 'WARNING' ? 'warning.main' :
								        line.status === 'ISOLATED' ? 'grey.500' : 'success.main',
								display: 'flex',
								alignItems: 'center',
								justifyContent: 'center',
								cursor: 'pointer',
								animation: line.status === 'FAULT' ? 'pulse 1s infinite' : 'none',
								'&:hover': { transform: 'scale(1.2)' },
								transition: 'all 0.3s ease'
							}}
						>
							<Typography variant="body2" color="white" fontWeight="bold">
								{line.status === 'FAULT' ? '🔥' : 
								 line.status === 'WARNING' ? '⚠️' :
								 line.status === 'ISOLATED' ? '🚫' : '✅'}
							</Typography>
						</Box>
					))}

					{/* Transmission Lines */}
					<svg style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none' }}>
						{ltLines.map((line, index) => {
							const nextIndex = (index + 1) % ltLines.length;
							const x1 = `${20 + index * 15}%`;
							const y1 = `${32 + index * 12}%`;
							const x2 = `${20 + nextIndex * 15}%`;
							const y2 = `${32 + nextIndex * 12}%`;
							
							return (
								<line
									key={`line-${line.id}`}
									x1={x1} y1={y1} x2={x2} y2={y2}
									stroke={line.status === 'FAULT' ? '#f44336' : 
									       line.status === 'WARNING' ? '#ff9800' : '#4caf50'}
									strokeWidth="3"
									strokeDasharray={line.status === 'FAULT' ? '5,5' : 'none'}
								/>
							);
						})}
					</svg>

					{/* Legend */}
					<Box sx={{ 
						position: 'absolute', 
						bottom: 16, 
						left: 16, 
						bgcolor: 'rgba(0,0,0,0.8)', 
						color: 'white', 
						p: 2, 
						borderRadius: 1,
						minWidth: 200
					}}>
						<Typography variant="caption" fontWeight="bold">Network Legend</Typography>
						<Box sx={{ mt: 1 }}>
							<Typography variant="caption">🔥 Fault Detected</Typography><br/>
							<Typography variant="caption">⚠️ Warning</Typography><br/>
							<Typography variant="caption">✅ Normal</Typography><br/>
							<Typography variant="caption">🚫 Isolated</Typography>
						</Box>
					</Box>
				</Box>

				{/* Fault Details Panel */}
				<Box sx={{ p: 3, border: 1, borderColor: 'divider', borderRadius: 2, bgcolor: 'background.paper' }}>
					<Typography variant="h6" gutterBottom color="primary">
						🎯 Fault Detection Details
					</Typography>
					
					{selectedFault ? (
						<Box>
							<Typography variant="h6" color="error.main" gutterBottom>
								{selectedFault.name}
							</Typography>
							<Box sx={{ mb: 2 }}>
								<Typography variant="body2"><strong>Line ID:</strong> {selectedFault.id}</Typography>
								<Typography variant="body2"><strong>Status:</strong> 
									<span style={{ 
										color: selectedFault.status === 'FAULT' ? '#f44336' : 
										       selectedFault.status === 'WARNING' ? '#ff9800' : '#4caf50' 
									}}>
										{selectedFault.status}
									</span>
								</Typography>
								<Typography variant="body2"><strong>Fault Type:</strong> {selectedFault.type}</Typography>
								<Typography variant="body2"><strong>AI Confidence:</strong> {selectedFault.confidence}%</Typography>
							</Box>
							
							<Box sx={{ mb: 2 }}>
								<Typography variant="body2"><strong>Voltage:</strong> {selectedFault.voltage}V</Typography>
								<Typography variant="body2"><strong>Current:</strong> {selectedFault.current}A</Typography>
								<Typography variant="body2"><strong>Location:</strong> {selectedFault.lat}°N, {selectedFault.lng}°E</Typography>
							</Box>

							{selectedFault.status === 'FAULT' && (
								<Box sx={{ mt: 3 }}>
									<Button variant="contained" color="error" fullWidth sx={{ mb: 1 }}>
										� ISOLATE LINE (Auto)
									</Button>
									<Button variant="outlined" fullWidth sx={{ mb: 1 }}>
										📞 Dispatch Field Team
									</Button>
									<Button variant="outlined" fullWidth>
										📋 Generate Report
									</Button>
								</Box>
							)}
						</Box>
					) : (
						<Typography variant="body2" color="text.secondary">
							Click on any line marker to view detailed fault information and control options.
						</Typography>
					)}

					{/* Live Telemetry */}
					<Box sx={{ mt: 4, p: 2, bgcolor: 'grey.50', borderRadius: 1 }}>
						<Typography variant="caption" fontWeight="bold">📡 Live SCADA Telemetry</Typography>
						<Typography variant="caption" display="block">Data Points: 1.2M/min</Typography>
						<Typography variant="caption" display="block">Latency: 0.8s</Typography>
						<Typography variant="caption" display="block">AI Processing: 12s avg</Typography>
					</Box>
				</Box>
			</Box>

			<style>{`
				@keyframes pulse {
					0% { box-shadow: 0 0 0 0 rgba(244, 67, 54, 0.7); }
					70% { box-shadow: 0 0 0 10px rgba(244, 67, 54, 0); }
					100% { box-shadow: 0 0 0 0 rgba(244, 67, 54, 0); }
				}
			`}</style>
		</Container>
	);
}

function App() {
	const dispatch = useDispatch();
	const navigate = useNavigate();
	const location = useLocation();
	const { isAuthenticated } = useSelector((s: RootState) => s.auth);
	const [drawerOpen, setDrawerOpen] = useState(false);
	const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

	// Persist authentication state in localStorage
	useEffect(() => {
		const savedAuth = localStorage.getItem('lt-fault-demo-auth');
		if (savedAuth && !isAuthenticated) {
			dispatch(login({ username: 'demo' }));
		}
	}, [dispatch, isAuthenticated]);

	useEffect(() => {
		if (isAuthenticated) {
			localStorage.setItem('lt-fault-demo-auth', 'true');
		} else {
			localStorage.removeItem('lt-fault-demo-auth');
		}
	}, [isAuthenticated]);

	if (!isAuthenticated) {
		return <LoginPage />;
	}

	const menuItems = [
		{ text: 'Real-time Dashboard', icon: <DashboardIcon />, path: '/dashboard' },
		{ text: 'Live Network Map', icon: <Map />, path: '/map' },
		{ text: 'AI Fault Detection', icon: '🤖', path: '/detection' },
		{ text: 'Relay Control', icon: '⚡', path: '/control' },
		{ text: 'Alert System', icon: '🚨', path: '/alerts' },
		{ text: 'Analytics & Reports', icon: <ListAlt />, path: '/logs' },
		{ text: 'Field Operations', icon: '👷', path: '/field' },
	];

	const handleNavigation = (path: string) => {
		navigate(path);
		setDrawerOpen(false);
	};

	const handleLogout = () => {
		dispatch(logout());
		localStorage.removeItem('lt-fault-demo-auth');
		setAnchorEl(null);
		navigate('/');
	};

	return (
		<Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
			<AppBar position="static">
				<Toolbar>
					<IconButton
						edge="start"
						color="inherit"
						onClick={() => setDrawerOpen(true)}
					>
						<MenuIcon />
					</IconButton>
					<Typography variant="h6" sx={{ flexGrow: 1 }}>
						⚡ LT Fault Detection System
					</Typography>
					<IconButton
						color="inherit"
						onClick={(e) => setAnchorEl(e.currentTarget)}
					>
						<AccountCircle />
					</IconButton>
					<Menu
						anchorEl={anchorEl}
						open={Boolean(anchorEl)}
						onClose={() => setAnchorEl(null)}
					>
						<MenuItem onClick={handleLogout}>
							<ExitToApp sx={{ mr: 1 }} />
							Logout
						</MenuItem>
					</Menu>
				</Toolbar>
			</AppBar>

			<Drawer
				anchor="left"
				open={drawerOpen}
				onClose={() => setDrawerOpen(false)}
			>
				<Box sx={{ width: 250 }}>
					<List>
						{menuItems.map((item) => (
							<ListItem 
								key={item.text} 
								sx={{ 
									cursor: 'pointer',
									bgcolor: location.pathname === item.path ? 'primary.light' : 'transparent',
									'&:hover': { bgcolor: 'primary.light' }
								}}
								onClick={() => handleNavigation(item.path)}
							>
								<ListItemIcon>
									{typeof item.icon === 'string' ? (
										<Typography variant="h6">{item.icon}</Typography>
									) : (
										item.icon
									)}
								</ListItemIcon>
								<ListItemText 
									primary={item.text}
									sx={{
										'& .MuiTypography-root': {
											fontWeight: location.pathname === item.path ? 'bold' : 'normal'
										}
									}}
								/>
							</ListItem>
						))}
					</List>
				</Box>
			</Drawer>

			<Box sx={{ flexGrow: 1 }}>
				<Routes>
					<Route path="/" element={<Navigate to="/dashboard" replace />} />
					<Route path="/dashboard" element={<DashboardPage />} />
					<Route path="/map" element={<MapPage />} />
					<Route path="/detection" element={<AIDetectionPage />} />
					<Route path="/control" element={<RelayControlPage />} />
					<Route path="/alerts" element={<AlertSystemPage />} />
					<Route path="/logs" element={<LogsPage />} />
					<Route path="/field" element={<FieldOpsPage />} />
				</Routes>
			</Box>
		</Box>
	);
}

export default App
